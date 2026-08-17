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
    Request,
    Response,
    Headers,
    TextDecoder,
    Uint8Array,
    Buffer,
    fetch,
    setTimeout,
    clearTimeout,
    require(specifier) {
      if (specifier.startsWith(".")) {
        const candidate = path.resolve(path.dirname(resolvedPath), specifier);
        return loadTypeScriptModule(path.extname(candidate) ? candidate : `${candidate}.ts`);
      }
      return nativeRequire(specifier);
    }
  });
  return module.exports;
}

const contract = loadTypeScriptModule("src/lib/telemetry-contract.ts");
const storeModule = loadTypeScriptModule("src/lib/telemetry-store.ts");
const telemetry = loadTypeScriptModule("src/lib/telemetry-service.ts");
const adminAuth = loadTypeScriptModule("src/lib/telemetry-admin-auth.ts");
const golden = loadTypeScriptModule("src/lib/golden-integrity.ts");
const planEngine = loadTypeScriptModule("src/lib/plan-engine.ts");

test("telemetry observations are coarse, allowlisted, and reject raw fields", () => {
  const observation = contract.createTelemetryObservation({
    feature: "plan",
    outcome: "success",
    executionMode: "deterministic",
    destinationRegion: "europe",
    durationMs: 1_400,
    occurredAt: new Date("2026-07-30T12:34:56.000Z")
  });

  assert.deepEqual(
    Object.keys(observation).sort(),
    [
      "day",
      "destinationRegion",
      "durationBucket",
      "executionMode",
      "feature",
      "outcome",
      "pdfIntegrity",
      "schemaVersion",
      "sourceIntegrity"
    ].sort()
  );
  assert.equal(observation.day, "2026-07-30");
  assert.equal(observation.durationBucket, "1s-to-5s");
  assert.equal(JSON.stringify(observation).includes("12:34:56"), false);

  const withRawPrompt = contract.telemetryObservationSchema.safeParse({
    ...observation,
    prompt: "my email is student@example.com"
  });
  const withUserId = contract.telemetryObservationSchema.safeParse({
    ...observation,
    userId: "student-123"
  });
  assert.equal(withRawPrompt.success, false);
  assert.equal(withUserId.success, false);
});

test("memory telemetry store returns aggregate summaries without event identities", async () => {
  const store = new storeModule.MemoryTelemetryStore();
  await telemetry.recordTelemetry({
    feature: "plan",
    outcome: "success",
    executionMode: "deterministic",
    destinationRegion: "uk",
    durationMs: 120,
    occurredAt: new Date("2026-07-29T23:59:59.000Z")
  }, store);
  await telemetry.recordTelemetry({
    feature: "pdf",
    outcome: "failure",
    executionMode: "deterministic",
    destinationRegion: "uk",
    durationMs: 21_000,
    sourceIntegrity: "passed",
    pdfIntegrity: "failed",
    occurredAt: new Date("2026-07-30T00:00:01.000Z")
  }, store);

  const summary = await telemetry.getTelemetrySummary(
    { days: 2, now: new Date("2026-07-30T20:00:00.000Z") },
    store
  );
  assert.equal(summary.total, 2);
  assert.equal(summary.byFeature.plan, 1);
  assert.equal(summary.byFeature.pdf, 1);
  assert.equal(summary.byOutcome.failure, 1);
  assert.equal(summary.byDurationBucket["over-20s"], 1);
  assert.equal(summary.integrity.pdf.failed, 1);
  assert.equal(summary.storage.durableAcrossInstances, false);
  assert.equal("events" in summary, false);
  assert.equal("users" in summary, false);
});

test("Vercel REST store uses atomic hash increments and reads shared counters", async () => {
  const hashes = new Map();
  const requests = [];
  const fakeFetch = async (url, init) => {
    requests.push({ url, init });
    const commands = JSON.parse(init.body);
    const results = commands.map(([command, key, field, amount]) => {
      if (command === "HINCRBY") {
        const hash = hashes.get(key) ?? {};
        hash[field] = (hash[field] ?? 0) + amount;
        hashes.set(key, hash);
        return { result: hash[field] };
      }
      if (command === "EXPIRE") return { result: 1 };
      if (command === "HGETALL") return { result: hashes.get(key) ?? {} };
      return { error: "unsupported" };
    });
    return new Response(JSON.stringify(results), {
      status: 200,
      headers: { "content-type": "application/json" }
    });
  };

  const store = storeModule.createTelemetryStoreFromEnv({
    KV_REST_API_URL: "https://telemetry.example",
    KV_REST_API_TOKEN: "server-secret",
    TELEMETRY_KEY_PREFIX: "atlas:test"
  }, fakeFetch);
  await telemetry.recordTelemetry({
    feature: "golden-eval",
    outcome: "success",
    durationMs: 6_000,
    sourceIntegrity: "passed",
    pdfIntegrity: "passed",
    occurredAt: new Date("2026-07-30T10:00:00.000Z")
  }, store);
  const summary = await telemetry.getTelemetrySummary(
    { days: 1, now: new Date("2026-07-30T23:00:00.000Z") },
    store
  );

  assert.equal(store.kind, "vercel-rest");
  assert.equal(summary.total, 1);
  assert.equal(summary.byFeature["golden-eval"], 1);
  assert.equal(summary.integrity.sources.passed, 1);
  assert.equal(summary.storage.durableAcrossInstances, true);
  assert.equal(requests.every((entry) => entry.url === "https://telemetry.example/pipeline"), true);
  assert.equal(
    requests.every((entry) => entry.init.headers.Authorization === "Bearer server-secret"),
    true
  );
  assert.equal(
    [...hashes.keys()].every((key) => /^atlas:test:\d{4}-\d{2}-\d{2}$/.test(key)),
    true
  );
});

test("telemetry admin auth fails closed and uses bearer headers only", () => {
  const token = "0123456789abcdefghijklmnop";
  assert.deepEqual(
    adminAuth.authorizeTelemetryAdmin(new Request("https://atlas.test/api/admin/telemetry"), ""),
    { authorized: false, reason: "not-configured" }
  );
  assert.deepEqual(
    adminAuth.authorizeTelemetryAdmin(
      new Request(`https://atlas.test/api/admin/telemetry?token=${token}`),
      token
    ),
    { authorized: false, reason: "unauthorized" }
  );
  assert.deepEqual(
    adminAuth.authorizeTelemetryAdmin(
      new Request("https://atlas.test/api/admin/telemetry", {
        headers: { authorization: `Bearer ${token}` }
      }),
      token
    ),
    { authorized: true }
  );
});

test("admin summary route authenticates before reading telemetry and disables caching", () => {
  const route = fs.readFileSync(path.resolve("app/api/admin/telemetry/route.ts"), "utf8");
  assert.ok(route.indexOf("authorizeTelemetryAdmin(request)") < route.indexOf("getTelemetrySummary"));
  assert.match(route, /NO_STORE_HEADERS/);
  assert.match(route, /WWW-Authenticate/);
  assert.doesNotMatch(route, /searchParams\.get\(["']token["']\)/);
});

test("source checks detect unresolved references and destination checks detect drift", () => {
  const { plan } = planEngine.buildPlanResponseForInput({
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
  });
  const drifted = {
    ...plan,
    profile: { ...plan.profile, destinationCity: "London" },
    deadlines: [
      ...plan.deadlines,
      {
        title: "Tampered",
        category: "travel",
        urgency: "low",
        linkedFeature: "travel",
        sourceRefIds: ["missing-source"]
      }
    ]
  };

  const destinationChecks = golden.checkDestinationIntegrity(drifted, {
    university: "INSA Lyon",
    city: "Lyon",
    country: "France"
  });
  const sourceChecks = golden.checkSourceIntegrity(drifted);
  assert.equal(
    destinationChecks.find((item) => item.id === "destination.expected-city").passed,
    false
  );
  assert.equal(
    sourceChecks.find((item) => item.id === "sources.references-resolve").passed,
    false
  );
});

test("deterministic golden suite passes destination, source, and PDF integrity", async () => {
  const result = await golden.runGoldenIntegritySuite();
  assert.equal(result.passed, true, result.failedCheckIds.join(", "));
  assert.equal(result.caseCount, 3);
  assert.equal(result.checkCount, 54);
  assert.equal(result.passedCheckCount, result.checkCount);
  assert.deepEqual(result.failedCheckIds, []);
  assert.equal(result.cases.every((item) => item.passed), true);
});
