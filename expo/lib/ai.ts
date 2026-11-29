import { generateObject as generateRorkObject } from '@rork-ai/toolkit-sdk';
import { z } from 'zod';

/**
 * Structured AI adapter for Alchemize.
 *
 * Use Rork AI Cloud through the toolkit already installed in this Expo project.
 * No custom proxy URL or provider API key is required in the app bundle.
 */
type ToolkitMessages = Parameters<typeof generateRorkObject>[0]['messages'];

export function generateObject<T extends z.ZodType>({
  messages,
  schema,
}: {
  messages: ToolkitMessages;
  schema: T;
}): Promise<z.infer<T>> {
  return generateRorkObject({ messages, schema });
}
