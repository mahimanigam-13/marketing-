'use client';

import { DIMENSION_LABELS } from '@/lib/knowledge/scoring';
import { SCORING_DIMENSIONS } from '@/lib/knowledge/types';
import type { AnalysisResult } from '@/lib/schema';
import type { FormState } from '@/components/UploadPanel';
import { resultToMarkdown } from '@/lib/export';

interface ResultsViewProps {
  result: AnalysisResult;
  form: FormState | null;
}

const VERDICT_STYLES: Record<string, string> = {
  SHIP: 'bg-emerald text-parchment',
  REWORK: 'bg-gold text-ink',
  KILL: 'bg-ruby text-parchment',
};

export default function ResultsView({ result, form }: ResultsViewProps) {
  async function handleExportMarkdown() {
    const md = resultToMarkdown(result, form);
    const blob = new Blob([md], { type: 'text/markdown' });
    triggerDownload(blob, 'verdict-analysis.md');
  }

  async function handleExportPdf() {
    const res = await fetch('/api/export/pdf', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ result, geo: form?.geo }),
    });
    if (!res.ok) return;
    const blob = await res.blob();
    triggerDownload(blob, 'verdict-analysis.pdf');
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-stone/60 bg-white/60 p-6 shadow-soft">
        <div className="flex items-center gap-4">
          <span className={`rounded px-4 py-1.5 font-serif-display text-xl ${VERDICT_STYLES[result.verdict] ?? ''}`}>
            {result.verdict}
          </span>
          <div>
            <p className="font-serif-display text-2xl text-ink">{result.overallScore.toFixed(1)} / 10</p>
            <p className="text-xs uppercase tracking-wide text-ink/40">Overall</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={handleExportMarkdown} className="rounded border border-stone px-3 py-1.5 text-xs hover:border-gold">
            Export Markdown
          </button>
          <button onClick={handleExportPdf} className="rounded border border-stone px-3 py-1.5 text-xs hover:border-gold">
            Export PDF
          </button>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-ink/80">{result.overallSummary}</p>

      {(result.inferredContext.funnelStage || result.inferredContext.productCategory) && (
        <Section title="Inferred context">
          {result.inferredContext.funnelStage && (
            <p className="text-sm text-ink/70">
              <span className="font-medium">Funnel stage:</span> {result.inferredContext.funnelStage} —{' '}
              {result.inferredContext.funnelStageReason}
            </p>
          )}
          {result.inferredContext.productCategory && (
            <p className="text-sm text-ink/70">
              <span className="font-medium">Product category:</span> {result.inferredContext.productCategory} —{' '}
              {result.inferredContext.productCategoryReason}
            </p>
          )}
        </Section>
      )}

      <Section title="Score table">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <tbody>
              {SCORING_DIMENSIONS.map((dim) => {
                const s = result.scores[dim];
                if (!s) return null;
                return (
                  <tr key={dim} className="border-b border-stone/40 last:border-0">
                    <td className="w-1/3 py-2 pr-4 align-top font-medium text-ink/80">{DIMENSION_LABELS[dim]}</td>
                    <td className="w-12 py-2 pr-4 align-top font-serif-display text-lg text-ink">{s.score}</td>
                    <td className="py-2 text-ink/60">{s.justification}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>

      <div className="grid gap-6 md:grid-cols-2">
        <Section title="Working">
          {result.working.length === 0 ? (
            <p className="text-sm italic text-ink/40">Nothing here earns a pass.</p>
          ) : (
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-ink/75">
              {result.working.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          )}
        </Section>

        <Section title="Broken">
          <ul className="space-y-2 text-sm text-ink/75">
            {result.broken.map((b, i) => (
              <li key={i} className="flex gap-2">
                <ImpactBadge level={b.revenueImpact} />
                <span>{b.point}</span>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <Section title="Brand-rule violations">
        {result.brandRuleViolations.length === 0 ? (
          <p className="text-sm italic text-ink/40">None detected.</p>
        ) : (
          <ul className="space-y-2 text-sm">
            {result.brandRuleViolations.map((v, i) => (
              <li key={i} className="rounded border border-ruby/30 bg-ruby/5 p-3">
                <p className="font-medium text-ruby-light">
                  {v.rule} <span className="ml-1 text-xs uppercase text-ruby-light/70">{v.severity}</span>
                </p>
                <p className="mt-1 text-ink/70">&ldquo;{v.quote}&rdquo;</p>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section title="Buyer-mindset read">
        <div className="space-y-2 text-sm text-ink/75">
          <p><span className="font-medium">Human truth:</span> {result.buyerMindset.humanTruth}</p>
          <p><span className="font-medium">Emotional job:</span> {result.buyerMindset.emotionalJob}</p>
          <p><span className="font-medium">Identity signaled:</span> {result.buyerMindset.identitySignaled}</p>
          <ListField label="Trust barriers" items={result.buyerMindset.trustBarriers} />
          <ListField label="Luxury objections" items={result.buyerMindset.luxuryObjections} />
          <ListField label="Live decision factors" items={result.buyerMindset.liveDecisionFactors} />
        </div>
      </Section>

      <Section title="Competitor gap">
        <div className="space-y-2 text-sm text-ink/75">
          <p><span className="font-medium">What competitors do:</span> {result.competitorGap.competitorBehavior}</p>
          <p><span className="font-medium">White space:</span> {result.competitorGap.whiteSpace}</p>
          <p><span className="font-medium">Angara&rsquo;s move:</span> {result.competitorGap.angaraMove}</p>
        </div>
      </Section>

      <Section title="The rewrite">
        <div className="space-y-2 text-sm">
          <p><span className="font-medium">Image text:</span> {result.rewrite.imageText}</p>
          <p><span className="font-medium">Headline:</span> {result.rewrite.headline}</p>
          <p><span className="font-medium">Primary text:</span> {result.rewrite.primaryText}</p>
          <p><span className="font-medium">CTA:</span> {result.rewrite.cta}</p>
          <ListField label="Visual direction" items={result.rewrite.visualDirection} />
        </div>
      </Section>

      <Section title="Beat-this concepts">
        <div className="space-y-4">
          {result.beatThisConcepts.map((c, i) => (
            <div key={i} className="rounded border border-stone/60 p-4">
              <div className="flex items-center justify-between">
                <p className="font-serif-display text-lg text-ink">{c.name}</p>
                <span className="rounded bg-emerald/10 px-2 py-0.5 text-xs font-medium text-emerald-dark">
                  {c.overallScore.toFixed(1)} / 10
                </span>
              </div>
              <p className="mt-1 text-xs uppercase tracking-wide text-gold-dark">{c.trendOrPsychologyLever}</p>
              <p className="mt-2 text-sm text-ink/75">{c.concept}</p>
              <div className="mt-3 space-y-1 text-sm text-ink/70">
                <p><span className="font-medium">Image text:</span> {c.imageText}</p>
                <p><span className="font-medium">Headline:</span> {c.headline}</p>
                <p><span className="font-medium">Primary text:</span> {c.primaryText}</p>
                <p><span className="font-medium">CTA:</span> {c.cta}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Evidence & trends referenced">
        <ul className="space-y-1.5 text-sm text-ink/70">
          {result.evidenceLog.map((e, i) => (
            <li key={i}>
              <span className="mr-2 rounded bg-sapphire/10 px-1.5 py-0.5 text-xs font-medium text-sapphire">
                {e.tag} {e.confidence}%
              </span>
              {e.claim}
              {e.source && <span className="ml-1 text-ink/40">— {e.source}</span>}
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-stone/60 bg-white/60 p-6 shadow-soft">
      <h2 className="font-serif-display text-lg text-ink">{title}</h2>
      <div className="divider-gold my-3" />
      {children}
    </section>
  );
}

function ListField({ label, items }: { label: string; items: string[] }) {
  if (!items || items.length === 0) return null;
  return (
    <div>
      <p className="font-medium">{label}:</p>
      <ul className="list-disc pl-5">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function ImpactBadge({ level }: { level: 'High' | 'Medium' | 'Low' }) {
  const styles: Record<string, string> = {
    High: 'bg-ruby text-parchment',
    Medium: 'bg-gold text-ink',
    Low: 'bg-stone text-ink/70',
  };
  return <span className={`h-fit shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium uppercase ${styles[level]}`}>{level}</span>;
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
