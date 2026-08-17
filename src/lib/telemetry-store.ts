import type { TelemetryIncrement } from "./telemetry-contract";

export type TelemetryStoreKind = "memory" | "vercel-rest";

export type DailyTelemetryCounters = {
  day: string;
  counters: Readonly<Record<string, number>>;
};

export interface TelemetryStore {
  readonly kind: TelemetryStoreKind;
  increment(day: string, increments: readonly TelemetryIncrement[]): Promise<void>;
  readDaily(days: readonly string[]): Promise<DailyTelemetryCounters[]>;
}

const DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const COUNTER_FIELD_PATTERN = /^[a-zA-Z][a-zA-Z0-9-]*(?::[a-zA-Z0-9-]+)?$/;
const DEFAULT_RETENTION_SECONDS = 400 * 24 * 60 * 60;
const DEFAULT_KEY_PREFIX = "atlas:telemetry:v1";

export class MemoryTelemetryStore implements TelemetryStore {
  readonly kind = "memory" as const;
  private readonly daily = new Map<string, Map<string, number>>();

  async increment(day: string, increments: readonly TelemetryIncrement[]) {
    validateWrite(day, increments);
    const counters = this.daily.get(day) ?? new Map<string, number>();
    for (const increment of increments) {
      counters.set(increment.field, (counters.get(increment.field) ?? 0) + increment.amount);
    }
    this.daily.set(day, counters);
  }

  async readDaily(days: readonly string[]) {
    validateDays(days);
    return days.map((day) => ({
      day,
      counters: Object.fromEntries(this.daily.get(day) ?? [])
    }));
  }
}

type FetchLike = typeof fetch;

type RestStoreOptions = {
  url: string;
  token: string;
  fetchImpl?: FetchLike;
  keyPrefix?: string;
  retentionSeconds?: number;
};

export class VercelRestTelemetryStore implements TelemetryStore {
  readonly kind = "vercel-rest" as const;
  private readonly url: string;
  private readonly token: string;
  private readonly fetchImpl: FetchLike;
  private readonly keyPrefix: string;
  private readonly retentionSeconds: number;

  constructor(options: RestStoreOptions) {
    const url = new URL(options.url);
    if (url.protocol !== "https:") {
      throw new TypeError("Telemetry REST store requires HTTPS.");
    }
    if (!options.token.trim()) {
      throw new TypeError("Telemetry REST store token is required.");
    }

    const keyPrefix = options.keyPrefix ?? DEFAULT_KEY_PREFIX;
    if (!/^[a-zA-Z0-9:_-]{1,80}$/.test(keyPrefix)) {
      throw new TypeError("Telemetry key prefix is invalid.");
    }

    const retentionSeconds = options.retentionSeconds ?? DEFAULT_RETENTION_SECONDS;
    if (!Number.isInteger(retentionSeconds) || retentionSeconds < 86_400) {
      throw new TypeError("Telemetry retention must be at least one day.");
    }

    this.url = url.toString().replace(/\/$/, "");
    this.token = options.token;
    this.fetchImpl = options.fetchImpl ?? fetch;
    this.keyPrefix = keyPrefix;
    this.retentionSeconds = retentionSeconds;
  }

  async increment(day: string, increments: readonly TelemetryIncrement[]) {
    validateWrite(day, increments);
    const key = this.keyForDay(day);
    const commands: Array<Array<string | number>> = increments.map((increment) => [
      "HINCRBY",
      key,
      increment.field,
      increment.amount
    ]);
    commands.push(["EXPIRE", key, this.retentionSeconds]);
    await this.pipeline(commands);
  }

  async readDaily(days: readonly string[]) {
    validateDays(days);
    if (days.length === 0) return [];

    const result = await this.pipeline(days.map((day) => ["HGETALL", this.keyForDay(day)]));
    return days.map((day, index) => ({
      day,
      counters: parseHashResult(result[index]?.result)
    }));
  }

  private keyForDay(day: string) {
    return `${this.keyPrefix}:${day}`;
  }

  private async pipeline(commands: Array<Array<string | number>>) {
    const response = await this.fetchImpl(`${this.url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(commands),
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error(`Telemetry store request failed with status ${response.status}.`);
    }

    const value = await response.json() as unknown;
    if (!Array.isArray(value) || value.some((entry) => !isPipelineResult(entry))) {
      throw new Error("Telemetry store returned an invalid response.");
    }
    return value as Array<{ result?: unknown; error?: string }>;
  }
}

export function createTelemetryStoreFromEnv(
  env: NodeJS.ProcessEnv = process.env,
  fetchImpl?: FetchLike
): TelemetryStore {
  const url = env.KV_REST_API_URL ?? env.REDIS_REST_URL;
  const token = env.KV_REST_API_TOKEN ?? env.REDIS_REST_TOKEN;

  if (!url && !token) return new MemoryTelemetryStore();
  if (!url || !token) {
    throw new Error("Telemetry REST storage requires both a URL and token.");
  }

  return new VercelRestTelemetryStore({
    url,
    token,
    fetchImpl,
    keyPrefix: env.TELEMETRY_KEY_PREFIX
  });
}

function validateWrite(day: string, increments: readonly TelemetryIncrement[]) {
  validateDay(day);
  if (increments.length < 1 || increments.length > 16) {
    throw new TypeError("Telemetry increment count is invalid.");
  }
  for (const increment of increments) {
    if (!COUNTER_FIELD_PATTERN.test(increment.field) || increment.amount !== 1) {
      throw new TypeError("Telemetry increment is invalid.");
    }
  }
}

function validateDays(days: readonly string[]) {
  if (days.length > 90) {
    throw new TypeError("Telemetry summaries are limited to 90 days.");
  }
  days.forEach(validateDay);
}

function validateDay(day: string) {
  if (!DAY_PATTERN.test(day) || Number.isNaN(Date.parse(`${day}T00:00:00.000Z`))) {
    throw new TypeError("Telemetry day is invalid.");
  }
}

function isPipelineResult(value: unknown): value is { result?: unknown; error?: string } {
  return typeof value === "object" && value !== null &&
    (!("error" in value) || typeof value.error === "string");
}

function parseHashResult(value: unknown): Readonly<Record<string, number>> {
  if (value === null || value === undefined) return {};

  const entries: Array<[string, unknown]> = [];
  if (Array.isArray(value)) {
    if (value.length % 2 !== 0) {
      throw new Error("Telemetry store returned an invalid hash.");
    }
    for (let index = 0; index < value.length; index += 2) {
      entries.push([String(value[index]), value[index + 1]]);
    }
  } else if (typeof value === "object") {
    entries.push(...Object.entries(value as Record<string, unknown>));
  } else {
    throw new Error("Telemetry store returned an invalid hash.");
  }

  const counters: Record<string, number> = {};
  for (const [field, rawCount] of entries) {
    if (!COUNTER_FIELD_PATTERN.test(field)) {
      throw new Error("Telemetry store returned an invalid counter field.");
    }
    const count = Number(rawCount);
    if (!Number.isSafeInteger(count) || count < 0) {
      throw new Error("Telemetry store returned an invalid counter value.");
    }
    counters[field] = count;
  }
  return counters;
}
