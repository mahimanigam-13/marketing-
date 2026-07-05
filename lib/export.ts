import { DIMENSION_LABELS } from './knowledge/scoring';
import { SCORING_DIMENSIONS } from './knowledge/types';
import type { AnalysisResult } from './schema';

export interface ExportFormContext {
  geo?: string;
  funnelStage?: string;
  productCategory?: string;
}

export function resultToMarkdown(result: AnalysisResult, form: ExportFormContext | null): string {
  const lines: string[] = [];

  lines.push('# VERDICT — Creative Analysis');
  if (form?.geo) lines.push(`**Geo:** ${form.geo}`);
  lines.push('');
  lines.push(`## Verdict: ${result.verdict} — ${result.overallScore.toFixed(1)} / 10`);
  lines.push('');
  lines.push(result.overallSummary);
  lines.push('');

  if (result.inferredContext.funnelStage || result.inferredContext.productCategory) {
    lines.push('## Inferred context');
    if (result.inferredContext.funnelStage) {
      lines.push(`- **Funnel stage:** ${result.inferredContext.funnelStage} — ${result.inferredContext.funnelStageReason ?? ''}`);
    }
    if (result.inferredContext.productCategory) {
      lines.push(`- **Product category:** ${result.inferredContext.productCategory} — ${result.inferredContext.productCategoryReason ?? ''}`);
    }
    lines.push('');
  }

  lines.push('## Score table');
  lines.push('| Dimension | Score | Justification |');
  lines.push('|---|---|---|');
  for (const dim of SCORING_DIMENSIONS) {
    const s = result.scores[dim];
    if (!s) continue;
    lines.push(`| ${DIMENSION_LABELS[dim]} | ${s.score} | ${s.justification.replace(/\|/g, '/')} |`);
  }
  lines.push('');

  lines.push('## Working');
  if (result.working.length === 0) lines.push('_Nothing here earns a pass._');
  else result.working.forEach((w) => lines.push(`- ${w}`));
  lines.push('');

  lines.push('## Broken');
  result.broken.forEach((b) => lines.push(`- **[${b.revenueImpact}]** ${b.point}`));
  lines.push('');

  lines.push('## Brand-rule violations');
  if (result.brandRuleViolations.length === 0) lines.push('_None detected._');
  else
    result.brandRuleViolations.forEach((v) =>
      lines.push(`- **${v.rule}** (${v.severity}) — "${v.quote}"`)
    );
  lines.push('');

  lines.push('## Buyer-mindset read');
  lines.push(`- **Human truth:** ${result.buyerMindset.humanTruth}`);
  lines.push(`- **Emotional job:** ${result.buyerMindset.emotionalJob}`);
  lines.push(`- **Identity signaled:** ${result.buyerMindset.identitySignaled}`);
  lines.push(`- **Trust barriers:** ${result.buyerMindset.trustBarriers.join('; ')}`);
  lines.push(`- **Luxury objections:** ${result.buyerMindset.luxuryObjections.join('; ')}`);
  lines.push(`- **Live decision factors:** ${result.buyerMindset.liveDecisionFactors.join('; ')}`);
  lines.push('');

  lines.push('## Competitor gap');
  lines.push(`- **Competitor behavior:** ${result.competitorGap.competitorBehavior}`);
  lines.push(`- **White space:** ${result.competitorGap.whiteSpace}`);
  lines.push(`- **Angara's move:** ${result.competitorGap.angaraMove}`);
  lines.push('');

  lines.push('## The rewrite');
  lines.push(`- **Image text:** ${result.rewrite.imageText}`);
  lines.push(`- **Headline:** ${result.rewrite.headline}`);
  lines.push(`- **Primary text:** ${result.rewrite.primaryText}`);
  lines.push(`- **CTA:** ${result.rewrite.cta}`);
  lines.push(`- **Visual direction:** ${result.rewrite.visualDirection.join('; ')}`);
  lines.push('');

  lines.push('## Beat-this concepts');
  result.beatThisConcepts.forEach((c) => {
    lines.push(`### ${c.name} (${c.overallScore.toFixed(1)} / 10) — ${c.trendOrPsychologyLever}`);
    lines.push(c.concept);
    lines.push(`- **Image text:** ${c.imageText}`);
    lines.push(`- **Headline:** ${c.headline}`);
    lines.push(`- **Primary text:** ${c.primaryText}`);
    lines.push(`- **CTA:** ${c.cta}`);
    lines.push('');
  });

  lines.push('## Evidence & trends referenced');
  result.evidenceLog.forEach((e) => {
    lines.push(`- [${e.tag}, ${e.confidence}%] ${e.claim}${e.source ? ` — ${e.source}` : ''}`);
  });

  return lines.join('\n');
}
