'use client';

import { useRef, useState } from 'react';
import { GEO_LIST } from '@/lib/knowledge/geo';
import { FUNNEL_STAGES } from '@/lib/knowledge/types';
import { PRODUCT_LINES } from '@/lib/knowledge/brand';
import { fileToEncodedImage, type EncodedImage } from '@/lib/fileToBase64';
import type { Geo, FunnelStage } from '@/lib/knowledge/types';

export interface FormState {
  images: EncodedImage[];
  imageText: string;
  headline: string;
  primaryText: string;
  cta: string;
  geo: Geo;
  funnelStage: FunnelStage | '';
  productCategory: string;
}

interface UploadPanelProps {
  onSubmit: (form: FormState) => void;
  analyzing: boolean;
}

const MAX_IMAGES = 5;

export default function UploadPanel({ onSubmit, analyzing }: UploadPanelProps) {
  const [images, setImages] = useState<EncodedImage[]>([]);
  const [imageText, setImageText] = useState('');
  const [headline, setHeadline] = useState('');
  const [primaryText, setPrimaryText] = useState('');
  const [cta, setCta] = useState('');
  const [geo, setGeo] = useState<Geo>(GEO_LIST[0]);
  const [funnelStage, setFunnelStage] = useState<FunnelStage | ''>('');
  const [productCategory, setProductCategory] = useState('');
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const hasContent = images.length > 0 || [imageText, headline, primaryText, cta].some((v) => v.trim().length > 0);

  async function handleFiles(fileList: FileList | null) {
    if (!fileList) return;
    setFileError(null);
    const files = Array.from(fileList).slice(0, MAX_IMAGES - images.length);
    try {
      const encoded = await Promise.all(files.map(fileToEncodedImage));
      setImages((prev) => [...prev, ...encoded].slice(0, MAX_IMAGES));
    } catch (err) {
      setFileError(err instanceof Error ? err.message : 'Could not read that file.');
    }
  }

  function removeImage(index: number) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!hasContent || analyzing) return;
    onSubmit({ images, imageText, headline, primaryText, cta, geo, funnelStage, productCategory });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-lg border border-stone/60 bg-white/60 p-6 shadow-soft"
    >
      <div>
        <h1 className="font-serif-display text-3xl text-ink">VERDICT</h1>
        <p className="mt-1 text-sm text-ink/60">Angara creative intelligence — brutal, evidence-grounded.</p>
      </div>

      <div className="divider-gold" />

      <div>
        <label className="block text-xs font-medium uppercase tracking-wide text-ink/50">
          Creative ({images.length}/{MAX_IMAGES})
        </label>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {images.map((img, i) => (
            <div key={i} className="group relative aspect-square overflow-hidden rounded border border-stone">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.previewUrl} alt={`frame ${i + 1}`} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => removeImage(i)}
                className="absolute right-1 top-1 hidden h-5 w-5 items-center justify-center rounded-full bg-ink/70 text-xs text-parchment group-hover:flex"
              >
                ×
              </button>
            </div>
          ))}
          {images.length < MAX_IMAGES && (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex aspect-square items-center justify-center rounded border border-dashed border-stone text-xs text-ink/40 hover:border-gold hover:text-gold"
            >
              + Add
            </button>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        {fileError && <p className="mt-1 text-xs text-ruby">{fileError}</p>}
        <p className="mt-1 text-xs text-ink/40">Single image or a 2–5 frame carousel. Optional if copy is provided.</p>
      </div>

      <div className="space-y-3">
        <Field label="Image / overlay text" value={imageText} onChange={setImageText} placeholder="≤6 words on the creative itself" />
        <Field label="Headline" value={headline} onChange={setHeadline} placeholder="≤8 words" />
        <TextArea label="Primary text" value={primaryText} onChange={setPrimaryText} placeholder="The body copy running with the ad" />
        <Field label="CTA" value={cta} onChange={setCta} placeholder="e.g. Shop Now, Explore…" />
      </div>

      <div className="divider-gold" />

      <div className="space-y-3">
        <Select label="Geo" value={geo} onChange={(v) => setGeo(v as Geo)} options={GEO_LIST.map((g) => ({ value: g, label: g }))} />
        <Select
          label="Funnel stage (optional — inferred if blank)"
          value={funnelStage}
          onChange={(v) => setFunnelStage(v as FunnelStage | '')}
          options={[{ value: '', label: 'Infer from creative' }, ...FUNNEL_STAGES.map((f) => ({ value: f, label: f }))]}
        />
        <Select
          label="Product category (optional — inferred if blank)"
          value={productCategory}
          onChange={setProductCategory}
          options={[{ value: '', label: 'Infer from creative' }, ...PRODUCT_LINES.map((p) => ({ value: p, label: p }))]}
        />
      </div>

      <button
        type="submit"
        disabled={!hasContent || analyzing}
        className="w-full rounded bg-ink py-2.5 text-sm font-medium tracking-wide text-parchment transition hover:bg-emerald-dark disabled:cursor-not-allowed disabled:opacity-40"
      >
        {analyzing ? 'Analyzing…' : 'Analyze'}
      </button>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="block text-xs font-medium uppercase tracking-wide text-ink/50">{label}</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full rounded border border-stone bg-white/80 px-3 py-2 text-sm text-ink placeholder:text-ink/30 focus:border-gold focus:outline-none"
      />
    </label>
  );
}

function TextArea({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="block text-xs font-medium uppercase tracking-wide text-ink/50">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className="mt-1 w-full rounded border border-stone bg-white/80 px-3 py-2 text-sm text-ink placeholder:text-ink/30 focus:border-gold focus:outline-none"
      />
    </label>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="block">
      <span className="block text-xs font-medium uppercase tracking-wide text-ink/50">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded border border-stone bg-white/80 px-3 py-2 text-sm text-ink focus:border-gold focus:outline-none"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}
