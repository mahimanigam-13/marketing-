// Trends module. The engine should default to a live web_search at analysis
// time for current jewelry/creative/Meta trends and industry reports
// relevant to the selected geo and product category, cite sources, and tag
// confidence. This file is only the fallback used when search is
// unavailable or fails — it is deliberately thin and general, not a
// substitute for live grounding.
//
// HARD RULE: never fabricate a stat, report, or "winning ad" that wasn't
// actually retrieved. If web_search is off or returns nothing useful, say
// so explicitly and name the exact search query or data cut that would
// confirm the claim instead of inventing one.

export const TREND_SEARCH_GUIDANCE = `
When analyzing a creative, run web_search for:
1. Current fine-jewelry / colored-gemstone consumer trends relevant to the
   selected geo (e.g. "colored gemstone jewelry trend [geo] [current year]").
2. Current Meta creative best-practices or format shifts relevant to the
   funnel stage (e.g. "Meta ads creative trends [current year] DTC jewelry").
3. Any relevant seasonal/cultural moment tied to the geo's calendar for the
   likely flight window.
4. Competitor-specific recent creative activity if the analysis calls out a
   specific competitor by name.

Cite every trend claim with its source (publication/name + rough date) and
tag it Fact/Inference/Hypothesis/Opinion with a confidence percentage. If a
search returns nothing usable, state that plainly and name the exact query
that would need to be run (by a human, later) to confirm the claim, rather
than filling the gap with an invented statistic.
`.trim();

export const CURATED_FALLBACK_TRENDS = [
  {
    trend: 'Colored gemstones (sapphire, emerald, ruby) as engagement-ring alternatives to diamond continue to gain visibility in bridal.',
    tag: 'Hypothesis' as const,
    confidence: 55,
    note: 'Directionally consistent with multi-year category chatter; confirm current strength via live search before citing as current fact.',
  },
  {
    trend: 'Self-purchase fine jewelry (buying for oneself, not as a gift) has been a growing share of category demand.',
    tag: 'Hypothesis' as const,
    confidence: 55,
    note: 'Widely referenced direction in DTC jewelry commentary; confirm current magnitude via live search rather than asserting a number.',
  },
  {
    trend: 'Short-form vertical video and carousel formats continue to outperform static single-image on Meta for considered-purchase categories.',
    tag: 'Hypothesis' as const,
    confidence: 50,
    note: 'General paid-social direction, not jewelry-specific confirmation; verify recency via live search.',
  },
] as const;
