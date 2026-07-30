import { NextResponse } from "next/server";
import { answerQuestion, qnaRequestSchema } from "@/lib/qna-engine";
import { buildPlanResponseForInput, DestinationResolutionError } from "@/lib/plan-engine";
import { enrichPlanWithLiveAcademicData } from "@/lib/plan-enrichment";
import { answerQuestionWithOpenAI } from "@/lib/openai-provider";
import { buildServerQnaEvidence, planQnaApiRequestSchema } from "@/lib/qna-context";
import { qnaApiResponseSchema } from "@/lib/qna-contract";
import {
  NO_STORE_HEADERS,
  readBoundedJson,
  takeGlobalRateLimit,
  takeTrustedClientRateLimit
} from "@/lib/request-guard";

export const runtime = "nodejs";
export const maxDuration = 45;

export async function POST(request: Request) {
  const body = await readBoundedJson(request, 32_768);
  if (!body.ok) {
    return NextResponse.json({ error: body.error }, { status: body.status, headers: NO_STORE_HEADERS });
  }
  const parsed = planQnaApiRequestSchema.safeParse(body.value);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid Q&A request.", issues: parsed.error.flatten() },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const globalLimit = takeGlobalRateLimit("route:qna", 120, 60_000);
  const rateLimit = takeTrustedClientRateLimit(request, "qna-client", 20, 15 * 60_000);
  if (!globalLimit.allowed || !rateLimit.allowed) {
    const retryAfter = Math.max(globalLimit.retryAfterSeconds, rateLimit.retryAfterSeconds);
    return NextResponse.json(
      { error: "Too many Q&A requests." },
      {
        status: 429,
        headers: { ...NO_STORE_HEADERS, "Retry-After": String(retryAfter) }
      }
    );
  }

  try {
    const sanitizedProfile = {
      ...parsed.data.profile,
      dietaryNeeds: [],
      plannedActivities: []
    };
    const plan = (await enrichPlanWithLiveAcademicData(buildPlanResponseForInput(sanitizedProfile))).plan;
    const groundedRequest = qnaRequestSchema.parse({
      question: parsed.data.question,
      context: {
        classification: "potentially-sensitive-free-text",
        evidence: buildServerQnaEvidence(plan)
      }
    });
    const deterministic = answerQuestion(groundedRequest);
    const answer = await answerQuestionWithOpenAI(
      groundedRequest,
      deterministic,
      request.signal
    );
    return NextResponse.json(qnaApiResponseSchema.parse(answer), { headers: NO_STORE_HEADERS });
  } catch (error) {
    if (error instanceof DestinationResolutionError) {
      return NextResponse.json({ error: error.message }, { status: 422, headers: NO_STORE_HEADERS });
    }
    console.error("Q&A failed", error instanceof Error ? error.name : "UnknownError");
    return NextResponse.json({ error: "Q&A could not be completed." }, { status: 500, headers: NO_STORE_HEADERS });
  }
}
