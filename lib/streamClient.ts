export interface SSEHandlers {
  onProgress?: (message: string) => void;
  onResult?: (data: unknown) => void;
  onError?: (message: string) => void;
}

export async function consumeAnalyzeStream(response: Response, handlers: SSEHandlers): Promise<void> {
  if (!response.body) {
    handlers.onError?.('No response body received from the server.');
    return;
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    let boundary = buffer.indexOf('\n\n');
    while (boundary !== -1) {
      const rawEvent = buffer.slice(0, boundary);
      buffer = buffer.slice(boundary + 2);
      boundary = buffer.indexOf('\n\n');

      let eventName = 'message';
      let data = '';
      for (const line of rawEvent.split('\n')) {
        if (line.startsWith('event:')) eventName = line.slice(6).trim();
        else if (line.startsWith('data:')) data += line.slice(5).trim();
      }
      if (!data) continue;

      try {
        const parsed = JSON.parse(data);
        if (eventName === 'progress') handlers.onProgress?.(parsed.message);
        else if (eventName === 'result') handlers.onResult?.(parsed);
        else if (eventName === 'error') handlers.onError?.(parsed.message);
      } catch {
        // ignore malformed chunk
      }
    }
  }
}
