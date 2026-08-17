import {
  createTelemetryObservation,
  observationToIncrements,
  telemetryDurationBucketSchema,
  telemetryExecutionModeSchema,
  telemetryFeatureSchema,
  telemetryIntegritySchema,
  telemetryOutcomeSchema,
  telemetryRegionSchema,
  type TelemetryObservationInput
} from "./telemetry-contract";
import {
  createTelemetryStoreFromEnv,
  type DailyTelemetryCounters,
  type TelemetryStore
} from "./telemetry-store";

const SUMMARY_DAY_LIMIT = 90;
let defaultStore: TelemetryStore | undefined;

export type TelemetrySummary = {
  schemaVersion: 1;
  window: {
    from: string;
    to: string;
    days: number;
  };
  storage: {
    kind: TelemetryStore["kind"];
    durableAcrossInstances: boolean;
  };
  total: number;
  byFeature: Record<string, number>;
  byOutcome: Record<string, number>;
  byExecutionMode: Record<string, number>;
  byDestinationRegion: Record<string, number>;
  byDurationBucket: Record<string, number>;
  integrity: {
    sources: Record<string, number>;
    pdf: Record<string, number>;
  };
};

export async function recordTelemetry(
  input: TelemetryObservationInput,
  store = getTelemetryStore()
) {
  const observation = createTelemetryObservation(input);
  await store.increment(observation.day, observationToIncrements(observation));
  return observation;
}

export async function recordTelemetrySafely(
  input: TelemetryObservationInput,
  store = getTelemetryStore()
) {
  try {
    await recordTelemetry(input, store);
    return true;
  } catch (error) {
    console.error(
      "Telemetry aggregate write failed",
      error instanceof Error ? error.name : "UnknownError"
    );
    return false;
  }
}

export async function getTelemetrySummary(
  options: { days?: number; now?: Date } = {},
  store = getTelemetryStore()
): Promise<TelemetrySummary> {
  const days = options.days ?? 7;
  if (!Number.isInteger(days) || days < 1 || days > SUMMARY_DAY_LIMIT) {
    throw new TypeError(`Telemetry summary days must be between 1 and ${SUMMARY_DAY_LIMIT}.`);
  }
  const now = options.now ?? new Date();
  if (Number.isNaN(now.getTime())) {
    throw new TypeError("Telemetry summary timestamp must be valid.");
  }

  const requestedDays = utcDaysEndingAt(now, days);
  const daily = await store.readDaily(requestedDays);
  return summarizeDailyCounters(daily, store.kind);
}

export function getTelemetryStore() {
  defaultStore ??= createTelemetryStoreFromEnv();
  return defaultStore;
}

export function summarizeDailyCounters(
  daily: readonly DailyTelemetryCounters[],
  storeKind: TelemetryStore["kind"]
): TelemetrySummary {
  if (daily.length === 0) {
    throw new TypeError("Telemetry summary requires at least one day.");
  }

  const merged: Record<string, number> = {};
  for (const entry of daily) {
    for (const [field, count] of Object.entries(entry.counters)) {
      if (!Number.isSafeInteger(count) || count < 0) {
        throw new TypeError("Telemetry counter is invalid.");
      }
      merged[field] = (merged[field] ?? 0) + count;
    }
  }

  return {
    schemaVersion: 1,
    window: {
      from: daily[0].day,
      to: daily[daily.length - 1].day,
      days: daily.length
    },
    storage: {
      kind: storeKind,
      durableAcrossInstances: storeKind === "vercel-rest"
    },
    total: merged.total ?? 0,
    byFeature: readKnownCounters(merged, "feature", telemetryFeatureSchema.options),
    byOutcome: readKnownCounters(merged, "outcome", telemetryOutcomeSchema.options),
    byExecutionMode: readKnownCounters(
      merged,
      "executionMode",
      telemetryExecutionModeSchema.options
    ),
    byDestinationRegion: readKnownCounters(
      merged,
      "destinationRegion",
      telemetryRegionSchema.options
    ),
    byDurationBucket: readKnownCounters(
      merged,
      "durationBucket",
      telemetryDurationBucketSchema.options
    ),
    integrity: {
      sources: readKnownCounters(merged, "sourceIntegrity", telemetryIntegritySchema.options),
      pdf: readKnownCounters(merged, "pdfIntegrity", telemetryIntegritySchema.options)
    }
  };
}

function readKnownCounters(
  counters: Readonly<Record<string, number>>,
  prefix: string,
  values: readonly string[]
) {
  return Object.fromEntries(
    values.map((value) => [value, counters[`${prefix}:${value}`] ?? 0])
  );
}

function utcDaysEndingAt(now: Date, days: number) {
  const end = new Date(Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate()
  ));
  return Array.from({ length: days }, (_, index) => {
    const day = new Date(end);
    day.setUTCDate(end.getUTCDate() - (days - index - 1));
    return day.toISOString().slice(0, 10);
  });
}

export function __resetTelemetryStoreForTests() {
  defaultStore = undefined;
}
