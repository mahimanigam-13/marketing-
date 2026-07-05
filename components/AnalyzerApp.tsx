'use client';

import { useCallback, useState } from 'react';
import UploadPanel, { type FormState } from '@/components/UploadPanel';
import ResultsView from '@/components/ResultsView';
import { consumeAnalyzeStream } from '@/lib/streamClient';
import type { AnalysisResult } from '@/lib/schema';

export default function AnalyzerApp() {
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState<string[]>([]);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastForm, setLastForm] = useState<FormState | null>(null);

  const runAnalysis = useCallback(async (form: FormState) => {
    setAnalyzing(true);
    setProgress([]);
    setResult(null);
    setError(null);
    setLastForm(form);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          geo: form.geo,
          funnelStage: form.funnelStage || undefined,
          productCategory: form.productCategory || undefined,
          images: form.images.length
            ? form.images.map((img) => ({ mediaType: img.mediaType, base64: img.base64 }))
            : undefined,
          copy: {
            imageText: form.imageText || undefined,
            headline: form.headline || undefined,
            primaryText: form.primaryText || undefined,
            cta: form.cta || undefined,
          },
        }),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({ error: 'Request failed.' }));
        setError(body.error ?? `Request failed with status ${response.status}.`);
        setAnalyzing(false);
        return;
      }

      await consumeAnalyzeStream(response, {
        onProgress: (message) => setProgress((prev) => [...prev, message]),
        onResult: (data) => setResult(data as AnalysisResult),
        onError: (message) => setError(message),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unexpected error during analysis.');
    } finally {
      setAnalyzing(false);
    }
  }, []);

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-10 lg:grid-cols-[420px_1fr] lg:px-10">
      <div className="lg:sticky lg:top-10 lg:self-start">
        <UploadPanel onSubmit={runAnalysis} analyzing={analyzing} />
      </div>
      <div>
        {!result && !analyzing && !error && (
          <div className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-lg border border-stone/60 bg-white/40 p-12 text-center">
            <p className="font-serif-display text-2xl text-ink/70">The teardown will render here.</p>
            <p className="mt-2 max-w-sm text-sm text-ink/50">
              Upload a creative or paste copy, choose a geo, and hit Analyze. No grade inflation.
            </p>
          </div>
        )}

        {analyzing && (
          <div className="rounded-lg border border-stone/60 bg-white/60 p-6">
            <p className="font-serif-display text-lg text-ink/80">Working the analysis…</p>
            <ul className="mt-4 space-y-1.5 text-sm text-ink/60">
              {progress.slice(-12).map((line, i) => (
                <li key={i} className="border-l-2 border-gold/40 pl-3">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-ruby/40 bg-ruby/5 p-6 text-ruby-light">
            <p className="font-serif-display text-lg">Analysis failed</p>
            <p className="mt-2 text-sm">{error}</p>
            {lastForm && (
              <button
                onClick={() => runAnalysis(lastForm)}
                className="mt-4 rounded border border-ruby/40 px-4 py-1.5 text-sm hover:bg-ruby/10"
              >
                Retry
              </button>
            )}
          </div>
        )}

        {result && !analyzing && <ResultsView result={result} form={lastForm} />}
      </div>
    </div>
  );
}
