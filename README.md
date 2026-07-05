# VERDICT

A Meta ad-creative analysis tool for Angara. Upload a creative (image, carousel,
and/or copy), pick a geo, and VERDICT runs a brutal, evidence-disciplined
creative teardown: scores, brand-rule violations, buyer-mindset read,
competitor white space, a rewrite, and net-new concepts to beat it — grounded
in live web search, never invented stats.

The analysis engine (the system prompt + knowledge base) is the product. The
UI is deliberately plain.

## Stack

- Next.js (App Router) + TypeScript + Tailwind
- Anthropic API (`claude-opus-4-8`) with vision + the server-side `web_search` tool
- No database — sessions are in-memory on the client; results export to Markdown/PDF

## Running it

```bash
npm install
cp .env.local.example .env.local   # then paste your key into ANTHROPIC_API_KEY
npm run dev
```

Open http://localhost:3000. Upload an image (or up to 5 carousel frames)
and/or paste copy, pick a geo, optionally set funnel stage / product category,
and hit Analyze.

`ANTHROPIC_API_KEY` is read from `.env.local` at runtime — it is never
hardcoded and `.env.local` is gitignored.

## Where the brain lives

Everything that makes this tool Angara-specific — not a generic ad grader —
lives in `/lib/knowledge/*.ts`. Edit these without touching any app code:

| File | What it holds |
|---|---|
| `brand.ts` | Product lines, stones, metals, the one-USP-per-asset rule |
| `voice.ts` | Banned phrases (exclamation marks, "Shop Now", urgency, superlatives, AI-tells) and approved CTAs |
| `offers.ts` | Offer eligibility rules (free engraving → rings only, lifetime warranty → retention only, Afterpay → Australia only, Canada tax-display rule) |
| `priors.ts` | House performance priors (emerald > diamond, DPA leads ROAS, etc.) and the metrics that matter |
| `scoring.ts` | The 10 scoring dimensions, calibration rules, and verdict logic |
| `competitors.ts` | Curated competitor set with creative patterns and colored-gemstone white space per brand |
| `geo.ts` | One profile per market (USA/UK/Australia/Canada) — psychology, seasonality, hard rules (e.g. July 4th dark day, Canada "taxes TBD") |
| `buyerMindset.ts` | The human truth, emotional jobs, trust barriers, and objections per geo |
| `trends.ts` | Guidance for live `web_search` grounding + a curated fallback (used only if search is unavailable) |
| `types.ts` | Shared types (`Geo`, `FunnelStage`, scoring dimensions, evidence tags) |

To add a market: add it to `Geo` in `types.ts`, then add a `GeoProfile` entry
in `geo.ts` and a `BuyerMindsetProfile` entry in `buyerMindset.ts`. The geo
selector in the UI is data-driven off `GEO_LIST` and picks it up automatically.

`lib/promptAssembler.ts` composes all of the above plus the per-request
context (geo/funnel/product, whether an image was provided) into the system
prompt sent to Claude. `lib/schema.ts` defines the JSON contract the model
must fill via a forced `submit_analysis` tool call.

## How analysis works

`app/api/analyze/route.ts`:

1. Validates the request (`lib/analyzeRequest.ts`).
2. Assembles the system prompt from the knowledge base.
3. Calls Claude with two tools: the hosted `web_search` server tool (so the
   model can ground trend/competitor claims in what's actually current) and a
   custom `submit_analysis` tool carrying the full output schema. `tool_choice`
   is left on `auto` so the model can search first and call `submit_analysis`
   exactly once when it's done — forcing the tool from turn one would block
   the search round-trips.
4. Streams progress (search activity, brief commentary) to the client over
   SSE, then streams the final structured `AnalysisResult` once
   `submit_analysis` is called.

The knowledge base explicitly instructs the model to tag every non-obvious
claim `Fact` / `Inference` / `Hypothesis` / `Opinion` with a confidence
percentage, and to say so plainly rather than invent a stat or report it
doesn't have.

## Verifying brand-rule detection

Feed the analyzer copy like:

> Headline: "Amazing Rings!" · Primary text: "Shop Now for a limited time —
> our stunning rings come with a lifetime warranty!" · CTA: "Shop Now" ·
> Funnel stage: Cold

The **Brand-rule violations** section should flag, at minimum: the
exclamation marks, the "Shop Now" CTA, the urgency language, the banned
superlative ("stunning"), and lifetime warranty shown on a Cold audience —
each with the offending text quoted.

## Export

Results export client-side to Markdown, and via `app/api/export/pdf/route.ts`
(built on `pdf-lib`, no headless browser required) to PDF.

## What's not tested here

This was built and verified for request validation, prompt assembly, the
streaming plumbing, and PDF/Markdown export — all confirmed working. The
actual model-driven analysis quality (does the violation detection really
fire, are the rewrites good, does web_search ground claims well) needs a real
`ANTHROPIC_API_KEY` and a pass on live creatives per geo — that hasn't been
exercised in this environment.

## Decision toggles already wired

- **Competitor intelligence**: curated `competitors.ts` (default). Live Meta
  Ad Library lookups are not implemented.
- **Form factor**: web app (default). No CLI variant.
- **Video**: static/carousel + copy only. No frame extraction from video.
