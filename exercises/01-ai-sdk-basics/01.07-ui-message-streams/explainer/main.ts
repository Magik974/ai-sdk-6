import { google } from '@ai-sdk/google';
import { streamText } from 'ai';
import { setupProxy } from '#shared/setup-proxy.ts';

// Configure proxy for containerized environment
setupProxy();
const model = google('gemini-2.5-flash');

const stream = streamText({
  model,
  prompt: 'Give me a sonnet about a cat called Steven.',
});

for await (const chunk of stream.toUIMessageStream()) {
  console.log(chunk);
}
