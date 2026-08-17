import {
  createSavedPlanRequestSchema,
  resumeTokenSchema,
  savedPlanIdSchema,
  updateSavedPlanRequestSchema
} from "./saved-plan-contract";
import {
  PersistenceNotConfiguredError,
  SavedPlanNotFoundError,
  SavedPlanStoreError,
  SavedPlanVersionConflictError,
  createSupabaseSavedPlanStore,
  type SavedPlanStore
} from "./supabase-saved-plan-store";
import {
  NO_STORE_HEADERS,
  readBoundedJson,
  takeGlobalRateLimit,
  takeTrustedClientRateLimit
} from "./request-guard";

const MAX_SNAPSHOT_BYTES = 256 * 1_024;
const JSON_HEADERS = {
  ...NO_STORE_HEADERS,
  "Content-Type": "application/json; charset=utf-8"
};

type RouteContext = {
  params: { planId: string } | Promise<{ planId: string }>;
};

type HandlerOptions = {
  store?: SavedPlanStore;
};

export function createSavedPlanHandlers(options: HandlerOptions = {}) {
  const store = options.store ?? createSupabaseSavedPlanStore();

  return {
    async POST(request: Request) {
      const limited = applyRateLimits(request, "saved-plans-create", 20, 5);
      if (limited) return limited;

      const body = await readBoundedJson(request, MAX_SNAPSHOT_BYTES);
      if (!body.ok) return errorResponse(body.status, "INVALID_REQUEST", body.error);

      const parsed = createSavedPlanRequestSchema.safeParse(body.value);
      if (!parsed.success) {
        return validationErrorResponse(parsed.error.flatten());
      }

      try {
        const created = await store.create({
          label: parsed.data.label,
          plan: parsed.data.plan
        });
        return jsonResponse(
          201,
          created,
          { Location: `/api/saved-plans/${created.savedPlan.id}` }
        );
      } catch (error) {
        return storeErrorResponse(error);
      }
    },

    async GET(request: Request, context: RouteContext) {
      const limited = applyRateLimits(request, "saved-plans-read", 120, 30);
      if (limited) return limited;

      const access = await readAccess(request, context);
      if (access instanceof Response) return access;

      try {
        const savedPlan = await store.get(access);
        return jsonResponse(200, { savedPlan });
      } catch (error) {
        return storeErrorResponse(error);
      }
    },

    async PUT(request: Request, context: RouteContext) {
      const limited = applyRateLimits(request, "saved-plans-update", 60, 15);
      if (limited) return limited;

      const access = await readAccess(request, context);
      if (access instanceof Response) return access;

      const body = await readBoundedJson(request, MAX_SNAPSHOT_BYTES);
      if (!body.ok) return errorResponse(body.status, "INVALID_REQUEST", body.error);

      const parsed = updateSavedPlanRequestSchema.safeParse(body.value);
      if (!parsed.success) {
        return validationErrorResponse(parsed.error.flatten());
      }

      try {
        const savedPlan = await store.update({
          ...access,
          expectedVersion: parsed.data.expectedVersion,
          label: parsed.data.label,
          plan: parsed.data.plan
        });
        return jsonResponse(200, { savedPlan });
      } catch (error) {
        return storeErrorResponse(error);
      }
    }
  };
}

const defaultHandlers = createSavedPlanHandlers();
export const POST = defaultHandlers.POST;
export const GET = defaultHandlers.GET;
export const PUT = defaultHandlers.PUT;

async function readAccess(request: Request, context: RouteContext) {
  const { planId } = await context.params;
  const parsedId = savedPlanIdSchema.safeParse(planId);
  if (!parsedId.success) {
    return errorResponse(400, "INVALID_PLAN_ID", "The saved plan ID is invalid.");
  }

  const authorization = request.headers.get("authorization");
  const match = authorization?.match(/^Bearer ([A-Za-z0-9_-]+)$/);
  const parsedToken = resumeTokenSchema.safeParse(match?.[1]);
  if (!parsedToken.success) {
    return errorResponse(
      401,
      "RESUME_TOKEN_REQUIRED",
      "A valid saved-plan resume token is required.",
      { "WWW-Authenticate": "Bearer" }
    );
  }

  return { id: parsedId.data, resumeToken: parsedToken.data };
}

function applyRateLimits(
  request: Request,
  namespace: string,
  globalMax: number,
  clientMax: number
) {
  const global = takeGlobalRateLimit(`route:${namespace}`, globalMax, 60_000);
  const client = takeTrustedClientRateLimit(
    request,
    namespace,
    clientMax,
    60_000
  );
  if (global.allowed && client.allowed) return null;

  const retryAfter = Math.max(
    global.retryAfterSeconds,
    client.retryAfterSeconds
  );
  return errorResponse(
    429,
    "RATE_LIMITED",
    "Too many saved-plan requests. Try again after the cooldown.",
    { "Retry-After": String(retryAfter) }
  );
}

function validationErrorResponse(issues: unknown) {
  return jsonResponse(400, {
    error: {
      code: "INVALID_SAVED_PLAN",
      message: "The saved-plan payload is invalid.",
      issues
    }
  });
}

function storeErrorResponse(error: unknown) {
  if (error instanceof PersistenceNotConfiguredError) {
    return errorResponse(
      503,
      "PERSISTENCE_NOT_CONFIGURED",
      "Saved-plan persistence is not configured for this deployment."
    );
  }
  if (error instanceof SavedPlanNotFoundError) {
    return errorResponse(
      404,
      "SAVED_PLAN_NOT_FOUND",
      "The saved plan was not found or the resume token is invalid."
    );
  }
  if (error instanceof SavedPlanVersionConflictError) {
    return jsonResponse(409, {
      error: {
        code: "VERSION_CONFLICT",
        message: "The saved plan changed after it was loaded.",
        currentVersion: error.currentVersion
      }
    });
  }
  if (error instanceof SavedPlanStoreError) {
    return errorResponse(
      502,
      "PERSISTENCE_UNAVAILABLE",
      "Saved-plan persistence is temporarily unavailable."
    );
  }

  console.error(
    "Saved-plan persistence failed",
    error instanceof Error ? error.name : "UnknownError"
  );
  return errorResponse(
    500,
    "PERSISTENCE_ERROR",
    "The saved-plan request could not be completed."
  );
}

function errorResponse(
  status: number,
  code: string,
  message: string,
  headers?: HeadersInit
) {
  return jsonResponse(status, { error: { code, message } }, headers);
}

function jsonResponse(status: number, value: unknown, headers?: HeadersInit) {
  return new Response(JSON.stringify(value), {
    status,
    headers: { ...JSON_HEADERS, ...headers }
  });
}
