import "server-only";

import { createHash, randomBytes } from "node:crypto";

import {
  SAVED_PLAN_SCHEMA_VERSION,
  type SavedPlanDocument,
  type SavedPlanMetadata,
  type SavedPlanPayload
} from "./saved-plan-contract";

const TABLE_NAME = "exchange_plan_snapshots";
const SELECT_COLUMNS = "id,version,label,plan_data,created_at,updated_at,expires_at";
const DEFAULT_RETENTION_DAYS = 30;

type FetchImplementation = typeof fetch;

type SavedPlanRow = {
  id: string;
  version: number;
  label: string | null;
  plan_data: SavedPlanPayload;
  created_at: string;
  updated_at: string;
  expires_at: string;
};

export class PersistenceNotConfiguredError extends Error {
  constructor() {
    super(
      "Saved-plan persistence is unavailable because SUPABASE_URL and " +
      "SUPABASE_SERVICE_ROLE_KEY are not configured."
    );
    this.name = "PersistenceNotConfiguredError";
  }
}

export class SavedPlanStoreError extends Error {
  constructor(message = "The saved-plan store request failed.") {
    super(message);
    this.name = "SavedPlanStoreError";
  }
}

export class SavedPlanNotFoundError extends Error {
  constructor() {
    super("The saved plan was not found or the resume token is invalid.");
    this.name = "SavedPlanNotFoundError";
  }
}

export class SavedPlanVersionConflictError extends Error {
  readonly currentVersion: number;

  constructor(currentVersion: number) {
    super(`The saved plan has changed. Its current version is ${currentVersion}.`);
    this.name = "SavedPlanVersionConflictError";
    this.currentVersion = currentVersion;
  }
}

export type SavedPlanStore = {
  create(input: {
    label?: string;
    plan: SavedPlanPayload;
  }): Promise<{ savedPlan: SavedPlanMetadata; resumeToken: string }>;
  get(input: { id: string; resumeToken: string }): Promise<SavedPlanDocument>;
  update(input: {
    id: string;
    resumeToken: string;
    expectedVersion: number;
    label?: string | null;
    plan: SavedPlanPayload;
  }): Promise<SavedPlanDocument>;
};

type StoreOptions = {
  supabaseUrl?: string;
  serviceRoleKey?: string;
  fetchImpl?: FetchImplementation;
  now?: () => Date;
  retentionDays?: number;
};

function requireConfiguration(options: StoreOptions) {
  const rawUrl = options.supabaseUrl ?? process.env.SUPABASE_URL;
  const serviceRoleKey =
    options.serviceRoleKey ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!rawUrl || !serviceRoleKey) {
    throw new PersistenceNotConfiguredError();
  }

  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    throw new PersistenceNotConfiguredError();
  }
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) {
    throw new PersistenceNotConfiguredError();
  }

  return {
    baseUrl: url.toString().replace(/\/$/, ""),
    serviceRoleKey
  };
}

export function hashResumeToken(resumeToken: string) {
  return createHash("sha256").update(resumeToken, "utf8").digest("hex");
}

export function createSupabaseSavedPlanStore(
  options: StoreOptions = {}
): SavedPlanStore {
  const fetchImpl = options.fetchImpl ?? fetch;
  const now = options.now ?? (() => new Date());
  const retentionDays = options.retentionDays ?? DEFAULT_RETENTION_DAYS;

  if (!Number.isInteger(retentionDays) || retentionDays < 1 || retentionDays > 365) {
    throw new TypeError("retentionDays must be an integer between 1 and 365.");
  }

  async function requestRows(
    query: string,
    init: RequestInit & { method: "GET" | "POST" | "PATCH" }
  ): Promise<SavedPlanRow[]> {
    const { baseUrl, serviceRoleKey } = requireConfiguration(options);
    const response = await fetchImpl(
      `${baseUrl}/rest/v1/${TABLE_NAME}${query}`,
      {
        ...init,
        headers: {
          apikey: serviceRoleKey,
          Authorization: `Bearer ${serviceRoleKey}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
          ...init.headers
        },
        cache: "no-store"
      }
    );

    if (!response.ok) {
      throw new SavedPlanStoreError();
    }

    const value: unknown = await response.json();
    if (!Array.isArray(value)) {
      throw new SavedPlanStoreError();
    }
    return value as SavedPlanRow[];
  }

  async function findAuthorizedRow(id: string, resumeToken: string) {
    const tokenHash = hashResumeToken(resumeToken);
    const query = buildFilterQuery({
      id,
      tokenHash,
      nowIso: now().toISOString()
    });
    const rows = await requestRows(query, { method: "GET" });
    return rows[0];
  }

  return {
    async create({ label, plan }) {
      const resumeToken = randomBytes(32).toString("base64url");
      const tokenHash = hashResumeToken(resumeToken);
      const createdAt = now();
      const expiresAt = new Date(
        createdAt.getTime() + retentionDays * 24 * 60 * 60 * 1_000
      );
      const rows = await requestRows(`?select=${SELECT_COLUMNS}`, {
        method: "POST",
        body: JSON.stringify({
          resume_token_hash: tokenHash,
          label: label ?? null,
          plan_data: plan,
          version: 1,
          created_at: createdAt.toISOString(),
          updated_at: createdAt.toISOString(),
          expires_at: expiresAt.toISOString()
        })
      });
      if (rows.length !== 1) throw new SavedPlanStoreError();

      return {
        savedPlan: toMetadata(rows[0]),
        resumeToken
      };
    },

    async get({ id, resumeToken }) {
      const row = await findAuthorizedRow(id, resumeToken);
      if (!row) throw new SavedPlanNotFoundError();
      return toDocument(row);
    },

    async update({ id, resumeToken, expectedVersion, label, plan }) {
      const tokenHash = hashResumeToken(resumeToken);
      const updatedAt = now().toISOString();
      const query = buildFilterQuery({
        id,
        tokenHash,
        nowIso: updatedAt,
        expectedVersion
      });
      const patch: Record<string, unknown> = {
        plan_data: plan,
        version: expectedVersion + 1,
        updated_at: updatedAt
      };
      if (label !== undefined) patch.label = label;

      const rows = await requestRows(query, {
        method: "PATCH",
        body: JSON.stringify(patch)
      });
      if (rows.length === 1) return toDocument(rows[0]);
      if (rows.length > 1) throw new SavedPlanStoreError();

      const current = await findAuthorizedRow(id, resumeToken);
      if (!current) throw new SavedPlanNotFoundError();
      throw new SavedPlanVersionConflictError(current.version);
    }
  };
}

function buildFilterQuery(input: {
  id: string;
  tokenHash: string;
  nowIso: string;
  expectedVersion?: number;
}) {
  const parameters = new URLSearchParams({
    id: `eq.${input.id}`,
    resume_token_hash: `eq.${input.tokenHash}`,
    expires_at: `gt.${input.nowIso}`,
    select: SELECT_COLUMNS,
    limit: "1"
  });
  if (input.expectedVersion !== undefined) {
    parameters.set("version", `eq.${input.expectedVersion}`);
  }
  return `?${parameters.toString()}`;
}

function toMetadata(row: SavedPlanRow): SavedPlanMetadata {
  return {
    id: row.id,
    schemaVersion: SAVED_PLAN_SCHEMA_VERSION,
    version: row.version,
    label: row.label,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    expiresAt: row.expires_at
  };
}

function toDocument(row: SavedPlanRow): SavedPlanDocument {
  return {
    ...toMetadata(row),
    plan: row.plan_data
  };
}
