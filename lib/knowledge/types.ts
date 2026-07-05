// Shared types for the VERDICT knowledge base.

export type Geo = 'USA' | 'UK' | 'Australia' | 'Canada';

export type FunnelStage = 'Cold' | 'Warm' | 'Hot' | 'Retention' | 'Upsell';

export const FUNNEL_STAGES: FunnelStage[] = ['Cold', 'Warm', 'Hot', 'Retention', 'Upsell'];

export type ProductCategory =
  | 'Engagement Ring'
  | 'Wedding Band'
  | 'Gemstone Ring'
  | 'Earrings'
  | 'Pendant'
  | 'Bracelet'
  | 'Necklace'
  | 'Birthstone Jewelry';

export interface GeoDecisionFactors {
  certificationTrustWeight: string;
  ethicalSourcingWeight: string;
  priceTransparencyExpectation: string;
  bnplSensitivity: string;
  deliveryExpectations: string;
}

export interface GeoProfile {
  geo: Geo;
  consumerPsychology: string;
  luxuryPerception: string;
  giftingVsSelfPurchase: string;
  incomeAndPriceSensitivity: string;
  stoneAndMetalPreference: string;
  seasonalityAndEvents: string[];
  darkDays: string[];
  platformBehavior: string;
  languageAndSlang: string;
  decisionFactors: GeoDecisionFactors;
  hardRules: string[];
}

export interface BuyerMindsetProfile {
  geo: Geo;
  humanTruth: string;
  emotionalJobsToBeDone: string[];
  identitySignals: string[];
  trustBarriers: string[];
  luxuryObjections: string[];
  liveDecisionFactors: string[];
}

export interface CompetitorProfile {
  name: string;
  positioning: string;
  creativePatterns: string[];
  coloredGemstoneWhiteSpace: string;
}

export type EvidenceTag = 'Fact' | 'Inference' | 'Hypothesis' | 'Opinion';

export interface EvidenceItem {
  claim: string;
  tag: EvidenceTag;
  confidence: number; // 0-100
  source?: string;
}

export type Verdict = 'KILL' | 'REWORK' | 'SHIP';

export const SCORING_DIMENSIONS = [
  'scrollStop',
  'brandFit',
  'conversionPotential',
  'emotionalImpact',
  'originality',
  'consumerPsychologyStrength',
  'trendAlignment',
  'competitiveAdvantage',
  'metaCompatibility',
  'productionFeasibility',
] as const;

export type ScoringDimension = (typeof SCORING_DIMENSIONS)[number];

export interface DimensionScore {
  score: number; // 1-10
  justification: string; // one-line, brutal
}

export type ScoreTable = Record<ScoringDimension, DimensionScore>;
