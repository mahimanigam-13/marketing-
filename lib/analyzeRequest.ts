import type { Geo, FunnelStage } from './knowledge/types';
import { FUNNEL_STAGES } from './knowledge/types';
import { GEO_LIST } from './knowledge/geo';

export interface CreativeImage {
  mediaType: 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif';
  base64: string; // no data: prefix, no newlines
}

export interface CopyInput {
  imageText?: string;
  headline?: string;
  primaryText?: string;
  cta?: string;
}

export interface AnalyzeRequestBody {
  geo: Geo;
  funnelStage?: FunnelStage;
  productCategory?: string;
  images?: CreativeImage[]; // 1-5 frames
  copy?: CopyInput;
}

const VALID_MEDIA_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const VALID_FUNNEL: FunnelStage[] = FUNNEL_STAGES;

export function validateAnalyzeRequest(body: unknown): { ok: true; value: AnalyzeRequestBody } | { ok: false; error: string } {
  if (typeof body !== 'object' || body === null) {
    return { ok: false, error: 'Request body must be a JSON object.' };
  }
  const b = body as Record<string, unknown>;

  if (typeof b.geo !== 'string' || !GEO_LIST.includes(b.geo as Geo)) {
    return { ok: false, error: `geo must be one of: ${GEO_LIST.join(', ')}` };
  }

  if (b.funnelStage !== undefined && (typeof b.funnelStage !== 'string' || !VALID_FUNNEL.includes(b.funnelStage as FunnelStage))) {
    return { ok: false, error: `funnelStage must be one of: ${VALID_FUNNEL.join(', ')}` };
  }

  if (b.productCategory !== undefined && typeof b.productCategory !== 'string') {
    return { ok: false, error: 'productCategory must be a string.' };
  }

  let images: CreativeImage[] | undefined;
  if (b.images !== undefined) {
    if (!Array.isArray(b.images) || b.images.length === 0 || b.images.length > 5) {
      return { ok: false, error: 'images must be an array of 1-5 items.' };
    }
    for (const img of b.images) {
      if (
        typeof img !== 'object' ||
        img === null ||
        typeof (img as Record<string, unknown>).base64 !== 'string' ||
        typeof (img as Record<string, unknown>).mediaType !== 'string' ||
        !VALID_MEDIA_TYPES.has((img as Record<string, unknown>).mediaType as string)
      ) {
        return { ok: false, error: 'Each image needs a valid mediaType and base64 string.' };
      }
    }
    images = b.images as CreativeImage[];
  }

  let copy: CopyInput | undefined;
  if (b.copy !== undefined) {
    if (typeof b.copy !== 'object' || b.copy === null) {
      return { ok: false, error: 'copy must be an object.' };
    }
    copy = b.copy as CopyInput;
  }

  const hasImage = !!images && images.length > 0;
  const hasCopy = !!copy && Object.values(copy).some((v) => typeof v === 'string' && v.trim().length > 0);
  if (!hasImage && !hasCopy) {
    return { ok: false, error: 'Provide at least one image or some copy to analyze.' };
  }

  return {
    ok: true,
    value: {
      geo: b.geo as Geo,
      funnelStage: b.funnelStage as FunnelStage | undefined,
      productCategory: b.productCategory as string | undefined,
      images,
      copy,
    },
  };
}
