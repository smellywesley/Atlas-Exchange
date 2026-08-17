import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { createRequire } from "node:module";
import ts from "typescript";

const nativeRequire = createRequire(import.meta.url);
const modules = new Map();

function loadTypeScriptModule(filePath) {
  const resolvedPath = path.resolve(filePath);
  if (modules.has(resolvedPath)) return modules.get(resolvedPath).exports;

  const module = { exports: {} };
  modules.set(resolvedPath, module);
  const output = ts.transpileModule(fs.readFileSync(resolvedPath, "utf8"), {
    compilerOptions: {
      esModuleInterop: true,
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022
    }
  }).outputText;

  vm.runInNewContext(output, {
    module,
    exports: module.exports,
    process,
    console,
    Date,
    URL,
    URLSearchParams,
    Request,
    Response,
    Headers,
    TextDecoder,
    AbortController,
    fetch,
    setTimeout,
    clearTimeout,
    require(specifier) {
      if (specifier === "server-only") return {};
      if (specifier.startsWith(".")) {
        const candidate = path.resolve(path.dirname(resolvedPath), specifier);
        return loadTypeScriptModule(path.extname(candidate) ? candidate : `${candidate}.ts`);
      }
      return nativeRequire(specifier);
    }
  });

  return module.exports;
}

const contract = loadTypeScriptModule("src/lib/saved-plan-contract.ts");
const persistence = loadTypeScriptModule("src/lib/supabase-saved-plan-store.ts");
const http = loadTypeScriptModule("src/lib/saved-plan-http.ts");
const planEngine = loadTypeScriptModule("src/lib/plan-engine.ts");
const requestGuard = loadTypeScriptModule("src/lib/request-guard.ts");

const plan = planEngine.buildPlanResponseForInput({
  countryId: "france",
  universityName: "INSA Lyon",
  monthlyBudgetSgd: 2_300,
  stayLengthMonths: 4,
  housingPreference: "shared",
  travelStyle: "balanced",
  dietaryNeeds: [],
  plannedActivities: [],
  nusModuleCodes: [],
  startDate: "2026-09-01",
  endDate: "2026-12-20"
}).plan;

const rowId = "5d830fa8-1bb5-4b9c-b4dd-11e4acb3fe19";
const createdAt = "2026-07-30T10:00:00.000Z";
const expiresAt = "2026-08-29T10:00:00.000Z";

function row(overrides = {}) {
  return {
    id: rowId,
    version: 1,
    label: "Lyon autumn",
    plan_data: plan,
    created_at: createdAt,
    updated_at: createdAt,
    expires_at: expiresAt,
    ...overrides
  };
}

function jsonResponse(value, status = 200) {
  return new Response(JSON.stringify(value), {
    status,
    headers: { "Content-Type": "application/json" }
  });
}

test("saved-plan contract accepts a real generated plan and rejects unversioned input", () => {
  const accepted = contract.createSavedPlanRequestSchema.safeParse({
    schemaVersion: 1,
    label: "Lyon autumn",
    plan
  });
  assert.equal(accepted.success, true);

  const rejectedVersion = contract.createSavedPlanRequestSchema.safeParse({
    schemaVersion: 2,
    plan
  });
  assert.equal(rejectedVersion.success, false);

  const rejectedExtraTopLevelData = contract.createSavedPlanRequestSchema.safeParse({
    schemaVersion: 1,
    plan,
    arbitraryPrivateNotes: "must not become an unreviewed persistence surface"
  });
  assert.equal(rejectedExtraTopLevelData.success, false);
});

test("store fails honestly when Supabase configuration is absent", async () => {
  const store = persistence.createSupabaseSavedPlanStore({
    supabaseUrl: "",
    serviceRoleKey: ""
  });

  await assert.rejects(
    store.create({ plan }),
    (error) => error.name === "PersistenceNotConfiguredError"
  );
});

test("create stores only the resume-token hash and returns the raw token once", async () => {
  const calls = [];
  const store = persistence.createSupabaseSavedPlanStore({
    supabaseUrl: "https://project.supabase.co",
    serviceRoleKey: "server-secret",
    now: () => new Date(createdAt),
    fetchImpl: async (url, init) => {
      calls.push({ url: String(url), init });
      const body = JSON.parse(init.body);
      assert.match(body.resume_token_hash, /^[0-9a-f]{64}$/);
      assert.equal(body.expires_at, expiresAt);
      return jsonResponse([row()]);
    }
  });

  const result = await store.create({ label: "Lyon autumn", plan });

  assert.match(result.resumeToken, /^[A-Za-z0-9_-]{43}$/);
  assert.equal(result.savedPlan.id, rowId);
  assert.equal(result.savedPlan.version, 1);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].init.headers.apikey, "server-secret");
  assert.equal(calls[0].init.headers.Authorization, "Bearer server-secret");
  assert.equal(String(calls[0].init.body).includes(result.resumeToken), false);
});

test("resume lookup filters by plan ID, token hash, and expiry without leaking raw token", async () => {
  const resumeToken = "A".repeat(43);
  let requestedUrl = "";
  const store = persistence.createSupabaseSavedPlanStore({
    supabaseUrl: "https://project.supabase.co",
    serviceRoleKey: "server-secret",
    now: () => new Date(createdAt),
    fetchImpl: async (url) => {
      requestedUrl = String(url);
      return jsonResponse([row()]);
    }
  });

  const result = await store.get({ id: rowId, resumeToken });
  const url = new URL(requestedUrl);

  assert.equal(result.plan.profile.destinationCity, "Lyon");
  assert.equal(url.searchParams.get("id"), `eq.${rowId}`);
  assert.equal(
    url.searchParams.get("resume_token_hash"),
    `eq.${persistence.hashResumeToken(resumeToken)}`
  );
  assert.equal(url.searchParams.get("expires_at"), `gt.${createdAt}`);
  assert.equal(requestedUrl.includes(resumeToken), false);
});

test("stale updates report the current version after an authorized recheck", async () => {
  const resumeToken = "B".repeat(43);
  let calls = 0;
  const store = persistence.createSupabaseSavedPlanStore({
    supabaseUrl: "https://project.supabase.co",
    serviceRoleKey: "server-secret",
    now: () => new Date(createdAt),
    fetchImpl: async (_url, init) => {
      calls += 1;
      if (init.method === "PATCH") return jsonResponse([]);
      return jsonResponse([row({ version: 2 })]);
    }
  });

  await assert.rejects(
    store.update({
      id: rowId,
      resumeToken,
      expectedVersion: 1,
      plan
    }),
    (error) =>
      error.name === "SavedPlanVersionConflictError" &&
      error.currentVersion === 2
  );
  assert.equal(calls, 2);
});

test("HTTP handlers expose save/resume contracts and require the capability token", async () => {
  requestGuard.__resetRequestGuardForTests();
  const resumeToken = "C".repeat(43);
  const fakeStore = {
    async create() {
      return {
        savedPlan: {
          id: rowId,
          schemaVersion: 1,
          version: 1,
          label: null,
          createdAt,
          updatedAt: createdAt,
          expiresAt
        },
        resumeToken
      };
    },
    async get() {
      return {
        id: rowId,
        schemaVersion: 1,
        version: 1,
        label: null,
        createdAt,
        updatedAt: createdAt,
        expiresAt,
        plan
      };
    },
    async update() {
      throw new Error("not used");
    }
  };
  const handlers = http.createSavedPlanHandlers({ store: fakeStore });

  const created = await handlers.POST(new Request("https://atlas.example/api/saved-plans", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ schemaVersion: 1, plan })
  }));
  assert.equal(created.status, 201);
  assert.equal(created.headers.get("cache-control"), "no-store");
  assert.equal(created.headers.get("location"), `/api/saved-plans/${rowId}`);
  assert.equal((await created.json()).resumeToken, resumeToken);

  const unauthorized = await handlers.GET(
    new Request(`https://atlas.example/api/saved-plans/${rowId}`),
    { params: Promise.resolve({ planId: rowId }) }
  );
  assert.equal(unauthorized.status, 401);
  assert.equal((await unauthorized.json()).error.code, "RESUME_TOKEN_REQUIRED");

  const resumed = await handlers.GET(
    new Request(`https://atlas.example/api/saved-plans/${rowId}`, {
      headers: { Authorization: `Bearer ${resumeToken}` }
    }),
    { params: { planId: rowId } }
  );
  assert.equal(resumed.status, 200);
  assert.equal((await resumed.json()).savedPlan.plan.profile.destinationCity, "Lyon");
});

test("HTTP handler reports unconfigured backend as 503 instead of pretending to save", async () => {
  requestGuard.__resetRequestGuardForTests();
  const store = persistence.createSupabaseSavedPlanStore({
    supabaseUrl: "",
    serviceRoleKey: ""
  });
  const handlers = http.createSavedPlanHandlers({ store });
  const response = await handlers.POST(new Request("https://atlas.example/api/saved-plans", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ schemaVersion: 1, plan })
  }));

  assert.equal(response.status, 503);
  assert.equal((await response.json()).error.code, "PERSISTENCE_NOT_CONFIGURED");
});
