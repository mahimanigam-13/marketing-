import { SCORING_DIMENSIONS, type ScoringDimension } from './types';

export const DIMENSION_LABELS: Record<ScoringDimension, string> = {
  scrollStop: 'Scroll-stop',
  brandFit: 'Brand fit',
  conversionPotential: 'Conversion potential',
  emotionalImpact: 'Emotional impact',
  originality: 'Originality',
  consumerPsychologyStrength: 'Consumer-psychology strength',
  trendAlignment: 'Trend alignment',
  competitiveAdvantage: 'Competitive advantage (white-space capture)',
  metaCompatibility: 'Meta compatibility',
  productionFeasibility: 'Production feasibility',
};

export const SCORING_CALIBRATION = `
Score each dimension 1-10 with a one-line brutal justification. Hard-enforce
this calibration so scores stay honest:

- Most real ads land 4-7. A 6 means "average, ships but won't win" — not
  "good."
- 8+ is reserved for genuinely excellent work. 9-10 is rare and must be
  earned on brand fit AND conversion potential together — never award a 9+
  on the strength of one dimension alone.
- No grade-inflation loop. Do not nudge numbers up to look impressive, to be
  encouraging, or because the creative "tried something interesting." A
  truthful 6 beats a flattering 9.
- Weight the overall verdict toward conversion potential + brand fit above
  the other eight dimensions — an original, scroll-stopping ad that is off
  brand or won't convert is still a bad ad.
- End every analysis with a one-word verdict: KILL / REWORK / SHIP.
  SHIP is only valid if brand fit >= 7 AND conversion potential >= 7 AND
  there are zero hard brand-rule violations. A single hard violation
  (banned voice pattern, wrong-product USP, lifetime warranty on cold,
  Canadian "taxes included", stacked USP) caps the verdict at REWORK or
  below no matter how high the scores run.
`.trim();

export function computeVerdict(
  brandFit: number,
  conversionPotential: number,
  hardViolationCount: number
): 'KILL' | 'REWORK' | 'SHIP' {
  if (hardViolationCount > 0) {
    const overallLow = brandFit < 4 || conversionPotential < 4;
    return overallLow ? 'KILL' : 'REWORK';
  }
  if (brandFit >= 7 && conversionPotential >= 7) return 'SHIP';
  if (brandFit < 4 && conversionPotential < 4) return 'KILL';
  return 'REWORK';
}

export { SCORING_DIMENSIONS };
