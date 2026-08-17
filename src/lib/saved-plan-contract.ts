import { z } from "zod";

import type { ExchangePlan } from "./schema";

export const SAVED_PLAN_SCHEMA_VERSION = 1 as const;

const isoDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const isoDateTimeSchema = z.string().datetime({ offset: true });
const sourceRefIdsSchema = z.array(z.string().min(1).max(160)).max(100);

const sourceRefSchema = z.object({
  id: z.string().min(1).max(160),
  title: z.string().min(1).max(500),
  url: z.string().url().max(2_048),
  provider: z.string().min(1).max(160),
  fetchedAt: isoDateTimeSchema,
  snippet: z.string().max(4_000).optional(),
  confidence: z.enum(["low", "medium", "high"])
}).passthrough();

const profileSchema = z.object({
  partnerUniversityId: z.string().min(1).max(120),
  countryId: z.string().min(1).max(120),
  universityName: z.string().max(240).optional(),
  universityPartnership: z.enum(["university-wide", "faculty-level"]).optional(),
  monthlyBudgetSgd: z.number().min(800).max(12_000),
  stayLengthMonths: z.number().min(1).max(12),
  housingPreference: z.enum(["school", "private", "shared", "solo", "hotel"]),
  travelStyle: z.enum(["budget", "balanced", "comfort"]),
  dietaryNeeds: z.array(z.string().max(120)).max(12),
  plannedActivities: z.array(z.string().max(120)).max(12),
  academicYear: z.string().regex(/^\d{4}-\d{4}$/).optional(),
  nusModuleCodes: z.array(z.string().min(3).max(16)).max(6),
  startDate: isoDateSchema,
  endDate: isoDateSchema,
  studentId: z.string().max(160).optional(),
  homeUniversity: z.literal("NUS"),
  destinationRegion: z.enum(["asia", "europe", "uk", "us", "south-america"]),
  destinationCountry: z.string().min(1).max(160),
  destinationCity: z.string().min(1).max(160),
  partnerUniversityName: z.string().min(1).max(240)
}).passthrough();

const partnerUniversitySchema = z.object({
  id: z.string().min(1).max(120),
  name: z.string().min(1).max(240),
  country: z.string().min(1).max(160),
  city: z.string().min(1).max(160),
  region: z.enum(["asia", "europe", "uk", "us", "south-america"]),
  termLabel: z.string().max(240),
  campusArea: z.string().max(240),
  heroImage: z.string().max(2_048),
  accommodationUrl: z.string().url().max(2_048),
  strengths: z.array(z.string().max(240)).max(20)
}).passthrough();

const packingItemSchema = z.object({
  label: z.string().min(1).max(240),
  reason: z.string().max(1_000),
  priority: z.enum(["must", "recommended", "optional"]),
  deadline: z.string().max(240).optional()
}).passthrough();

const dailyLogisticsItemSchema = z.object({
  title: z.string().min(1).max(240),
  detail: z.string().max(2_000),
  timing: z.enum(["arrival", "week-one", "ongoing"]),
  linkedFeature: z.enum([
    "visa",
    "accommodation",
    "moduleMapping",
    "budget",
    "packing",
    "travel",
    "localLife"
  ]),
  sourceRefIds: sourceRefIdsSchema
}).passthrough();

export const exchangePlanSnapshotSchema = z.object({
  profile: profileSchema,
  partnerUniversity: partnerUniversitySchema,
  budget: z.object({
    monthlyEstimateSgd: z.number().nonnegative(),
    basis: z.enum(["planning-envelope", "seeded-estimate", "live-estimate"]),
    categories: z.object({
      rent: z.number().nonnegative(),
      food: z.number().nonnegative(),
      groceries: z.number().nonnegative(),
      transport: z.number().nonnegative(),
      mobile: z.number().nonnegative(),
      leisure: z.number().nonnegative(),
      emergencyBuffer: z.number().nonnegative()
    }).passthrough(),
    confidence: z.enum(["low", "medium", "high"]),
    notes: z.array(z.string().max(2_000)).max(50)
  }).passthrough(),
  accommodation: z.object({
    rankedOptions: z.array(z.object({
      id: z.string().min(1).max(160),
      title: z.string().min(1).max(500),
      provider: z.enum(["school", "airbnb", "agoda", "trip", "booking", "web"]),
      url: z.string().url().max(2_048),
      estimatedMonthlyCostSgd: z.number().nonnegative().optional(),
      commuteMinutes: z.number().nonnegative().optional(),
      fitScore: z.number().optional(),
      rankingReasons: z.array(z.string().max(1_000)).max(30),
      tradeoffs: z.array(z.string().max(1_000)).max(30),
      sourceRefIds: sourceRefIdsSchema,
      status: z.enum(["live-link", "seeded-fallback", "needs-review"])
    }).passthrough()).max(100),
    recommendationSummary: z.string().max(4_000),
    risks: z.array(z.string().max(2_000)).max(50),
    generatedBy: z.enum(["mock", "openai", "hybrid"])
  }).passthrough(),
  packing: z.object({
    essentials: z.array(packingItemSchema).max(100),
    weatherBased: z.array(packingItemSchema).max(100),
    accommodationBased: z.array(packingItemSchema).max(100),
    documents: z.array(packingItemSchema).max(100)
  }).passthrough(),
  deadlines: z.array(z.object({
    title: z.string().min(1).max(500),
    dueDate: isoDateSchema.optional(),
    category: z.enum(["visa", "accommodation", "modules", "packing", "travel"]),
    urgency: z.enum(["low", "medium", "high"]),
    linkedFeature: z.enum(["visa", "accommodation", "moduleMapping", "packing", "travel"]),
    sourceRefIds: sourceRefIdsSchema
  }).passthrough()).max(100),
  localLife: z.object({
    groceries: z.array(z.string().max(500)).max(100),
    foodAreas: z.array(z.string().max(500)).max(100),
    transportNotes: z.array(z.string().max(2_000)).max(100),
    weekendIdeas: z.array(z.string().max(1_000)).max(100),
    communityIdeas: z.array(z.string().max(1_000)).max(100),
    places: z.array(z.object({
      id: z.string().min(1).max(160),
      title: z.string().min(1).max(500),
      category: z.enum([
        "groceries",
        "food",
        "study",
        "health",
        "culture",
        "nature",
        "nightlife",
        "weekend"
      ]),
      mapsUrl: z.string().url().max(2_048),
      whyRecommended: z.string().max(2_000),
      status: z.enum(["live-search", "verified-place"]),
      sourceRefIds: sourceRefIdsSchema
    }).passthrough()).max(100)
  }).passthrough(),
  visa: z.object({
    destinationCountry: z.string().min(1).max(160),
    decision: z.literal("not-evaluated"),
    reviewStatus: z.enum(["official-source-available", "needs-review"]),
    notices: z.array(z.string().max(2_000)).max(100),
    source: z.object({
      authority: z.string().min(1).max(240),
      title: z.string().min(1).max(500),
      url: z.string().url().max(2_048)
    }).passthrough().optional()
  }).passthrough(),
  culture: z.object({
    destinationCity: z.string().min(1).max(160),
    destinationCountry: z.string().min(1).max(160),
    reviewStatus: z.enum(["reviewed", "needs-review"]),
    etiquetteTips: z.array(z.string().max(2_000)).max(100),
    foodNotes: z.array(z.string().max(2_000)).max(100),
    transportNotes: z.array(z.string().max(2_000)).max(100),
    paymentNotes: z.array(z.string().max(2_000)).max(100),
    notices: z.array(z.string().max(2_000)).max(100),
    source: z.object({
      title: z.string().min(1).max(500),
      url: z.string().url().max(2_048)
    }).passthrough().optional()
  }).passthrough(),
  academics: z.object({
    academicYear: z.string().regex(/^\d{4}-\d{4}$/).optional(),
    modules: z.array(z.object({
      moduleCode: z.string().min(3).max(16),
      academicYear: z.string().regex(/^\d{4}-\d{4}$/),
      title: z.string().max(500).optional(),
      moduleCredit: z.string().max(40).optional(),
      semesters: z.array(z.number().int().min(1).max(4)).max(4).optional(),
      mappingStatus: z.enum(["candidate-only", "approved", "not-found"])
        .transform((status) => status === "candidate-only" ? "not-found" as const : status),
      approvalRequired: z.boolean(),
      approvedMappings: z.array(z.object({
        id: z.string().min(1).max(160),
        faculty: z.string().max(240).optional(),
        partnerUniversity: z.string().min(1).max(240),
        nusCourses: z.array(z.object({
          code: z.string().max(40).optional(),
          title: z.string().max(500).optional(),
          units: z.string().max(40).optional(),
          display: z.string().max(800).optional()
        }).passthrough()).max(4),
        partnerCourses: z.array(z.object({
          code: z.string().max(80).optional(),
          title: z.string().max(500).optional(),
          units: z.string().max(40).optional(),
          display: z.string().max(800).optional()
        }).passthrough()).max(4),
        source: z.object({
          id: z.string().min(1).max(160),
          label: z.string().min(1).max(500),
          date: isoDateSchema,
          locator: z.string().min(1).max(500)
        }).passthrough()
      }).passthrough()).max(200).default([]),
      lookupStatus: z.enum(["not-requested", "live", "stale", "unavailable"]),
      sourceUrl: z.string().url().max(2_048).optional(),
      warning: z.string().max(2_000).optional()
    }).passthrough()).max(50),
    suggestedModuleCodes: z.array(z.string().min(3).max(16)).max(12).default([]),
    notice: z.string().max(4_000)
  }).passthrough(),
  dailyLogistics: z.object({
    arrival: z.array(dailyLogisticsItemSchema).max(100),
    weekOne: z.array(dailyLogisticsItemSchema).max(100),
    ongoing: z.array(dailyLogisticsItemSchema).max(100),
    parentAssurance: z.array(z.string().max(2_000)).max(100),
    openQuestions: z.array(z.string().max(2_000)).max(100)
  }).passthrough(),
  qna: z.array(z.object({
    id: z.string().min(1).max(160),
    question: z.string().max(1_000),
    answer: z.string().max(10_000),
    confidence: z.enum(["low", "medium", "high"]),
    sourceRefIds: sourceRefIdsSchema
  }).passthrough()).max(100),
  sources: z.array(sourceRefSchema).max(300),
  aiGuidance: z.object({
    provider: z.literal("openai"),
    model: z.string().min(1).max(160),
    promptVersion: z.string().min(1).max(160),
    traceId: z.string().min(1).max(240),
    generatedAt: isoDateTimeSchema,
    cached: z.boolean(),
    summary: z.string().max(10_000),
    accommodationSummary: z.string().max(10_000),
    packingPriorities: z.array(packingItemSchema).max(100),
    logisticsPriorities: z.array(dailyLogisticsItemSchema).max(100),
    caveats: z.array(z.string().max(2_000)).max(100),
    evidenceSourceRefIds: sourceRefIdsSchema
  }).passthrough().optional(),
  generatedAt: isoDateTimeSchema
}).passthrough();

export const createSavedPlanRequestSchema = z.object({
  schemaVersion: z.literal(SAVED_PLAN_SCHEMA_VERSION),
  label: z.string().trim().min(1).max(120).optional(),
  plan: exchangePlanSnapshotSchema
}).strict();

export const updateSavedPlanRequestSchema = z.object({
  schemaVersion: z.literal(SAVED_PLAN_SCHEMA_VERSION),
  expectedVersion: z.number().int().positive().max(2_147_483_646),
  label: z.string().trim().min(1).max(120).nullable().optional(),
  plan: exchangePlanSnapshotSchema
}).strict();

export const savedPlanIdSchema = z.string().uuid();
export const resumeTokenSchema = z.string().regex(/^[A-Za-z0-9_-]{43}$/);

export type SavedPlanPayload = ExchangePlan;
export type CreateSavedPlanRequest = z.infer<typeof createSavedPlanRequestSchema>;
export type UpdateSavedPlanRequest = z.infer<typeof updateSavedPlanRequestSchema>;

export type SavedPlanMetadata = {
  id: string;
  schemaVersion: typeof SAVED_PLAN_SCHEMA_VERSION;
  version: number;
  label: string | null;
  createdAt: string;
  updatedAt: string;
  expiresAt: string;
};

export type SavedPlanDocument = SavedPlanMetadata & {
  plan: SavedPlanPayload;
};

export type CreateSavedPlanResponse = {
  savedPlan: SavedPlanMetadata;
  resumeToken: string;
};

export type GetSavedPlanResponse = {
  savedPlan: SavedPlanDocument;
};
