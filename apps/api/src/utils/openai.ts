import { OpenAIClient } from "@anvia/openai";

export const openaiClient = new OpenAIClient({
  baseUrl: process.env.OPENROUTER_BASE_URL,
  apiKey: process.env.OPENROUTER_API_KEY,
});

export function getModel(model: string = "gpt-5.4-mini") {
  return openaiClient.completionModel(model);
}
