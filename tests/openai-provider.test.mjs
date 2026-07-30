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
    AbortController,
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

const providerModule = loadTypeScriptModule("src/lib/openai-provider.ts");
const planEngine = loadTypeScriptModule("src/lib/plan-engine.ts");
const qnaEngine = loadTypeScriptModule("src/lib/qna-engine.ts");
const qnaContext = loadTypeScriptModule("src/lib/qna-context.ts");
const providerStatus = loadTypeScriptModule("src/lib/provider-status.ts");
const schema = loadTypeScriptModule("src/lib/schema.ts");

const baseInput = {
  countryId: "france",
  universityName: "INSA Lyon",
  monthlyBudgetSgd: 2300,
  stayLengthMonths: 4,
  housingPreference: "shared",
  travelStyle: "balanced",
  dietaryNeeds: [],
  plannedActivities: [],
  startDate: "2026-09-01",
  endDate: "2026-12-20"
};

function guidanceFor(plan, accommodationId = plan.accommodation.rankedOptions[0].id) {
  return {
    focus: "housing",
    accommodationPriorityIds: [accommodationId],
    packingPriorityIds: ["packing:essentials:0", "packing:weatherBased:0"],
    logisticsPriorityIds: [
      "logistics:arrival:0",
      "logistics:weekOne:0",
      "logistics:ongoing:0"
    ]
  };
}

test("OpenAI plan guidance is bounded, source-validated, and cached", async () => {
  const plan = planEngine.buildPlanResponseForInput(baseInput).plan;
  let calls = 0;
  const client = {
    responses: {
      async parse() {
        calls += 1;
        return { id: "resp_plan_test", output_parsed: guidanceFor(plan) };
      }
    }
  };
  const provider = providerModule.createOpenAIProvider({ client, model: "test-model" });

  const first = await provider.generatePlanGuidance(plan);
  const second = await provider.generatePlanGuidance(plan);

  assert.equal(calls, 1);
  assert.equal(first.cached, false);
  assert.equal(second.cached, true);
  assert.equal(
    first.guidance.evidenceSourceRefIds.every((id) => plan.sources.some((source) => source.id === id)),
    true
  );
});

test("OpenAI guidance rejects option IDs not present in the deterministic plan", async () => {
  const plan = planEngine.buildPlanResponseForInput(baseInput).plan;
  const client = {
    responses: {
      async parse() {
        return { id: "resp_invalid", output_parsed: guidanceFor(plan, "invented-option") };
      }
    }
  };
  const provider = providerModule.createOpenAIProvider({ client });
  const result = await provider.generatePlanGuidance(plan);

  assert.equal(result.unavailable, true);
  assert.equal(result.reason, "validation");
});

test("OpenAI Q&A can cite only server-selected evidence and falls back safely", async () => {
  const request = {
    question: "What should I know about housing?",
    context: {
      classification: "potentially-sensitive-free-text",
      evidence: [
        { id: "housing-1", topic: "accommodation", text: "University housing is the first route.", sourceRefIds: ["housing-source"] }
      ]
    }
  };
  const deterministic = qnaEngine.answerQuestion(request);
  const client = {
    responses: {
      async parse() {
        return {
          id: "resp_qna_test",
          output_parsed: {
            evidenceIds: ["housing-1"],
            nextStep: "compare-options"
          }
        };
      }
    }
  };
  const provider = providerModule.createOpenAIProvider({ client });
  const answer = await provider.answerQuestion(request, deterministic);

  assert.equal(answer.provider, "openai");
  assert.equal(Array.from(answer.sourceRefIds).join(","), "housing-source");
  assert.match(answer.answer, /University housing is the first route/);

  const invalidProvider = providerModule.createOpenAIProvider({
    client: {
      responses: {
        async parse() {
          return {
            id: "resp_bad_qna",
            output_parsed: {
              evidenceIds: ["forged-evidence"],
              nextStep: "review-plan"
            }
          };
        }
      }
    }
  });
  const fallback = await invalidProvider.answerQuestion(request, deterministic);
  assert.equal(fallback.provider, "deterministic");
  assert.match(fallback.warning, /deterministic evidence/i);
});

test("OpenAI Q&A cannot inject unsupported prose into the rendered answer", async () => {
  const request = {
    question: "Is housing confirmed?",
    context: {
      classification: "potentially-sensitive-free-text",
      evidence: [
        { id: "housing-1", topic: "accommodation", text: "University housing is a discovery route and availability is unverified.", sourceRefIds: ["housing-source"] }
      ]
    }
  };
  const deterministic = qnaEngine.answerQuestion(request);
  const provider = providerModule.createOpenAIProvider({
    client: {
      responses: {
        async parse() {
          return {
            id: "resp_unsupported_claim",
            output_parsed: {
              evidenceIds: ["housing-1"],
              nextStep: "compare-options",
              answer: "Housing is guaranteed for SGD 500."
            }
          };
        }
      }
    }
  });

  const answer = await provider.answerQuestion(request, deterministic);
  assert.equal(answer.provider, "openai");
  assert.doesNotMatch(answer.answer, /guaranteed|SGD 500/i);
  assert.match(answer.answer, /availability is unverified/i);
});

test("Q&A consent is explicit and ordinary policy wording is not treated as an identifier", () => {
  assert.equal(qnaEngine.containsLikelyPii("Is student ID required for housing?"), false);
  assert.equal(qnaEngine.containsLikelyPii("My student ID is A1234567Z"), true);
  assert.equal(qnaEngine.containsLikelyPii("Call me at 91234567"), true);
  assert.equal(qnaEngine.containsLikelyPii("My number is +6591234567"), true);
  assert.equal(qnaEngine.containsLikelyPii("My number is 9123 4567"), true);
  assert.equal(qnaEngine.containsLikelyPii("My NRIC is S1234567D"), true);
  assert.equal(qnaEngine.containsLikelyPii("My passport is E12345678"), true);
  assert.equal(qnaEngine.containsLikelyPii("Does the plan start on 2026-09-01?"), false);
  assert.equal(qnaEngine.containsLikelyPii("Use academic year 2026-2027"), false);
  assert.equal(qnaContext.planQnaApiRequestSchema.safeParse({
    question: "Is student ID required for housing?",
    profile: baseInput,
    allowExternalProcessing: true
  }).success, true);
  assert.equal(qnaContext.planQnaApiRequestSchema.safeParse({
    question: "Is student ID required for housing?",
    profile: baseInput
  }).success, false);
});

test("plan AI guidance is opt-in and defaults to deterministic processing", () => {
  const defaultRequest = schema.planApiRequestSchema.parse(baseInput);
  const optedInRequest = schema.planApiRequestSchema.parse({
    ...baseInput,
    allowAiGuidance: true
  });

  assert.equal(defaultRequest.allowAiGuidance, false);
  assert.equal(optedInRequest.allowAiGuidance, true);
  const { allowAiGuidance, ...profileInput } = optedInRequest;
  const response = planEngine.buildPlanResponseForInput(profileInput);
  assert.equal(allowAiGuidance, true);
  assert.equal("allowAiGuidance" in response.plan.profile, false);
  assert.equal(response.plan.profile.countryId, "france");
  assert.equal(
    schema.planApiRequestSchema.safeParse({
      ...baseInput,
      allowAiGuidance: "yes"
    }).success,
    false
  );
});

test("visa and module questions remain deterministic even when OpenAI is available", async () => {
  let calls = 0;
  const provider = providerModule.createOpenAIProvider({
    client: {
      responses: {
        async parse() {
          calls += 1;
          throw new Error("The provider must not be called for regulated decisions.");
        }
      }
    }
  });
  const request = {
    question: "Do I need a visa?",
    context: {
      classification: "potentially-sensitive-free-text",
      evidence: [
        {
          id: "visa-1",
          topic: "visa",
          text: "Visa status is not evaluated; use the linked official authority.",
          sourceRefIds: ["visa-source"]
        }
      ]
    }
  };
  const deterministic = qnaEngine.answerQuestion(request);
  const answer = await provider.answerQuestion(request, deterministic);

  assert.equal(calls, 0);
  assert.equal(answer.provider, "deterministic");
  assert.equal(answer.topic, "visa");
});

test("provider fallback reports deterministic guidance and ready Q&A", () => {
  const previousKey = process.env.OPENAI_API_KEY;
  process.env.OPENAI_API_KEY = ["sk", "test-configured-key-that-is-long-enough"].join("-");
  try {
    const fallback = providerStatus.getProviderStatus("fallback");
    assert.equal(fallback.capabilities.guidance, "deterministic");
    assert.equal(fallback.capabilities.qna, "openai-ready");
    assert.equal(fallback.planner, "deterministic");
    assert.equal(fallback.costControl.llmCallsPerSubmit, 1);
  } finally {
    if (previousKey === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = previousKey;
  }
});

test("plan cancellation signal reaches the OpenAI SDK request", async () => {
  const plan = planEngine.buildPlanResponseForInput(baseInput).plan;
  const controller = new AbortController();
  let receivedSignal;
  const provider = providerModule.createOpenAIProvider({
    client: {
      responses: {
        async parse(_request, options) {
          receivedSignal = options?.signal;
          return { id: "resp_signal", output_parsed: guidanceFor(plan) };
        }
      }
    }
  });

  await provider.generatePlanGuidance(plan, controller.signal);
  assert.equal(receivedSignal, controller.signal);
});

test("Q&A cancellation signal reaches the OpenAI SDK request", async () => {
  const controller = new AbortController();
  let receivedSignal;
  const request = {
    question: "What should I know about housing?",
    context: {
      classification: "potentially-sensitive-free-text",
      evidence: [
        { id: "housing-1", topic: "accommodation", text: "University housing is the first route.", sourceRefIds: ["housing-source"] }
      ]
    }
  };
  const deterministic = qnaEngine.answerQuestion(request);
  const provider = providerModule.createOpenAIProvider({
    client: {
      responses: {
        async parse(_request, options) {
          receivedSignal = options?.signal;
          return {
            id: "resp_qna_signal",
            output_parsed: { evidenceIds: ["housing-1"], nextStep: "compare-options" }
          };
        }
      }
    }
  });

  await provider.answerQuestion(request, deterministic, controller.signal);
  assert.equal(receivedSignal, controller.signal);
});

test("server-rebuilt plan evidence satisfies the bounded Q&A contract", () => {
  const inputs = [
    baseInput,
    { ...baseInput, countryId: "united-kingdom", universityName: "University College London" }
  ];
  for (const input of inputs) {
    const plan = planEngine.buildPlanResponseForInput(input).plan;
    const evidence = qnaContext.buildServerQnaEvidence(plan);
    const parsed = qnaEngine.qnaRequestSchema.safeParse({
      question: "What should I verify before choosing accommodation?",
      context: { classification: "potentially-sensitive-free-text", evidence }
    });

    const offenders = evidence
      .filter((item) => qnaEngine.containsLikelyPii(item.text))
      .map((item) => ({ id: item.id, text: item.text }));
    assert.equal(
      parsed.success,
      true,
      parsed.success ? "" : JSON.stringify({ issues: parsed.error.issues, offenders })
    );
  }
});
