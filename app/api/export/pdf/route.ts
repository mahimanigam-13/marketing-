import { NextRequest } from 'next/server';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { resultToMarkdown } from '@/lib/export';
import type { AnalysisResult } from '@/lib/schema';

export const runtime = 'nodejs';

const PAGE_WIDTH = 612; // US Letter
const PAGE_HEIGHT = 792;
const MARGIN = 54;
const BODY_SIZE = 10;
const HEADING_SIZES: Record<number, number> = { 1: 20, 2: 15, 3: 12 };

function wrapLine(text: string, font: { widthOfTextAtSize: (t: string, s: number) => number }, size: number, maxWidth: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function POST(req: NextRequest) {
  let body: { result: AnalysisResult; geo?: string };
  try {
    body = await req.json();
  } catch {
    return new Response('Invalid JSON body.', { status: 400 });
  }

  const markdown = resultToMarkdown(body.result, { geo: body.geo });
  const rawLines = markdown.split('\n');

  const pdfDoc = await PDFDocument.create();
  const regularFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  let page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN;
  const maxWidth = PAGE_WIDTH - MARGIN * 2;

  function newPage() {
    page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    y = PAGE_HEIGHT - MARGIN;
  }

  function ensureSpace(lineHeight: number) {
    if (y - lineHeight < MARGIN) newPage();
  }

  for (const raw of rawLines) {
    if (raw.trim() === '') {
      y -= BODY_SIZE * 0.8;
      continue;
    }

    const headingMatch = raw.match(/^(#{1,3})\s+(.*)$/);
    const isTableRow = raw.startsWith('|');
    const cleanText = raw.replace(/\*\*/g, '').replace(/^-\s+/, '• ').replace(/^\|/, '').replace(/\|$/, '').replace(/\|/g, '   ');

    let font = regularFont;
    let size = BODY_SIZE;
    let text = cleanText;

    if (headingMatch) {
      const level = headingMatch[1].length as 1 | 2 | 3;
      size = HEADING_SIZES[level] ?? BODY_SIZE;
      font = boldFont;
      text = headingMatch[2];
      ensureSpace(size + 10);
      y -= size * 0.3;
    } else if (isTableRow && raw.includes('---')) {
      continue;
    } else if (isTableRow) {
      font = regularFont;
    }

    const lineHeight = size * 1.35;
    const wrapped = wrapLine(text, font, size, maxWidth);
    for (const w of wrapped) {
      ensureSpace(lineHeight);
      page.drawText(w, { x: MARGIN, y, size, font, color: rgb(0.08, 0.07, 0.06) });
      y -= lineHeight;
    }
    if (headingMatch) y -= 4;
  }

  const pdfBytes = await pdfDoc.save();

  return new Response(Buffer.from(pdfBytes), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="verdict-analysis.pdf"',
    },
  });
}
