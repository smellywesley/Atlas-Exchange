# Atlas Exchange Architecture and System Design

## 1. Executive Summary

Atlas Exchange is a destination-aware exchange-planning web application for NUS students. A student selects a partner university, enters practical constraints, and receives one synchronized plan covering modules, visa guidance, accommodation, budget, packing, deadlines, local life, daily logistics, grounded Q&A, and a downloadable PDF.

The system deliberately separates three kinds of information:

1. **Deterministic planning facts** generated from validated application data and explicit rules.
2. **Live external data** fetched from bounded providers such as NUSMods or exposed through current search links.
3. **Optional OpenAI guidance** that may prioritize or explain existing evidence, but cannot invent universities, prices, dates, decisions, or source references.

This boundary is the core architectural decision. The model is an advisory editor over a server-built evidence set, not the source of truth.

## 2. Product Boundary

### The core workflow

```text
Explore globe
  -> select country and partner university
  -> complete student intake
  -> validate profile
  -> resolve the exact university route
  -> generate deterministic plan
  -> enrich requested modules through NUSMods
  -> optionally rank supplied evidence with OpenAI
  -> render dashboard, grounded Q&A, and PDF
```

### Primary user inputs

- Partner university and partnership route
- Monthly budget in SGD
- Stay length and optional travel dates
- Housing preference and travel style
- Dietary needs and planned activities
- Academic year and up to six NUS module codes
- Explicit consent before optional OpenAI guidance is requested

### Primary outputs

- Destination identity and campus context
- Monthly planning envelope and confidence label
- Ranked accommodation paths with trade-offs and source status
- Candidate-only NUS module records requiring faculty approval
- Official visa entry points without eligibility decisions
- Packing lists grouped by essentials, weather, housing, and documents
- Accommodation, module, visa, packing, and travel deadlines
- Groceries, food, transport, community, and weekend discovery links
- Arrival, week-one, and ongoing logistics
- Evidence-grounded Q&A
- Multi-page, source-linked PDF

## 3. Logical Architecture

```mermaid
flowchart TD
    U["Student browser"] --> UI["Next.js client experience"]
    UI --> G["Three.js globe and campus discovery"]
    UI --> I["Validated student intake"]
    I --> PLAN["POST /api/plan"]
    PLAN --> Z["Zod request contract"]
    Z --> D["Destination resolver"]
    D --> E["Deterministic plan engine"]
    E --> N["NUSMods enrichment"]
    E --> S["Source and search providers"]
    N --> X["Canonical ExchangePlan"]
    S --> X
    X --> AI["Optional bounded OpenAI prioritization"]
    AI --> V["Schema and evidence-ID validation"]
    V --> OUT["Plan dashboard"]
    X --> OUT
    X --> Q["Grounded Q&A"]
    X --> P["PDF renderer"]
    OUT --> SAVE["Optional Supabase saved-plan store"]
    PLAN --> T["Coarse privacy-safe telemetry"]
    Q --> T
    P --> T
```

## 4. Frontend Architecture

### Framework and rendering

- **Next.js 15 App Router** provides the application shell and server routes.
- **React 18 and TypeScript** implement the stateful planning workflow.
- The primary application is a single integrated experience rather than separate micro-frontends.

### Major components

| Component | Responsibility |
|---|---|
| `CinematicOpening.tsx` | Scroll-directed world-to-campus introduction using Three.js and Motion. |
| `RegionGlobe.tsx` | Direct Three.js globe with drag, zoom, fullscreen, country markers, university markers, and campus selection. |
| `AtlasShell.tsx` | Coordinates selection state, university search, intake, plan requests, and section navigation. |
| `IntakePanel.tsx` | Captures and validates student planning constraints. |
| `PlanDashboard.tsx` | Renders budget, accommodation, academics, visa, packing, deadlines, local life, logistics, Q&A, save/resume, and PDF actions. |

### Visual and motion stack

- **Three.js** for the interactive Earth and campus-orbit scenes.
- **Motion** for scroll, reveal, and state transitions.
- **GSAP** is available for targeted timeline animation.
- **Remotion** renders the recorded demo-video composition; it is not part of the runtime planner.
- **Local WebP campus imagery** connects university identity to globe markers and HUD cards.

## 5. Canonical Data Contract

`src/lib/schema.ts` defines the shared `ExchangePlan` contract. This prevents each feature from creating an isolated, contradictory representation of the destination.

```text
ExchangePlan
├── profile
├── partnerUniversity
├── budget
├── accommodation
├── academics
├── visa
├── culture
├── packing
├── deadlines
├── localLife
├── dailyLogistics
├── qna
├── sources
└── aiGuidance (optional)
```

The destination country, city, university, and partnership route are resolved once and propagated through the plan. Integrity tests specifically guard against the historical failure where Lyon, Oxford, or Stanford could accidentally inherit London content.

Every externally supported claim can reference a `SourceRef` containing a URL, provider, retrieval time, confidence, and optional snippet. Feature records store source IDs rather than duplicating arbitrary web content.

## 6. Backend and API Surface

The backend is a modular monolith implemented through Next.js route handlers. This is the correct hackathon architecture: one deployable application with explicit modules, without premature services or queues.

| Route | Method | Responsibility |
|---|---|---|
| `/api/status` | GET | Reports runtime provider mode and capability provenance. |
| `/api/plan` | POST | Builds the synchronized plan and optionally adds OpenAI prioritization. |
| `/api/nusmods` | GET | Fetches one live NUSMods module candidate. |
| `/api/qna` | POST | Rebuilds server evidence and answers within that evidence boundary. |
| `/api/search/accommodation` | GET | Returns current London accommodation paths and labeled estimates. |
| `/api/report/pdf` | POST | Regenerates the plan server-side and returns a detailed PDF. |
| `/api/catalogue/universities` | GET | Returns the university catalogue and coordinate provenance. |
| `/api/saved-plans` | POST | Creates an optional saved-plan snapshot. |
| `/api/saved-plans/[planId]` | GET/PUT | Resumes or updates a saved plan with a capability token. |
| `/api/admin/telemetry` | GET | Returns an authenticated aggregate evaluation summary. |

## 7. Plan Generation Pipeline

### Step 1: Request validation

Zod validates ranges, enums, date shapes, module-code formats, uniqueness, and maximum list sizes. The request body is bounded before JSON parsing.

### Step 2: Destination resolution

`buildPlanResponseForInput` resolves the selected country, university name, and partnership type against the catalogue. Unknown or mismatched routes return a destination-resolution error rather than falling back to a default city.

### Step 3: Deterministic plan construction

`plan-engine.ts` constructs the authoritative base plan:

- Partner-university identity
- Budget envelope and confidence
- Accommodation paths and trade-offs
- Packing and deadline records
- Local-life search paths
- Visa and cultural guidance
- Logistics tasks and predefined Q&A
- Source references

London is the deepest seeded path. Other destinations remain synchronized but intentionally leave unsupported market facts unverified.

### Step 4: Live academic enrichment

When module codes are supplied, `plan-enrichment.ts` calls the NUSMods client. Results remain **candidate-only** and always state that faculty approval is required.

### Step 5: Optional OpenAI guidance

OpenAI receives a compact, server-created evidence set. It returns IDs selecting accommodation, packing, logistics, and source priorities through a strict Zod schema. Unknown IDs cause rejection and deterministic fallback.

The model is allowed to:

- Prioritize supplied options
- Summarize trade-offs
- Explain why selected evidence matters
- Answer a question from supplied evidence

The model is not allowed to create:

- New universities or destinations
- Market prices or commute times
- Visa eligibility decisions
- Approved module mappings
- Deadlines not present in the evidence
- Source IDs not supplied by the server

### Step 6: Presentation and export

The browser renders the same `ExchangePlan` used by the PDF renderer and Q&A evidence builder. The PDF endpoint regenerates the plan server-side rather than trusting a client-submitted report.

## 8. External Providers

### NUSMods

- Live API origin: `https://api.nusmods.com`
- Five-second default timeout
- One retry for transient failures
- Fresh cache and stale-if-error window
- Bounded cache size, concurrency, and outbound requests
- Explicit unavailable state instead of invented module data

### OpenAI

- Server-side key only
- Responses API with structured parsing
- Explicit user opt-in
- Bounded timeout, source snippets, output tokens, and concurrency
- Fifteen-minute process-local cache and request coalescing
- Deterministic fallback for disabled, busy, invalid, timed-out, or failed calls

### Accommodation and maps

- Official university housing URLs and live marketplace search links are real navigation paths.
- London prices and commute times are seeded planning estimates and are labeled for verification.
- Global accommodation paths are discovery links until country-specific listing connectors are implemented.
- Google Maps embeds and search URLs support campus, groceries, food, study, transit, and local-life discovery.

### Supabase, optional

Saved plans can use Supabase when server credentials and schema are configured. A random resume token is returned once; only its SHA-256 hash is stored. Version checks prevent silent overwrite conflicts. If persistence is not configured, the API fails explicitly with `503` rather than pretending a plan was saved.

### Vercel telemetry store, optional

Coarse telemetry can use a Vercel-compatible REST store. Events are allowlisted and aggregated by day, feature, outcome, execution mode, duration bucket, and integrity result. Raw prompts, user IDs, and exact event timestamps are rejected.

## 9. Security and Trust Design

### Request controls

- Bounded JSON bodies
- Zod validation at public boundaries
- Process-local global and trusted-client rate limits
- Dedicated PDF concurrency gate
- `no-store` responses for student-specific plans
- Exact-origin and trusted-proxy helpers
- Vercel Firewall boundary for `/api/*`

### Browser controls

- Content Security Policy
- HSTS in production
- Frame denial and MIME sniffing prevention
- Restricted camera, microphone, and geolocation permissions
- Server-only secrets

### AI controls

- Explicit consent before sending a planning request to OpenAI
- Q&A strips dietary and activity free text before rebuilding server evidence
- Obvious identifiers are rejected from free-text Q&A
- Structured outputs and allowlisted evidence IDs
- Deterministic facts remain authoritative
- Every AI path has a labeled fallback

### Persistence controls

- No custom password system
- Capability-token access for saved plans
- Only token hashes are persisted
- Expiring records and optimistic version checks
- Service-role credentials remain server-side

## 10. Reliability and Failure Behaviour

| Failure | Designed behaviour |
|---|---|
| OpenAI unavailable or invalid | Return the unchanged deterministic plan. |
| NUSMods timeout | Return unavailable or a valid stale cache record; never invent a module. |
| Unknown university route | Return `422`; never default to London. |
| Rate limit exceeded | Return `429` with `Retry-After`. |
| PDF worker busy | Return `503` with a short retry interval. |
| Persistence unconfigured | Return explicit `503`; do not claim the plan was saved. |
| Missing campus image | Use a controlled visual fallback rather than a broken image. |
| Unsupported question | Return a deterministic answer explaining the evidence limitation. |

## 11. Testing and Evaluation

The repository includes unit, contract, security, integration, and integrity tests covering:

- Destination synchronization across countries and universities
- Duplicate university names with distinct partnership routes
- Visa and cultural source attachment
- NUSMods validation, caching, timeout, and stale behaviour
- OpenAI schema validation, evidence-ID allowlisting, caching, and fallback
- Request-size limits, rate limits, and concurrency gates
- Source-reference resolution
- Generated PDF integrity
- Saved-plan token hashing, expiry, and version conflicts
- Privacy-safe telemetry and authenticated admin access
- A deterministic golden suite spanning destination, source, and PDF integrity

The build gate is:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## 12. Deployment Architecture

```text
GitHub main branch
  -> Vercel Next.js project
     -> static assets and campus imagery
     -> Node.js serverless route handlers
     -> server-side environment variables
     -> Vercel Firewall
     -> optional Supabase and Vercel REST stores
     -> OpenAI and NUSMods outbound calls
```

The deployment uses a single Next.js application on Vercel. OpenAI keys are injected as sensitive production environment variables and never shipped to the browser. The application can still operate in deterministic mode when OpenAI is absent.

## 13. Current Technical Limitations

1. **Accommodation is not yet a global live-listing engine.** Search links are live, but most prices and commute times are seeded estimates or unknown.
2. **London has the deepest source coverage.** Other destinations are correctly synchronized but less decision-complete.
3. **Process-local guards are hackathon safeguards.** OpenAI cache, application limits, and concurrency gates need a shared store for multi-instance production scale.
4. **Saved plans require external configuration.** The contract and Supabase adapter exist, but production persistence depends on deployment secrets and migration state.
5. **There is no end-user account system.** Capability tokens are suitable for the current resume flow, not a mature multi-device identity product.
6. **Visa and module outcomes remain human-gated.** Atlas links and organizes evidence; immigration authorities and NUS faculties make the decisions.

## 14. Why This Architecture Fits the Hackathon

The architecture proves an end-to-end product without pretending to be a production travel marketplace. It is a modular monolith that judges can run, inspect, and understand. The most defensible technical choice is the trust boundary: deterministic planning owns facts, live providers add bounded data, and OpenAI adds synthesis only after evidence is assembled and validated.

That is the product's strongest technical claim: Atlas does not merely generate attractive travel prose. It keeps a student's selected university synchronized across practical decisions and produces a useful plan even when the AI or an external provider fails.
