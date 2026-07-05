import { NextRequest } from 'next/server';
import { getAnthropicClient, ANALYSIS_MODEL } from '@/lib/anthropicClient';
import { assembleSystemPrompt } from '@/lib/promptAssembler';
import { ANALYSIS_RESULT_JSON_SCHEMA } from '@/lib/schema';
import { validateAnalyzeRequest, type AnalyzeRequestBody } from '@/lib/analyzeRequest';

export const runtime = 'nodejs';
export const maxDuration = 300;

const SUBMIT_ANALYSIS_TOOL = {
  name: 'submit_analysis',
  description:
    'Submit the complete, final brutal creative-analysis result for this ad. Call this exactly once, after all research (web_search) and reasoning is complete. Do not call it more than once and do not produce a separate plain-text final answer.',
  input_schema: ANALYSIS_RESULT_JSON_SCHEMA,
};

const WEB_SEARCH_TOOL = {
  type: 'web_search_20260209' as const,
  name: 'web_search' as const,
  max_uses: 8,
};

const ANALYSIS_TOOLS = [WEB_SEARCH_TOOL, SUBMIT_ANALYSIS_TOOL] as unknown as Array<
  import('@anthropic-ai/sdk').default.Messages.ToolUnion
>;

function sseEvent(event: string, data: unknown): string {
  return `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
}

function buildUserContent(body: AnalyzeRequestBody) {
  const content: Array<Record<string, unknown>> = [];

  for (const img of body.images ?? []) {
    content.push({
      type: 'image',
      source: { type: 'base64', media_type: img.mediaType, data: img.base64 },
    });
  }

  const copyLines: string[] = [];
  if (body.copy?.imageText) copyLines.push(`Image/overlay text: "${body.copy.imageText}"`);
  if (body.copy?.headline) copyLines.push(`Headline: "${body.copy.headline}"`);
  if (body.copy?.primaryText) copyLines.push(`Primary text: "${body.copy.primaryText}"`);
  if (body.copy?.cta) copyLines.push(`CTA: "${body.copy.cta}"`);

  const text = copyLines.length > 0
    ? `Creative copy to analyze:\n${copyLines.join('\n')}`
    : 'No copy was provided — analyze the image(s) only, and note in your output that copy scoring was skipped.';

  content.push({ type: 'text', text });
  return content;
}

export async function POST(req: NextRequest) {
  let body: AnalyzeRequestBody;
  try {
    const json = await req.json();
    const validated = validateAnalyzeRequest(json);
    if (!validated.ok) {
      return new Response(JSON.stringify({ error: validated.error }), { status: 400 });
    }
    body = validated.value;
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body.' }), { status: 400 });
  }

  let client: ReturnType<typeof getAnthropicClient>;
  try {
    client = getAnthropicClient();
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), { status: 500 });
  }

  const system = assembleSystemPrompt({
    geo: body.geo,
    funnelStage: body.funnelStage,
    productCategory: body.productCategory,
    hasImage: !!body.images && body.images.length > 0,
    hasCopy: !!body.copy && Object.values(body.copy).some((v) => typeof v === 'string' && v.trim().length > 0),
  });

  const userContent = buildUserContent(body);

  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: string, data: unknown) => controller.enqueue(encoder.encode(sseEvent(event, data)));

      try {
        const anthropicStream = client.messages.stream({
          model: ANALYSIS_MODEL,
          max_tokens: 16000,
          system,
          tools: ANALYSIS_TOOLS,
          tool_choice: { type: 'auto' },
          messages: [{ role: 'user', content: userContent as never }],
        });

        for await (const event of anthropicStream) {
          if (event.type === 'content_block_start') {
            const block = event.content_block;
            if (block.type === 'server_tool_use' && block.name === 'web_search') {
              send('progress', { message: 'Searching the web for current trends and grounding facts…' });
            } else if (block.type === 'tool_use' && block.name === 'submit_analysis') {
              send('progress', { message: 'Assembling the final analysis…' });
            } else if (block.type === 'web_search_tool_result') {
              send('progress', { message: 'Reviewing search results…' });
            }
          } else if (event.type === 'content_block_delta') {
            if (event.delta.type === 'text_delta') {
              send('progress', { message: event.delta.text });
            }
          }
        }

        const finalMessage = await anthropicStream.finalMessage();

        if (finalMessage.stop_reason === 'refusal') {
          send('error', { message: 'The model declined to analyze this creative.' });
          controller.close();
          return;
        }

        const toolUseBlock = finalMessage.content.find(
          (b) => b.type === 'tool_use' && b.name === 'submit_analysis'
        ) as { type: 'tool_use'; input: unknown } | undefined;

        if (!toolUseBlock) {
          send('error', { message: 'The model did not return a structured analysis. Please try again.' });
          controller.close();
          return;
        }

        send('result', toolUseBlock.input);
        controller.close();
      } catch (err) {
        send('error', { message: err instanceof Error ? err.message : 'Unknown error during analysis.' });
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    },
  });
}
