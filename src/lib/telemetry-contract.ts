import { z } from "zod";

export const TELEMETRY_SCHEMA_VERSION = 1 as const;

export const telemetryFeatureSchema = z.enum([
  "plan",
  "pdf",
  "qna",
  "nusmods",
  "accommodation-search",
  "golden-eval"
]);

export const telemetryOutcomeSchema = z.enum([
  "success",
  "validation-error",
  "provider-fallback",
  "rate-limited",
  "failure"
]);

export const telemetryExecutionModeSchema = z.enum([
  "deterministic",
  "openai-grounded",
  "not-applicable"
]);

export const telemetryRegionSchema = z.enum([
  "asia",
  "europe",
  "uk",
  "us",
  "south-america",
  "unknown"
]);

export const telemetryDurationBucketSchema = z.enum([
  "under-250ms",
  "250ms-to-1s",
  "1s-to-5s",
  "5s-to-20s",
  "over-20s"
]);

export const telemetryIntegritySchema = z.enum(["passed", "failed", "not-checked"]);

export const telemetryObservationSchema = z.object({
  schemaVersion: z.literal(TELEMETRY_SCHEMA_VERSION),
  day: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  feature: telemetryFeatureSchema,
  outcome: telemetryOutcomeSchema,
  executionMode: telemetryExecutionModeSchema,
  destinationRegion: telemetryRegionSchema,
  durationBucket: telemetryDurationBucketSchema,
  sourceIntegrity: telemetryIntegritySchema,
  pdfIntegrity: telemetryIntegritySchema
}).strict();

export type TelemetryFeature = z.infer<typeof telemetryFeatureSchema>;
export type TelemetryOutcome = z.infer<typeof telemetryOutcomeSchema>;
export type TelemetryExecutionMode = z.infer<typeof telemetryExecutionModeSchema>;
export type TelemetryRegion = z.infer<typeof telemetryRegionSchema>;
export type TelemetryDurationBucket = z.infer<typeof telemetryDurationBucketSchema>;
export type TelemetryIntegrity = z.infer<typeof telemetryIntegritySchema>;
export type TelemetryObservation = z.infer<typeof telemetryObservationSchema>;

export type TelemetryObservationInput = {
  feature: TelemetryFeature;
  outcome: TelemetryOutcome;
  executionMode?: TelemetryExecutionMode;
  destinationRegion?: TelemetryRegion;
  durationMs: number;
  sourceIntegrity?: TelemetryIntegrity;
  pdfIntegrity?: TelemetryIntegrity;
  occurredAt?: Date;
};

export const TELEMETRY_COUNTER_PREFIXES = [
  "total",
  "feature",
  "outcome",
  "executionMode",
  "destinationRegion",
  "durationBucket",
  "sourceIntegrity",
  "pdfIntegrity"
] as const;

export type TelemetryCounterPrefix = (typeof TELEMETRY_COUNTER_PREFIXES)[number];

export type TelemetryIncrement = {
  field: string;
  amount: 1;
};

export function createTelemetryObservation(
  input: TelemetryObservationInput
): TelemetryObservation {
  if (!Number.isFinite(input.durationMs) || input.durationMs < 0) {
    throw new TypeError("Telemetry duration must be a finite non-negative number.");
  }

  const occurredAt = input.occurredAt ?? new Date();
  if (Number.isNaN(occurredAt.getTime())) {
    throw new TypeError("Telemetry timestamp must be valid.");
  }

  return telemetryObservationSchema.parse({
    schemaVersion: TELEMETRY_SCHEMA_VERSION,
    day: occurredAt.toISOString().slice(0, 10),
    feature: input.feature,
    outcome: input.outcome,
    executionMode: input.executionMode ?? "not-applicable",
    destinationRegion: input.destinationRegion ?? "unknown",
    durationBucket: bucketTelemetryDuration(input.durationMs),
    sourceIntegrity: input.sourceIntegrity ?? "not-checked",
    pdfIntegrity: input.pdfIntegrity ?? "not-checked"
  });
}

export function bucketTelemetryDuration(durationMs: number): TelemetryDurationBucket {
  if (!Number.isFinite(durationMs) || durationMs < 0) {
    throw new TypeError("Telemetry duration must be a finite non-negative number.");
  }
  if (durationMs < 250) return "under-250ms";
  if (durationMs < 1_000) return "250ms-to-1s";
  if (durationMs < 5_000) return "1s-to-5s";
  if (durationMs < 20_000) return "5s-to-20s";
  return "over-20s";
}

export function observationToIncrements(
  observation: TelemetryObservation
): readonly TelemetryIncrement[] {
  const parsed = telemetryObservationSchema.parse(observation);
  return [
    { field: "total", amount: 1 },
    { field: `feature:${parsed.feature}`, amount: 1 },
    { field: `outcome:${parsed.outcome}`, amount: 1 },
    { field: `executionMode:${parsed.executionMode}`, amount: 1 },
    { field: `destinationRegion:${parsed.destinationRegion}`, amount: 1 },
    { field: `durationBucket:${parsed.durationBucket}`, amount: 1 },
    { field: `sourceIntegrity:${parsed.sourceIntegrity}`, amount: 1 },
    { field: `pdfIntegrity:${parsed.pdfIntegrity}`, amount: 1 }
  ];
}
