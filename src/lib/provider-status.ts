import type { ProviderStatus } from "./schema";

export type OpenAIExecution = "not-run" | "generated" | "cached" | "fallback";

function readNumberEnv(name: string, fallback: number) {
  const raw = process.env[name];
  if (!raw) {
    return fallback;
  }

  const value = Number(raw);
  return Number.isFinite(value) ? value : fallback;
}

export function isOpenAIConfigured() {
  const key = process.env.OPENAI_API_KEY?.trim();
  return Boolean(key?.startsWith("sk-") && key.length > 20 && process.env.OPENAI_PROVIDER_ENABLED !== "false");
}

export function getProviderStatus(execution: OpenAIExecution = "not-run"): ProviderStatus {
  const configured = isOpenAIConfigured();
  const completed = execution === "generated" || execution === "cached";
  const warnings = configured
    ? [
        execution === "fallback"
          ? "OpenAI was unavailable for this request. The verified deterministic plan was returned unchanged."
          : completed
          ? "OpenAI selected advisory priorities. Deterministic plan facts and linked sources remain authoritative."
          : "OpenAI is ready. Opt in when regenerating a plan to add ranked priorities."
      ]
    : [
        "Deterministic planning is active. Accommodation results use live platform links plus seeded ranking."
      ];

  return {
    mode: configured ? "hybrid" : "mock",
    planner: completed ? "openai" : execution === "not-run" && configured ? "openai-ready" : "deterministic",
    search: "live-link",
    reportDelivery: {
      pdf: "available"
    },
    capabilities: {
      planningFacts: "deterministic",
      guidance: completed ? "openai-grounded" : "deterministic",
      qna: configured ? "openai-ready" : "deterministic"
    },
    costControl: {
      llmCallsPerSubmit: execution === "not-run" || execution === "cached" ? 0 : 1,
      maxSourceSnippets: readNumberEnv("MAX_SOURCE_SNIPPETS", 6),
      maxOutputTokens: readNumberEnv("MAX_OUTPUT_TOKENS", 1800),
      cacheRecommended: true
    },
    warnings
  };
}
