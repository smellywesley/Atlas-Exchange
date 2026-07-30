# OpenAI Integration Record

## Goal

Add useful OpenAI synthesis without allowing a model to become the source of truth for exchange planning.

## Implemented Behavior

- The deterministic plan engine always builds the authoritative `ExchangePlan` first.
- With a valid server-side key, `gpt-5.6-terra` selects and ranks server-issued accommodation, packing, logistics, source, and Q&A evidence IDs. Atlas renders the final wording from deterministic records.
- Without a key, or on timeout, capacity, validation, or provider failure, the deterministic plan and deterministic Q&A remain available.
- `/api/status` reports per-capability provenance so the UI does not imply that model-generated advice created the underlying facts.
- Destination browsing and ordinary deterministic regeneration do not call OpenAI. Plan synthesis requires an explicit per-submit acknowledgement.

## Integration Flow

```text
validated profile + explicit AI guidance acknowledgement
  -> deterministic university, visa, module, accommodation, budget, packing,
     deadline, local-life, and SourceRef records
  -> bounded evidence projection
  -> OpenAI Responses API with strict ID-selection output
  -> source, accommodation, packing, and logistics ID validation
  -> deterministic rendering from the selected records
  -> advisory aiGuidance attached to the deterministic plan
  -> UI labels provenance and preserves linked sources
```

Q&A receives only `{ question, profile }`. The server reconstructs the plan and evidence; the browser cannot submit its own facts or source IDs.

## Prompt Rules

- The model may select and rank only server-issued evidence IDs.
- The model does not return user-visible factual prose; Atlas renders the final text from deterministic records.
- The model may not invent source URLs.
- The model may not invent accommodation prices.
- The model may not change universities, cities, dates, ratings, commute times, availability, visa decisions, or module approvals.
- The model must label uncertainty.
- The model must return strict structured output matching the Zod schema.
- Every returned source ID must already exist in deterministic evidence.

## Cost Controls

- One plan synthesis call per uncached plan request.
- No model call while typing.
- Maximum six source snippets in prompt.
- Maximum 1,800 output tokens.
- Fifteen-minute process-local cache. Browser cancellation is forwarded to the provider so abandoned destination requests stop consuming capacity.
- Maximum two concurrent provider calls and 30 provider calls per minute per process.
- One retry and a bounded 20-second default timeout.
- Q&A and API routes have additional request limits and PII rejection.
- Plan synthesis and free-text Q&A have separate explicit external-processing acknowledgements. The UI states which planning fields may be sent and warns students not to submit names, contact details, addresses, medical information, or identity numbers.
- Visa and module Q&A remains deterministic even when the provider is enabled; OpenAI is not allowed to turn planning evidence into legal or approval decisions.

## Environment Variables

```bash
OPENAI_API_KEY=your_new_key_here
OPENAI_MODEL=gpt-5.6-terra
OPENAI_PROVIDER_ENABLED=true
MAX_SOURCE_SNIPPETS=6
MAX_OUTPUT_TOKENS=1800
OPENAI_TIMEOUT_MS=20000
```

## Verified Locally

- API authentication succeeds and `gpt-5.6-terra` is available.
- A live UCL plan returns grounded guidance whose source IDs all match the deterministic plan.
- A live Q&A request returns an OpenAI answer with linked source IDs; an identical second request is a cache hit.
- Changing the selected destination from London to Tokyo updates intake, plan, Q&A, and source context together.
- Unit tests cover cache behavior, forged source-ID rejection, Q&A evidence validation, and server-rebuilt evidence.

## Remaining Production Gate

Process-local caches and quotas do not coordinate across Vercel instances. Before public scale, move rate limits, provider budget, and cache keys into a shared edge/Redis-compatible store. Production also needs its own `OPENAI_API_KEY` configured in Vercel; the local `.env.local` file is intentionally not deployed.
