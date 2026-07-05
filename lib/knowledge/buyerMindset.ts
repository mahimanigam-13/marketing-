import type { BuyerMindsetProfile, Geo } from './types';

// The human truth underneath the transaction, per geo. These are starting
// hypotheses to reason from — the engine should sharpen or challenge them
// against the specific creative and product category being analyzed, and
// should tag anything asserted as fact-like with an evidence tag.

export const BUYER_MINDSET_PROFILES: Record<Geo, BuyerMindsetProfile> = {
  USA: {
    geo: 'USA',
    humanTruth:
      'The purchase is a form of self-authorship — "I decided I was worth this," whether the piece is a gift given or received. Buyers want to feel like the choice reflects their own taste, not a category default.',
    emotionalJobsToBeDone: [
      'Mark a personal milestone as earned, not just celebrated',
      'Feel seen as someone with specific taste, not generic gift-recipient taste',
      'Signal arrival/success to oneself more than to an audience',
    ],
    identitySignals: ['Self-made', 'Discerning', 'Confident enough to choose color over convention'],
    trustBarriers: [
      'Skepticism of DTC-only jewelry brands vs. legacy retailers',
      'Uncertainty about stone quality without in-person inspection',
      'Return/exchange anxiety on a considered purchase',
    ],
    luxuryObjections: [
      '"Is this actually worth the price versus a legacy name?"',
      '"Will this hold value / does it matter if it doesn\'t?"',
    ],
    liveDecisionFactors: [
      'Certification and guarantee visibility',
      'Clear financing/BNPL options',
      'Return policy clarity',
      'Reviews and social proof — but only credible at hot/remarketing stages',
    ],
  },
  UK: {
    geo: 'UK',
    humanTruth:
      'The purchase needs to feel inevitable and considered, not impulsive — a quiet confidence that this was always going to be the choice, not a display of having decided to spend.',
    emotionalJobsToBeDone: [
      'Mark an occasion with something that feels appropriately weighty, not showy',
      'Feel that taste, not budget, drove the decision',
      'Avoid the discomfort of appearing to "try too hard"',
    ],
    identitySignals: ['Discerning', 'Restrained', 'Heritage-literate without needing to say so'],
    trustBarriers: [
      'Suspicion of overclaiming or American-style hype in marketing',
      'Preference for provenance and craft evidence over broad claims',
    ],
    luxuryObjections: [
      '"Does this actually have the craft/heritage behind it, or is that just marketing?"',
      '"Am I overpaying for a story rather than the object?"',
    ],
    liveDecisionFactors: [
      'Evidence of craftsmanship (process, materials, provenance) over broad superlative claims',
      'Occasion-appropriateness (is this right for the specific moment, e.g. Mothering Sunday vs. a birthday)',
      'Understated certification/trust signaling',
    ],
  },
  Australia: {
    geo: 'Australia',
    humanTruth:
      'The purchase should feel like a straightforward, well-earned decision — no need to dress it up. Buyers want confidence that the piece is genuinely excellent, communicated plainly, without ceremony.',
    emotionalJobsToBeDone: [
      'Reward oneself or a partner without needing a grand occasion narrative',
      'Feel the decision was practical and excellent at once — not either/or',
    ],
    identitySignals: ['Down-to-earth', 'Confident', 'Unimpressed by hype'],
    trustBarriers: [
      'Low tolerance for overwrought or try-hard marketing language',
      'Distance from the brand physically (DTC/online-only trust gap)',
    ],
    luxuryObjections: [
      '"Just tell me plainly why this is worth it."',
      '"Can I actually afford this without financial stress?" (answered structurally by Afterpay)',
    ],
    liveDecisionFactors: [
      'Afterpay/BNPL availability as a genuine purchase enabler',
      'Plain, direct value communication',
      'EOFY timing as a real purchase trigger, not an imported sale gimmick',
    ],
  },
  Canada: {
    geo: 'Canada',
    humanTruth:
      'Similar aspirational self-authorship to the US buyer, but the purchase decision wants more structural clarity (final cost, delivery, return terms) before it feels safe to commit — reserve, not distance.',
    emotionalJobsToBeDone: [
      'Mark a milestone confidently while avoiding any sense of being caught off guard by hidden costs',
      'Feel that the brand was straightforward about the full picture',
    ],
    identitySignals: ['Practical', 'Considered', 'Values being treated fairly, not oversold'],
    trustBarriers: [
      'Sensitivity to incomplete pricing (tax-at-checkout ambiguity) reads as risk, not minor friction',
      'Bilingual market awareness — English-only creative can read as not-for-me in Quebec',
    ],
    luxuryObjections: [
      '"What will this actually cost me at checkout?"',
      '"Is this brand really built for me, or just the US market with a border adjustment?"',
    ],
    liveDecisionFactors: [
      'Structural clarity that tax is TBD at checkout (never claim "included")',
      'BNPL sensitivity as a genuine purchase enabler',
      'Bilingual consideration for national campaigns',
    ],
  },
};

export function getBuyerMindsetProfile(geo: Geo): BuyerMindsetProfile {
  return BUYER_MINDSET_PROFILES[geo];
}
