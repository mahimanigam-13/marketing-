import type { GeoProfile, Geo } from './types';

// One profile per market. Fields are seeded with known Angara facts and
// hard rules. Fields marked "(live)" are intentionally thin — the engine
// should enrich them at runtime via web_search and tag anything it adds as
// Fact/Inference/Hypothesis with a source and confidence. Never hardcode
// invented numbers into this file.

export const GEO_LIST: Geo[] = ['USA', 'UK', 'Australia', 'Canada'];

export const GEO_PROFILES: Record<Geo, GeoProfile> = {
  USA: {
    geo: 'USA',
    consumerPsychology:
      'Scale and aspiration drive the US buyer. Self-purchase is normalized and growing, not just gifting. Buyers respond to clear value articulation over ambiguous prestige signaling.',
    luxuryPerception:
      'Luxury is earned/self-made, not inherited — "I chose this for myself" resonates more than old-money signaling. Value clarity (what am I actually getting) matters even at premium price points.',
    giftingVsSelfPurchase:
      'Both are large; self-purchase (engagement rings aside) has been rising steadily. Do not assume gifting-only intent for non-bridal categories. (live: confirm current self-purchase share via search)',
    incomeAndPriceSensitivity:
      'Wide income spread across the addressable market; price transparency and financing visibility reduce friction more than discounting does.',
    stoneAndMetalPreference: '(live) Confirm current best-selling stones/metals for the US market via search; do not assume without checking.',
    seasonalityAndEvents: [
      "Valentine's Day",
      'Mother\'s Day',
      'Engagement season (Nov-Feb, peaking around the holidays and New Year)',
      'Black Friday / Cyber Monday',
      'Christmas',
    ],
    darkDays: ['July 4th — Independence Day is a dark day for Angara US ads. Do not run ads.'],
    platformBehavior:
      'Meta remains a primary paid-social channel for US fine jewelry; expect heavier competitive noise around engagement season and Q4. (live: confirm current platform mix/trends)',
    languageAndSlang: 'Standard US English; avoid Britishisms and overly formal phrasing — direct, warm, confident register.',
    decisionFactors: {
      certificationTrustWeight: 'High for engagement/bridal (GIA-style certification matters); moderate for fashion jewelry.',
      ethicalSourcingWeight: 'Growing but secondary to design and value for most buyers — a supporting proof point, not the lead, unless targeting an explicitly values-driven segment.',
      priceTransparencyExpectation: 'High — buyers expect to see price and financing options without friction.',
      bnplSensitivity: 'Moderate; BNPL is common in US e-commerce broadly, treat as a conversion aid, not a headline offer.',
      deliveryExpectations: 'Fast shipping is expected; express shipping is a meaningful, usable USP here.',
    },
    hardRules: [
      'July 4th is a dark day — never run US ads on or immediately around it.',
      'Self-purchase framing is valid and should not default to gifting-only copy.',
    ],
  },
  UK: {
    geo: 'UK',
    consumerPsychology:
      'Understatement over display. Restraint reads as confidence; overt luxury signaling can read as try-hard. Heritage and craftsmanship narratives land better than scale/aspiration framing.',
    luxuryPerception:
      'Luxury is quiet — implied quality, provenance, and craftsmanship outperform loud claims. "Exceptional" needs to be shown, not asserted.',
    giftingVsSelfPurchase:
      'Occasion-led gifting is the stronger default frame relative to the US; self-purchase exists but is more understated in tone even when it is the actual intent.',
    incomeAndPriceSensitivity: '(live) Confirm current UK discretionary spend sentiment for fine jewelry via search before asserting a trend.',
    stoneAndMetalPreference: '(live) Confirm current UK stone/metal preference via search.',
    seasonalityAndEvents: [
      'Mothering Sunday (UK Mother\'s Day — different date than the US)',
      "Valentine's Day",
      'Christmas',
      'Boxing Day',
    ],
    darkDays: [],
    platformBehavior: '(live) Confirm current Meta usage patterns and creative trends specific to UK fine-jewelry advertisers via search.',
    languageAndSlang: 'British English spelling and idiom (colour, jewellery, "lovely," "proper"); avoid American phrasing and spelling.',
    decisionFactors: {
      certificationTrustWeight: 'High for bridal; understated presentation of certification (not shouted) performs better.',
      ethicalSourcingWeight: 'Meaningful for the UK segment that already over-indexes on sustainability messaging generally — verify current strength via search rather than assuming US-equivalent weight.',
      priceTransparencyExpectation: 'High, but presented with restraint rather than as a bold headline number.',
      bnplSensitivity: 'Present in UK e-commerce broadly; treat as supporting, not primary, offer.',
      deliveryExpectations: 'Reliable, clearly communicated delivery windows matter more than speed-as-hero-claim.',
    },
    hardRules: [
      'Occasion calendar is Mothering Sunday, not the US Mother\'s Day date — do not conflate the two.',
      'Register must stay understated — loud American-style superlative claims underperform here structurally, not just per brand voice rules.',
    ],
  },
  Australia: {
    geo: 'Australia',
    consumerPsychology:
      'Direct, no-nonsense communication style. Buyers respond to plain, confident statements over ornate or overly formal copy. Low tolerance for fluff.',
    luxuryPerception:
      'Luxury is functional and personal rather than status-display-driven; "worth it because it\'s excellent," not "worth it because others will notice."',
    giftingVsSelfPurchase: '(live) Confirm current AU gifting vs. self-purchase split via search rather than assuming parity with US/UK.',
    incomeAndPriceSensitivity: 'BNPL (Afterpay) adoption is a meaningful part of how price sensitivity gets resolved at checkout, not a discount signal.',
    stoneAndMetalPreference: '(live) Confirm current AU stone/metal preference via search.',
    seasonalityAndEvents: [
      'EOFY (End of Financial Year, June) — a genuine local shopping event, not a US-style promo import',
      "Valentine's Day",
      "Mother's Day (AU date)",
      'Christmas (Southern Hemisphere summer)',
    ],
    darkDays: [],
    platformBehavior: '(live) Confirm current Meta creative/platform trends for AU fine jewelry via search.',
    languageAndSlang: 'Australian English; direct, understated humor is acceptable in lower-funnel creative but keep bridal/gifting register respectful.',
    decisionFactors: {
      certificationTrustWeight: 'High for bridal; moderate elsewhere.',
      ethicalSourcingWeight: '(live) Confirm current AU sentiment via search before asserting weight.',
      priceTransparencyExpectation: 'High — direct communication style extends to pricing; be plain about cost and financing.',
      bnplSensitivity: 'High — Afterpay is a live, expected payment option and can be surfaced as a genuine offer here (nowhere else).',
      deliveryExpectations: '(live) Confirm current AU delivery expectations via search.',
    },
    hardRules: [
      'Seasons are inverted relative to the Northern Hemisphere — Christmas is summer, EOFY (June) is a real local event, not a generic sale.',
      'Afterpay is live in Australia — this is the only geo where Afterpay/BNPL should be surfaced as an actual offer.',
    ],
  },
  Canada: {
    geo: 'Canada',
    consumerPsychology:
      'Similar aspirational-but-value-conscious psychology to the US, moderated by a more reserved communication style; bilingual market awareness (English/French, especially Quebec) matters for national campaigns.',
    luxuryPerception: '(live) Confirm current Canadian luxury-perception nuance via search rather than assuming a US-equivalent.',
    giftingVsSelfPurchase: '(live) Confirm current CA gifting vs. self-purchase split via search.',
    incomeAndPriceSensitivity: 'Price-transparency expectations are high, complicated specifically by the tax-display rule below.',
    stoneAndMetalPreference: '(live) Confirm current CA stone/metal preference via search.',
    seasonalityAndEvents: [
      "Valentine's Day",
      "Mother's Day",
      'Christmas',
      'Boxing Day',
    ],
    darkDays: [],
    platformBehavior: '(live) Confirm current Meta creative/platform trends for CA fine jewelry via search.',
    languageAndSlang: 'Bilingual consideration required for national creative — English/French (Quebec); do not assume English-only copy travels nationally without review.',
    decisionFactors: {
      certificationTrustWeight: 'High for bridal; moderate elsewhere.',
      ethicalSourcingWeight: '(live) Confirm current CA sentiment via search.',
      priceTransparencyExpectation: 'High, but structurally incomplete at the ad level — taxes are shown as TBD at checkout, not resolved in creative.',
      bnplSensitivity: 'Meaningful — treat BNPL sensitivity as a genuine consideration in offer framing, not an afterthought.',
      deliveryExpectations: '(live) Confirm current CA delivery expectations via search.',
    },
    hardRules: [
      'Taxes display as TBD at checkout — never say "taxes included" in Canadian creative. Flag every occurrence.',
      'Bilingual consideration required — flag English-only creative intended for national (not English-only-provincial) distribution.',
    ],
  },
};

export function getGeoProfile(geo: Geo): GeoProfile {
  return GEO_PROFILES[geo];
}
