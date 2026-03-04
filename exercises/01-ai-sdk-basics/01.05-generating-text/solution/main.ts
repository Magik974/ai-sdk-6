import { google } from '@ai-sdk/google';
import { generateText } from 'ai';
import { setupProxy } from '#shared/setup-proxy.ts';

// Configure proxy for containerized environment
setupProxy();

const model = google('gemini-2.5-flash-lite');

const prompt = 'What is the capital of France?';

const result = await generateText({
  model,
  prompt,
});

console.log(result.text);
