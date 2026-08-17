# Saved Plan Persistence

## Scope and trust model

This is the Feature 6 backend persistence foundation. It stores a validated
`ExchangePlan` snapshot for 30 days and supports save, resume, and
optimistic-version updates from Vercel-compatible Next.js route handlers.

It does **not** implement user accounts or claim to authenticate a person.
Creating a saved plan returns a random 256-bit resume token. Possession of that
token grants read and update access to that one plan. The database stores only
the token's SHA-256 hash. Treat the raw token like a password and do not put it
in URLs, analytics, logs, screenshots, or support messages.

The persisted contract contains the generated plan, not arbitrary free-form
notes or Q&A history. That limit is intentional because the app does not yet
have account-level consent, retention controls, or production DLP.

## Configuration

1. Create a Supabase project and run
   `supabase/migrations/202607300001_create_exchange_plan_snapshots.sql`.
2. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in the local server and
   in the Vercel project's server-side environment variables.
3. Never expose `SUPABASE_SERVICE_ROLE_KEY` through a `NEXT_PUBLIC_` variable.

The table has row-level security enabled and grants no access to Supabase
`anon` or `authenticated` roles. Only the server-side service role uses it.
Expired rows are excluded by the API immediately. Schedule a Supabase cron job
or periodic administrative task to physically delete rows where
`expires_at < now()`.

If either required variable is absent or malformed, the backend returns:

```json
{
  "error": {
    "code": "PERSISTENCE_NOT_CONFIGURED",
    "message": "Saved-plan persistence is not configured for this deployment."
  }
}
```

The status is `503`. There is no in-memory or filesystem fallback on the
backend because those stores are unreliable across Vercel functions.

## HTTP contract

### Save

`POST /api/saved-plans`

```json
{
  "schemaVersion": 1,
  "label": "Oxford Hilary term",
  "plan": {}
}
```

`plan` must satisfy the versioned `ExchangePlan` snapshot contract. A
successful response is `201`:

```json
{
  "savedPlan": {
    "id": "5d830fa8-1bb5-4b9c-b4dd-11e4acb3fe19",
    "schemaVersion": 1,
    "version": 1,
    "label": "Oxford Hilary term",
    "createdAt": "2026-07-30T10:00:00.000Z",
    "updatedAt": "2026-07-30T10:00:00.000Z",
    "expiresAt": "2026-08-29T10:00:00.000Z"
  },
  "resumeToken": "returned-once-and-never-stored-in-plaintext"
}
```

### Resume

`GET /api/saved-plans/:planId`

Send `Authorization: Bearer <resumeToken>`. The response contains
`savedPlan.plan` plus the metadata above. Missing, expired, or wrongly
authorized plans all return the same `404` response to avoid revealing which
plan IDs exist.

### Update

`PUT /api/saved-plans/:planId`

Send the same bearer token:

```json
{
  "schemaVersion": 1,
  "expectedVersion": 1,
  "label": "Updated label",
  "plan": {}
}
```

The update succeeds only if `expectedVersion` is still current. A stale writer
gets `409 VERSION_CONFLICT` with `currentVersion`; the client must reload,
reconcile, and explicitly retry.

All responses set `Cache-Control: no-store`. Request bodies are capped at
256 KiB. The included rate limiter is process-local, so public production
deployment also needs a Vercel Firewall or shared rate limit before anonymous
creation is exposed broadly.

## Clearly labeled local client fallback

A demo UI may store the same versioned snapshot in browser storage and label it
**"Saved on this device only"**. That fallback is client-only: it does not
survive browser storage clearing, does not sync across devices, and must never
be reported as a successful backend save. This foundation intentionally does
not wire or modify existing UI components.
