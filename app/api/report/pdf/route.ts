import { buildPlanResponseForInput, DestinationResolutionError } from "@/lib/plan-engine";
import { renderPlanPdf } from "@/lib/report-pdf";
import { exchangeProfileInputSchema } from "@/lib/schema";
import { enrichPlanWithLiveAcademicData } from "@/lib/plan-enrichment";
import { enrichPlanResponseWithOpenAI } from "@/lib/openai-provider";
import { z } from "zod";
import {
  createConcurrencyGate,
  NO_STORE_HEADERS,
  readBoundedJson,
  takeGlobalRateLimit,
  takeTrustedClientRateLimit
} from "@/lib/request-guard";

export const runtime = "nodejs";
export const maxDuration = 45;

const PDF_WINDOW_MS = 15 * 60 * 1000;
const PDF_GLOBAL_LIMIT = 12;
const PDF_CLIENT_LIMIT = 5;
const pdfConcurrency = createConcurrencyGate(1);
const reportRequestSchema = z.object({
  profile: exchangeProfileInputSchema,
  allowAiGuidance: z.boolean().default(false)
});

export async function POST(request: Request) {
  const bodyResult = await readBoundedJson(request);
  if (!bodyResult.ok) {
    return jsonNoStore({ error: bodyResult.error }, bodyResult.status);
  }
  const parsed = reportRequestSchema.safeParse(bodyResult.value);

  if (!parsed.success) {
    return jsonNoStore({ error: "Invalid report profile", issues: parsed.error.flatten() }, 400);
  }

  const release = pdfConcurrency.tryAcquire();
  if (!release) {
    return Response.json(
      { error: "PDF generation is busy. Try again shortly." },
      { status: 503, headers: { ...NO_STORE_HEADERS, "Retry-After": "5" } }
    );
  }

  const globalLimit = takeGlobalRateLimit("route:pdf", PDF_GLOBAL_LIMIT, PDF_WINDOW_MS);
  const clientLimit = takeTrustedClientRateLimit(
    request,
    "pdf-client",
    PDF_CLIENT_LIMIT,
    PDF_WINDOW_MS
  );
  if (!globalLimit.allowed || !clientLimit.allowed) {
    release();
    const retryAfter = Math.max(globalLimit.retryAfterSeconds, clientLimit.retryAfterSeconds);
    return Response.json(
      { error: "Too many PDF requests. Try again after the cooldown." },
      { status: 429, headers: { ...NO_STORE_HEADERS, "Retry-After": String(retryAfter) } }
    );
  }

  try {
    const deterministic = await enrichPlanWithLiveAcademicData(
      buildPlanResponseForInput(parsed.data.profile)
    );
    const response = parsed.data.allowAiGuidance
      ? await enrichPlanResponseWithOpenAI(deterministic, request.signal)
      : deterministic;
    const { plan } = response;
    const pdf = await renderPlanPdf(plan);
    const filename = `${slugify(plan.partnerUniversity.name)}-exchange-plan.pdf`;

    return new Response(new Uint8Array(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "X-Atlas-Guidance": plan.aiGuidance ? "openai-grounded" : "deterministic",
        ...NO_STORE_HEADERS
      }
    });
  } catch (error) {
    if (error instanceof DestinationResolutionError) {
      return jsonNoStore({ error: error.message }, 422);
    }
    console.error("Report PDF failed", error);
    return jsonNoStore({ error: "The PDF report could not be generated." }, 500);
  } finally {
    release();
  }
}

function jsonNoStore(body: unknown, status: number) {
  return Response.json(body, { status, headers: NO_STORE_HEADERS });
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
