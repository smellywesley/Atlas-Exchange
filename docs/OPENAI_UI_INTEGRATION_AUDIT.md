# OpenAI and UI Integration Audit

Date: 2026-07-30

## Verdict

The local hackathon build is ready for a controlled demo. OpenAI improves explanation and prioritization, while the deterministic plan remains the authority for universities, cities, prices, dates, visa guidance, module candidates, URLs, and source records.

It is not ready for unrestricted public scale. The largest remaining risk is that provider budgets and caches are process-local, so multiple Vercel instances do not share one spending boundary.

## Verified Flow

```text
student selects university and enters constraints
  -> server validates the profile
  -> deterministic planner resolves the destination and features 1-6
  -> live NUSMods enrichment runs when module codes are supplied
  -> student explicitly opts into OpenAI guidance on regeneration
  -> bounded evidence is sent to OpenAI Responses API
  -> strict ID-selection output is validated against every server-issued option
  -> Atlas renders advisory guidance from the selected deterministic records
  -> UI shows provenance, caveats, and source links
```

Q&A uses a separate bounded flow:

```text
student acknowledges external processing
  -> browser sends question plus selected profile
  -> server rebuilds and enriches the plan evidence
  -> deterministic Q&A establishes the supported topic and evidence subset
  -> OpenAI may select only from that supported evidence subset
  -> Atlas renders the answer from the selected deterministic evidence text
  -> deterministic answer remains available on every failure
```

## UI Findings Resolved

| Finding | Resolution |
|---|---|
| London content leaked into other destinations | Selection and committed plan are sequence-guarded; hero, sources, intake, and planner now move together |
| Old plan remained interactive while a destination loaded | Planner exposes a busy state; Q&A, intake, export, and stale panel controls are paused |
| Anchor navigation left excessive blank space | Removed the additive `scroll-margin`; planner now lands 104 px below the viewport top instead of 248 px |
| Initial badge implied AI had already run | Initial state is `AI ready`; successful guidance becomes `Hybrid AI`; fallback is deterministic |
| Model caveats were hidden | Every AI caveat is visible beside the briefing |
| Citation count had no inspection path | Briefing and Q&A citations are rendered as source links |
| Browser trusted partial Q&A JSON | Shared Zod response schema validates the complete payload before React state changes |
| Q&A could continue across destination changes | Active Q&A requests abort immediately and controller identity guards all state updates |
| Free text could be sent without disclosure | Q&A requires explicit acknowledgement and warns against submitting sensitive information |
| Destination browsing triggered AI implicitly | Country and university navigation is deterministic; only an explicitly consented regeneration can call OpenAI |
| Model could overstate visa or module outcomes | Visa and module Q&A is pinned to deterministic evidence and official-source checks |
| Valid citations did not prove free-form model prose | User-visible guidance and answers are now rendered from model-selected deterministic records; the model cannot inject factual prose |

## Security Controls Verified

- `OPENAI_API_KEY` is read only in a `server-only` module and `.env.local` is ignored by Git.
- No key-shaped value is tracked in the repository.
- Provider calls use `store: false`, bounded outputs, one retry, a bounded timeout, concurrency control, and a calls-per-minute budget.
- Superseded browser requests forward their abort signal to OpenAI.
- Anonymous IP-derived safety identifiers were removed; a future authenticated user ID should use a secret-keyed transformation.
- Q&A evidence is rebuilt server-side; the browser cannot submit citations or planning facts.
- Production dependency audit reports zero vulnerabilities after upgrading Next.js and applying reviewed transitive overrides.

## Verification Evidence

- OpenAI authentication: successful.
- Live model: `gpt-5.6-terra` available.
- Live plan response: OpenAI guidance present with valid source IDs and visible caveats.
- Live Q&A response: OpenAI provider, medium server-controlled confidence, linked source, cache behavior verified.
- Destination transition: London remains atomic while loading; Tokyo commits across hero and planner together.
- Responsive check: 390 px viewport has no document-level horizontal overflow; navigation text fits its controls.
- Unit and integrity tests: 56 passed.
- TypeScript: passed.
- ESLint: passed.
- Production Next.js build: passed.
- Production dependency audit: zero findings.

## Remaining Risks

1. **Shared quotas:** process-local provider budgets can multiply across serverless instances. Add an edge/Redis-backed global budget before wider public traffic.
2. **Data freshness:** most global accommodation and local-life entries remain discovery links, not licensed live listing/place records.
3. **Selection quality:** OpenAI can rank the wrong valid evidence even though it cannot alter its wording. Maintain an evaluation set for relevance and ordering.
4. **Privacy:** separate plan and Q&A acknowledgements plus obvious-identifier rejection reduce risk but do not make arbitrary free text non-sensitive. Avoid storing questions and add stronger DLP before accounts or persistent history.
5. **Production secret:** `.env.local` affects only the local app. Vercel remains deterministic until a separate secret is configured in the Vercel project.

## Readiness Scores

| Dimension | Score | Reason |
|---|---:|---|
| UI clarity | 8/10 | Destination, loading, provenance, caveat, and privacy states are visible and synchronized |
| AI necessity | 7/10 | The model adds useful synthesis; deterministic facts remain sufficient when it is unavailable |
| Technical feasibility | 8/10 | Live plan and Q&A calls work with strict output contracts and fallback |
| Security | 7/10 | Secret handling and input boundaries are solid for a demo; shared quotas and stronger DLP remain |
| Data integrity | 6/10 | Source ownership is clear, but global market/place data is still mostly discovery-based |
| Deployment readiness | 6/10 | Build is green; production OpenAI secret and shared provider budget are not configured |

**Confidence: 7/10.** The demo path is verified and the AI boundary is defensible. The score does not go higher because many global logistics claims still depend on discovery links rather than fresh licensed records.

**Risk: 5/10.** Failures degrade to deterministic output, so demo damage is contained. The largest financial risk is multi-instance provider spending without a shared quota.
