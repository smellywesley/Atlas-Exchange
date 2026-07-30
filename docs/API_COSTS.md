# API Cost Approach

Reviewed on July 30, 2026 against the official OpenAI model and pricing documentation.

## Practical Recommendation

The app works in three observable modes:

1. `mock` - no available provider; deterministic output only.
2. `hybrid` - deterministic facts with OpenAI-selected priorities and Q&A evidence.
3. `openai` - reserved for a future flow where a capability is genuinely provider-owned.

The current local build reports `hybrid` when a valid server-side key is configured. It falls back to deterministic behavior on any provider failure.

## Why This Is Safe

OpenAI API pricing is usage-based, not a fixed monthly subscription for a key. The key itself is not the expensive part. Cost comes from tokens, tools, images, video, and search calls.

For this app, the normal request shape is small:

- Intake profile: around 500-1,500 input tokens.
- Source snippets: around 1,000-4,000 input tokens if controlled.
- Plan output: around 800-2,000 output tokens.

If we use a smaller text model for normal plan generation, a judge demo should cost cents or less in typical use. The risky cost is not one plan. The risky cost is unbounded repeated calls, live web search calls on every interaction, or video/image generation.

## Implemented Controls

- No LLM calls while typing.
- Cache generated guidance and Q&A by a hashed evidence/input projection for 15 minutes.
- Forward browser cancellation to OpenAI so abandoned destination requests do not continue consuming capacity.
- Add `MAX_SOURCE_SNIPPETS`.
- Add `MAX_OUTPUT_TOKENS`.
- Bound provider concurrency, calls per minute, timeout, and retries.
- Validate strict structured output and reject unknown source IDs.
- Disable OpenAI calls unless `OPENAI_API_KEY` is present.
- Never expose the API key to the browser.

The remaining cost-control gap is multi-instance coordination: process-local budgets do not form a global quota on Vercel. Use a shared limiter before broad public traffic.

## Source Snapshot

The official OpenAI pricing page states prices are per 1M tokens and lists current flagship model prices. It also lists web search tool pricing separately at per-call rates, so search should be used intentionally and cached during demos.
