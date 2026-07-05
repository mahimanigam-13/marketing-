// Offer eligibility rules. These are auto-flag triggers in the analysis
// engine — violating one of these is a hard brand-rule violation, and a hard
// violation caps the verdict below SHIP regardless of score.

export interface OfferRule {
  offer: string;
  rule: string;
  appliesTo?: string;
  geoRestriction?: string;
}

export const OFFER_RULES: OfferRule[] = [
  {
    offer: 'Free engraving',
    rule: 'Valid on rings only. Flag if attached to earrings, pendants, bracelets, or necklaces.',
    appliesTo: 'Engagement Ring, Wedding Band, Gemstone Ring',
  },
  {
    offer: 'Complimentary 14K gold chain',
    rule: 'Valid on pendants only. Flag if attached to any other product line.',
    appliesTo: 'Pendant',
  },
  {
    offer: 'Lifetime warranty',
    rule: 'Retention audiences only. Never show on Cold, Warm, or Hot prospecting — flag immediately if paired with a Cold or Warm funnel stage.',
    appliesTo: 'Retention',
  },
  {
    offer: 'Afterpay / BNPL',
    rule: 'Afterpay is live in Australia only. Treat BNPL as a Promotion/Offer sub-bucket, not a primary USP. Flag Afterpay mentions in any geo other than Australia.',
    geoRestriction: 'Australia',
  },
  {
    offer: 'Tax messaging',
    rule: 'In Canada, taxes are shown as TBD at checkout. Never say "taxes included" in Canadian creative — flag it every time it appears.',
    geoRestriction: 'Canada',
  },
];

export function offerRuleFor(offerName: string): OfferRule | undefined {
  return OFFER_RULES.find((o) => o.offer.toLowerCase().includes(offerName.toLowerCase()));
}
