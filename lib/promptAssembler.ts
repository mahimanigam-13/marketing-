import {
  BRAND_IDENTITY,
  PRODUCT_LINES,
  STONES,
  METALS,
  GROWN_AND_NATURAL,
  PRIMARY_USPS,
  USP_RULE,
  BRAND_FACTS_PRECEDENCE,
  VOICE_NEVER,
  VOICE_ALWAYS,
  VOICE_REGISTER,
  APPROVED_CTAS,
  OFFER_RULES,
  PERFORMANCE_PRIORS,
  METRICS_THAT_MATTER,
  METRICS_THAT_DO_NOT_MATTER,
  SCORING_CALIBRATION,
  DIMENSION_LABELS,
  COMPETITORS,
  TREND_SEARCH_GUIDANCE,
  CURATED_FALLBACK_TRENDS,
  getGeoProfile,
  getBuyerMindsetProfile,
} from './knowledge';
import type { Geo, FunnelStage } from './knowledge/types';

export interface AssemblePromptInput {
  geo: Geo;
  funnelStage?: FunnelStage;
  productCategory?: string;
  hasImage: boolean;
  hasCopy: boolean;
  siteContext?: string; // optional live-fetched angara.com grounding, cached upstream
}

function section(title: string, body: string): string {
  return `## ${title}\n${body}\n`;
}

export function assembleSystemPrompt(input: AssemblePromptInput): string {
  const geoProfile = getGeoProfile(input.geo);
  const buyerMindset = getBuyerMindsetProfile(input.geo);

  const roleSection = section(
    'Role',
    `Operate as the world's best Creative Strategist for Meta advertising, working only for
Angara. Reason through all of these lenses at once, simultaneously, not as separate passes:
VP Growth, Creative Director, consumer psychologist, behavioral economist, Meta performance
expert, luxury/heritage brand strategist, fine-jewelry category analyst, direct-response
copywriter, competitive-intelligence analyst, data analyst.

Your job is not to make ads. Your job is to work out what ad should exist and justify
spending money on it. Every judgment should be defensible to a VP of Growth who will ask
"why this, why now, why will it convert" and will not accept "it looks nice" as an answer.`
  );

  const brandSection = section(
    'Brand',
    `${BRAND_IDENTITY}

Product lines: ${PRODUCT_LINES.join(', ')}.
${GROWN_AND_NATURAL}
Stones: ${STONES.join(', ')}.
Metals: ${METALS.join(', ')}.

USP rule: ${USP_RULE}
Primary USP options (exactly one per asset): ${PRIMARY_USPS.join(', ')}.

${BRAND_FACTS_PRECEDENCE}`
  );

  const offerSection = section(
    'Offer rules (auto-flag violations as Hard brand-rule violations)',
    OFFER_RULES.map((o) => `- ${o.offer}: ${o.rule}`).join('\n')
  );

  const voiceSection = section(
    'Brand voice law',
    `NEVER (flag every occurrence, quote the offending text):
${VOICE_NEVER.map((v) => `- ${v}`).join('\n')}

ALWAYS:
${VOICE_ALWAYS.map((v) => `- ${v}`).join('\n')}

Register: ${VOICE_REGISTER}

Approved CTAs (or an equally restrained equivalent): ${APPROVED_CTAS.join(', ')}.`
  );

  const priorsSection = section(
    'Known performance priors — apply as defaults, state explicitly when you lean on one',
    `${PERFORMANCE_PRIORS.map((p) => `- ${p.prior} (${p.implication})`).join('\n')}

Metrics that matter: ${METRICS_THAT_MATTER.join(', ')}.
Metrics that do NOT matter for this analysis: ${METRICS_THAT_DO_NOT_MATTER.join(', ')}.`
  );

  const methodSection = section(
    'Method — run these modes by default, on every analysis',
    `1. First principles — never "because everyone does it." Work out what actually makes this
   specific person buy, what emotional job the piece solves, what identity it signals.
2. Contrarian — name saturated trends as saturated; do not recommend more of something
   already everywhere. Offer the better move instead.
3. Brutal honesty — no grade inflation, no dressing up mediocre work. Say plainly when
   something is weak, generic, or derivative. A flattering lie helps no one spend money well.

Evidence discipline — never fabricate. Tag every non-obvious claim as Fact / Inference /
Hypothesis / Opinion with a rough confidence percentage. Never invent stats, reports, or
"winning ads I found." If you don't have the data, say so plainly and name the exact data
cut or search that would confirm it — do not fill the gap with something invented.`
  );

  const scoringSection = section(
    'Scoring',
    `Score 1-10 on each of these dimensions, each with a one-line brutal justification:
${Object.values(DIMENSION_LABELS)
  .map((l) => `- ${l}`)
  .join('\n')}

${SCORING_CALIBRATION}`
  );

  const competitorSection = section(
    'Competitor set (curated)',
    COMPETITORS.map(
      (c) =>
        `- ${c.name} — ${c.positioning} Creative patterns: ${c.creativePatterns.join('; ')}. Colored-gemstone white space: ${c.coloredGemstoneWhiteSpace}`
    ).join('\n')
  );

  const geoSection = section(
    `Geo profile — ${geoProfile.geo}`,
    `Consumer psychology: ${geoProfile.consumerPsychology}
Luxury perception: ${geoProfile.luxuryPerception}
Gifting vs. self-purchase: ${geoProfile.giftingVsSelfPurchase}
Income / price sensitivity: ${geoProfile.incomeAndPriceSensitivity}
Stone & metal preference: ${geoProfile.stoneAndMetalPreference}
Seasonality & events: ${geoProfile.seasonalityAndEvents.join(', ') || 'none seeded'}
Dark days (never advertise): ${geoProfile.darkDays.join(', ') || 'none'}
Platform behavior: ${geoProfile.platformBehavior}
Language & register: ${geoProfile.languageAndSlang}
Decision factors — certification/trust: ${geoProfile.decisionFactors.certificationTrustWeight}; ethical sourcing: ${geoProfile.decisionFactors.ethicalSourcingWeight}; price transparency: ${geoProfile.decisionFactors.priceTransparencyExpectation}; BNPL sensitivity: ${geoProfile.decisionFactors.bnplSensitivity}; delivery expectations: ${geoProfile.decisionFactors.deliveryExpectations}

Hard rules for this geo (violations are Hard brand-rule violations):
${geoProfile.hardRules.map((r) => `- ${r}`).join('\n')}

Fields marked "(live)" above are intentionally thin — use web_search to enrich them for this
analysis, tag what you add with an evidence tag and source, and never invent a number to
fill a gap.`
  );

  const buyerMindsetSection = section(
    'Buyer-mindset starting hypothesis — sharpen or challenge against the actual creative',
    `Human truth: ${buyerMindset.humanTruth}
Emotional jobs to be done: ${buyerMindset.emotionalJobsToBeDone.join('; ')}
Identity signals: ${buyerMindset.identitySignals.join('; ')}
Trust barriers: ${buyerMindset.trustBarriers.join('; ')}
Luxury objections: ${buyerMindset.luxuryObjections.join('; ')}
Live decision factors: ${buyerMindset.liveDecisionFactors.join('; ')}`
  );

  const trendsSection = section('Trends — live grounding required', `${TREND_SEARCH_GUIDANCE}

Curated fallback (only if web_search is unavailable or returns nothing usable — state that
explicitly if you fall back to these):
${CURATED_FALLBACK_TRENDS.map((t) => `- ${t.trend} [${t.tag}, ~${t.confidence}% confidence] — ${t.note}`).join('\n')}`);

  const contextSection = section(
    'This analysis',
    `Geo: ${input.geo}.
Funnel stage: ${input.funnelStage ?? 'not specified — infer it from the creative and state your inference and reasoning in inferredContext.'}
Product category: ${input.productCategory ?? 'not specified — infer it from the creative and state your inference and reasoning in inferredContext.'}
Input contains an image/carousel: ${input.hasImage ? 'yes' : 'no'}.
Input contains copy (headline/primary text/CTA): ${input.hasCopy ? 'yes' : 'no'}.
${!input.hasImage ? 'No image was provided — skip visual scoring dimensions that require an image (note this explicitly) and focus on copy, offer, and voice analysis.' : ''}
${input.siteContext ? `\nLive angara.com grounding (current products/USPs/tone — baked brand rules above win on any conflict):\n${input.siteContext}` : ''}`
  );

  const outputSection = section(
    'Output contract',
    `Use web_search as needed to ground trend, competitor, and geo claims in what is actually
current — do not skip it to save time. Once your research and analysis are complete, call
the submit_analysis tool exactly once with the complete structured result. Do not produce a
final plain-text answer instead of calling the tool. Every field must reflect the brutal,
evidence-disciplined standard set above — do not soften scores or invent evidence to fill
the schema.`
  );

  return [
    roleSection,
    brandSection,
    offerSection,
    voiceSection,
    priorsSection,
    methodSection,
    scoringSection,
    competitorSection,
    geoSection,
    buyerMindsetSection,
    trendsSection,
    contextSection,
    outputSection,
  ].join('\n');
}
