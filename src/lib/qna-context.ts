import "server-only";

import { z } from "zod";

import { containsLikelyPii, qnaQuestionSchema } from "./qna-engine";
import { exchangeProfileInputSchema, type ExchangePlan } from "./schema";

export const planQnaApiRequestSchema = z
  .object({
    question: qnaQuestionSchema,
    profile: exchangeProfileInputSchema,
    allowExternalProcessing: z.literal(true)
  })
  .superRefine((value, context) => {
    if (containsLikelyPii(value.question)) {
      context.addIssue({
        code: "custom",
        path: ["question"],
        message: "Remove personal identifiers before asking a plan question."
      });
    }
  });

export function buildServerQnaEvidence(plan: ExchangePlan) {
  return [
    {
      id: "visa-status",
      topic: "visa" as const,
      text: `Visa eligibility is not evaluated. Review status for ${plan.profile.destinationCountry}: ${plan.visa.reviewStatus}.`,
      sourceRefIds: sourceIdsForUrl(plan, plan.visa.source?.url)
    },
    ...plan.academics.modules.map((module) => ({
      id: `module-${module.moduleCode}`,
      topic: "modules" as const,
      text: module.approvedMappings.length > 0
        ? `${module.moduleCode}${module.title ? ` is ${module.title}` : ""}; approved equivalents at ${plan.partnerUniversity.name}: ${module.approvedMappings.map((mapping) => mapping.partnerCourses.map((course) => course.display ?? course.code ?? course.title).filter(Boolean).join(" + ")).join("; ")}. Evidence: ${module.approvedMappings.map((mapping) => `${mapping.source.label}, ${mapping.source.locator}`).join("; ")}.`
        : `${module.moduleCode}${module.title ? ` is ${module.title}` : ""}; no approved mapping was found for ${plan.partnerUniversity.name} in the supplied records, so manual verification is required.`,
      sourceRefIds: sourceIdsForUrl(plan, module.sourceUrl)
    })),
    {
      id: "culture-status",
      topic: "culture" as const,
      text: `${plan.profile.destinationCity} cultural guidance status is ${plan.culture.reviewStatus}. ${plan.culture.etiquetteTips.join(" ")}`,
      sourceRefIds: sourceIdsForUrl(plan, plan.culture.source?.url)
    },
    ...plan.accommodation.rankedOptions.slice(0, 3).map((option, index) => ({
      id: `housing-${index}`,
      topic: "accommodation" as const,
      text: `${option.title}: ${option.rankingReasons.join(" ")}`,
      sourceRefIds: option.sourceRefIds
    })),
    {
      id: "budget-summary",
      topic: "budget" as const,
      text: `The monthly planning envelope is SGD ${plan.budget.monthlyEstimateSgd} with ${plan.budget.confidence} confidence. ${plan.budget.notes.join(" ")}`,
      sourceRefIds: []
    },
    ...[
      ...plan.packing.essentials,
      ...plan.packing.weatherBased,
      ...plan.packing.accommodationBased,
      ...plan.packing.documents
    ].slice(0, 8).map((item, index) => ({
      id: `packing-${index}`,
      topic: "packing" as const,
      text: `${item.label}: ${item.reason}`,
      sourceRefIds: []
    })),
    ...plan.deadlines.slice(0, 6).map((item, index) => ({
      id: `deadline-${index}`,
      topic: "deadlines" as const,
      text: `${item.title}: ${item.dueDate ?? "official date not imported"}.`,
      sourceRefIds: item.sourceRefIds
    })),
    ...plan.localLife.places.slice(0, 10).map((place, index) => ({
      id: `local-${index}`,
      topic: "local-life" as const,
      text: `${place.title}: ${place.whyRecommended}`,
      sourceRefIds: place.sourceRefIds
    }))
  ];
}

function sourceIdsForUrl(plan: ExchangePlan, url: string | undefined) {
  if (!url) return [];
  return plan.sources.filter((source) => source.url === url).map((source) => source.id);
}
