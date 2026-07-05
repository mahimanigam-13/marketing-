import type { ScoreTable, EvidenceItem, Verdict } from './knowledge/types';

export interface BrokenPoint {
  point: string;
  revenueImpact: 'High' | 'Medium' | 'Low';
}

export interface BrandRuleViolation {
  rule: string;
  quote: string;
  severity: 'Hard' | 'Soft';
}

export interface BuyerMindsetRead {
  humanTruth: string;
  emotionalJob: string;
  identitySignaled: string;
  trustBarriers: string[];
  luxuryObjections: string[];
  liveDecisionFactors: string[];
}

export interface CompetitorGap {
  competitorBehavior: string;
  whiteSpace: string;
  angaraMove: string;
}

export interface RewriteBlock {
  imageText: string;
  headline: string;
  primaryText: string;
  cta: string;
  visualDirection: string[];
}

export interface BeatThisConcept {
  name: string;
  concept: string;
  trendOrPsychologyLever: string;
  imageText: string;
  headline: string;
  primaryText: string;
  cta: string;
  scores: ScoreTable;
  overallScore: number;
}

export interface InferredContext {
  funnelStage?: string;
  funnelStageReason?: string;
  productCategory?: string;
  productCategoryReason?: string;
}

export interface AnalysisResult {
  verdict: Verdict;
  overallScore: number;
  overallSummary: string;
  inferredContext: InferredContext;
  scores: ScoreTable;
  working: string[];
  broken: BrokenPoint[];
  brandRuleViolations: BrandRuleViolation[];
  buyerMindset: BuyerMindsetRead;
  competitorGap: CompetitorGap;
  rewrite: RewriteBlock;
  beatThisConcepts: BeatThisConcept[];
  evidenceLog: EvidenceItem[];
}

const dimensionScoreSchema = {
  type: 'object',
  properties: {
    score: { type: 'integer', minimum: 1, maximum: 10 },
    justification: { type: 'string' },
  },
  required: ['score', 'justification'],
};

const scoreTableSchema = {
  type: 'object',
  properties: {
    scrollStop: dimensionScoreSchema,
    brandFit: dimensionScoreSchema,
    conversionPotential: dimensionScoreSchema,
    emotionalImpact: dimensionScoreSchema,
    originality: dimensionScoreSchema,
    consumerPsychologyStrength: dimensionScoreSchema,
    trendAlignment: dimensionScoreSchema,
    competitiveAdvantage: dimensionScoreSchema,
    metaCompatibility: dimensionScoreSchema,
    productionFeasibility: dimensionScoreSchema,
  },
  required: [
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
  ],
};

const evidenceItemSchema = {
  type: 'object',
  properties: {
    claim: { type: 'string' },
    tag: { type: 'string', enum: ['Fact', 'Inference', 'Hypothesis', 'Opinion'] },
    confidence: { type: 'integer', minimum: 0, maximum: 100 },
    source: { type: 'string' },
  },
  required: ['claim', 'tag', 'confidence'],
};

const beatThisConceptSchema = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    concept: { type: 'string' },
    trendOrPsychologyLever: { type: 'string' },
    imageText: { type: 'string' },
    headline: { type: 'string' },
    primaryText: { type: 'string' },
    cta: { type: 'string' },
    scores: scoreTableSchema,
    overallScore: { type: 'number' },
  },
  required: ['name', 'concept', 'trendOrPsychologyLever', 'imageText', 'headline', 'primaryText', 'cta', 'scores', 'overallScore'],
};

export const ANALYSIS_RESULT_JSON_SCHEMA = {
  type: 'object',
  properties: {
    verdict: { type: 'string', enum: ['KILL', 'REWORK', 'SHIP'] },
    overallScore: { type: 'number', minimum: 1, maximum: 10 },
    overallSummary: { type: 'string', description: 'Two to three brutally honest sentences summarizing the verdict.' },
    inferredContext: {
      type: 'object',
      properties: {
        funnelStage: { type: 'string' },
        funnelStageReason: { type: 'string' },
        productCategory: { type: 'string' },
        productCategoryReason: { type: 'string' },
      },
    },
    scores: scoreTableSchema,
    working: { type: 'array', items: { type: 'string' }, description: 'Short list of what genuinely works. Empty array if nothing does — do not pad it.' },
    broken: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          point: { type: 'string' },
          revenueImpact: { type: 'string', enum: ['High', 'Medium', 'Low'] },
        },
        required: ['point', 'revenueImpact'],
      },
      description: 'Ordered by revenue impact, highest first.',
    },
    brandRuleViolations: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          rule: { type: 'string', description: 'Which brand rule was broken.' },
          quote: { type: 'string', description: 'The exact offending text or a description of the offending visual element.' },
          severity: { type: 'string', enum: ['Hard', 'Soft'] },
        },
        required: ['rule', 'quote', 'severity'],
      },
    },
    buyerMindset: {
      type: 'object',
      properties: {
        humanTruth: { type: 'string' },
        emotionalJob: { type: 'string' },
        identitySignaled: { type: 'string' },
        trustBarriers: { type: 'array', items: { type: 'string' } },
        luxuryObjections: { type: 'array', items: { type: 'string' } },
        liveDecisionFactors: { type: 'array', items: { type: 'string' } },
      },
      required: ['humanTruth', 'emotionalJob', 'identitySignaled', 'trustBarriers', 'luxuryObjections', 'liveDecisionFactors'],
    },
    competitorGap: {
      type: 'object',
      properties: {
        competitorBehavior: { type: 'string' },
        whiteSpace: { type: 'string' },
        angaraMove: { type: 'string' },
      },
      required: ['competitorBehavior', 'whiteSpace', 'angaraMove'],
    },
    rewrite: {
      type: 'object',
      properties: {
        imageText: { type: 'string', description: '6 words or fewer.' },
        headline: { type: 'string', description: '8 words or fewer.' },
        primaryText: { type: 'string', description: '2-4 lines for cold traffic.' },
        cta: { type: 'string', description: 'Must be one of: Explore, Find yours, See the collection (or an equally restrained equivalent) — never Shop Now.' },
        visualDirection: { type: 'array', items: { type: 'string' } },
      },
      required: ['imageText', 'headline', 'primaryText', 'cta', 'visualDirection'],
    },
    beatThisConcepts: {
      type: 'array',
      items: beatThisConceptSchema,
      minItems: 2,
      maxItems: 3,
    },
    evidenceLog: {
      type: 'array',
      items: evidenceItemSchema,
    },
  },
  required: [
    'verdict',
    'overallScore',
    'overallSummary',
    'inferredContext',
    'scores',
    'working',
    'broken',
    'brandRuleViolations',
    'buyerMindset',
    'competitorGap',
    'rewrite',
    'beatThisConcepts',
    'evidenceLog',
  ],
} as const;
