import { PDFDocument } from "pdf-lib";

import { buildPlanResponseForInput } from "./plan-engine";
import { renderPlanPdf } from "./report-pdf";
import type { ExchangePlan, ExchangeProfileInput } from "./schema";

export type GoldenIntegrityArea = "destination" | "sources" | "pdf";

export type GoldenCheck = {
  id: string;
  area: GoldenIntegrityArea;
  passed: boolean;
};

export type GoldenCaseResult = {
  caseId: string;
  passed: boolean;
  checks: GoldenCheck[];
};

export type GoldenSuiteResult = {
  suiteVersion: 1;
  passed: boolean;
  caseCount: number;
  checkCount: number;
  passedCheckCount: number;
  failedCheckIds: string[];
  cases: GoldenCaseResult[];
};

type GoldenDestination = {
  university: string;
  city: string;
  country: string;
};

type GoldenCase = {
  id: string;
  input: ExchangeProfileInput;
  expected: GoldenDestination;
};

const BASE_INPUT = {
  monthlyBudgetSgd: 2_300,
  stayLengthMonths: 4,
  housingPreference: "shared",
  travelStyle: "balanced",
  dietaryNeeds: [],
  plannedActivities: [],
  nusModuleCodes: [],
  startDate: "2026-09-01",
  endDate: "2026-12-20"
} satisfies Omit<ExchangeProfileInput, "partnerUniversityId" | "countryId" | "universityName">;

export const GOLDEN_INTEGRITY_CASES: readonly GoldenCase[] = [
  {
    id: "ucl-london",
    input: { ...BASE_INPUT, partnerUniversityId: "ucl" },
    expected: {
      university: "University College London",
      city: "London",
      country: "United Kingdom"
    }
  },
  {
    id: "insa-lyon",
    input: { ...BASE_INPUT, countryId: "france", universityName: "INSA Lyon" },
    expected: {
      university: "INSA Lyon",
      city: "Lyon",
      country: "France"
    }
  },
  {
    id: "stanford-california",
    input: { ...BASE_INPUT, countryId: "united-states", universityName: "Stanford University" },
    expected: {
      university: "Stanford University",
      city: "Stanford",
      country: "United States"
    }
  }
] as const;

export function checkDestinationIntegrity(
  plan: ExchangePlan,
  expected: GoldenDestination
): GoldenCheck[] {
  return [
    check(
      "destination.expected-university",
      "destination",
      plan.partnerUniversity.name === expected.university
    ),
    check(
      "destination.expected-city",
      "destination",
      plan.profile.destinationCity === expected.city
    ),
    check(
      "destination.expected-country",
      "destination",
      plan.profile.destinationCountry === expected.country
    ),
    check(
      "destination.profile-partner-sync",
      "destination",
      plan.profile.partnerUniversityName === plan.partnerUniversity.name &&
        plan.profile.partnerUniversityId === plan.partnerUniversity.id
    ),
    check(
      "destination.profile-location-sync",
      "destination",
      plan.profile.destinationCity === plan.partnerUniversity.city &&
        plan.profile.destinationCountry === plan.partnerUniversity.country
    ),
    check(
      "destination.feature-location-sync",
      "destination",
      plan.visa.destinationCountry === plan.profile.destinationCountry &&
        plan.culture.destinationCity === plan.profile.destinationCity &&
        plan.culture.destinationCountry === plan.profile.destinationCountry
    )
  ];
}

export function checkSourceIntegrity(plan: ExchangePlan): GoldenCheck[] {
  const sourceIds = new Set(plan.sources.map((source) => source.id));
  const referencedIds = collectReferencedSourceIds(plan);
  const validUrls = plan.sources.every((source) => isSafeSourceUrl(source.url));
  const validTimestamps = plan.sources.every((source) =>
    Number.isFinite(Date.parse(source.fetchedAt))
  );
  const featureSourcesIncluded = [plan.visa.source?.url, plan.culture.source?.url]
    .filter((url): url is string => Boolean(url))
    .every((url) => plan.sources.some((source) => source.url === url));

  return [
    check("sources.present", "sources", plan.sources.length > 0),
    check("sources.unique-ids", "sources", sourceIds.size === plan.sources.length),
    check(
      "sources.references-resolve",
      "sources",
      referencedIds.length > 0 && referencedIds.every((id) => sourceIds.has(id))
    ),
    check("sources.safe-urls", "sources", validUrls),
    check("sources.valid-timestamps", "sources", validTimestamps),
    check("sources.feature-sources-included", "sources", featureSourcesIncluded)
  ];
}

export async function checkPdfIntegrity(
  plan: ExchangePlan,
  pdfBytes: Uint8Array
): Promise<GoldenCheck[]> {
  const hasPdfHeader = new TextDecoder("ascii").decode(pdfBytes.slice(0, 5)) === "%PDF-";
  let document: PDFDocument | undefined;
  try {
    document = await PDFDocument.load(pdfBytes, { updateMetadata: false });
  } catch {
    document = undefined;
  }

  const annotationCount = document
    ? document.getPages().reduce((total, page) => total + (page.node.Annots()?.size() ?? 0), 0)
    : 0;

  return [
    check("pdf.header", "pdf", hasPdfHeader),
    check("pdf.parseable", "pdf", Boolean(document)),
    check("pdf.minimum-size", "pdf", pdfBytes.byteLength > 10_000),
    check("pdf.minimum-pages", "pdf", (document?.getPageCount() ?? 0) >= 4),
    check(
      "pdf.destination-title",
      "pdf",
      document?.getTitle() === `${plan.partnerUniversity.name} exchange plan`
    ),
    check(
      "pdf.source-link-annotations",
      "pdf",
      plan.sources.length > 0 && annotationCount >= plan.sources.length
    )
  ];
}

export async function runGoldenIntegrityCase(
  goldenCase: GoldenCase
): Promise<GoldenCaseResult> {
  const { plan } = buildPlanResponseForInput(goldenCase.input);
  const planChecks = [
    ...checkDestinationIntegrity(plan, goldenCase.expected),
    ...checkSourceIntegrity(plan)
  ];
  const pdf = await renderPlanPdf(plan);
  const checks = [...planChecks, ...await checkPdfIntegrity(plan, pdf)];
  return {
    caseId: goldenCase.id,
    passed: checks.every((item) => item.passed),
    checks
  };
}

export async function runGoldenIntegritySuite(): Promise<GoldenSuiteResult> {
  const cases: GoldenCaseResult[] = [];
  for (const goldenCase of GOLDEN_INTEGRITY_CASES) {
    cases.push(await runGoldenIntegrityCase(goldenCase));
  }

  const checks = cases.flatMap((result) => result.checks);
  const failedCheckIds = cases.flatMap((result) =>
    result.checks
      .filter((item) => !item.passed)
      .map((item) => `${result.caseId}:${item.id}`)
  );
  return {
    suiteVersion: 1,
    passed: failedCheckIds.length === 0,
    caseCount: cases.length,
    checkCount: checks.length,
    passedCheckCount: checks.filter((item) => item.passed).length,
    failedCheckIds,
    cases
  };
}

function collectReferencedSourceIds(plan: ExchangePlan) {
  return [
    ...plan.accommodation.rankedOptions.flatMap((option) => option.sourceRefIds),
    ...plan.deadlines.flatMap((deadline) => deadline.sourceRefIds),
    ...plan.localLife.places.flatMap((place) => place.sourceRefIds),
    ...plan.dailyLogistics.arrival.flatMap((item) => item.sourceRefIds),
    ...plan.dailyLogistics.weekOne.flatMap((item) => item.sourceRefIds),
    ...plan.dailyLogistics.ongoing.flatMap((item) => item.sourceRefIds),
    ...plan.qna.flatMap((answer) => answer.sourceRefIds),
    ...(plan.aiGuidance?.evidenceSourceRefIds ?? [])
  ];
}

function isSafeSourceUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && Boolean(url.hostname);
  } catch {
    return false;
  }
}

function check(id: string, area: GoldenIntegrityArea, passed: boolean): GoldenCheck {
  return { id, area, passed };
}
