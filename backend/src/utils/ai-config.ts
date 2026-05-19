import { GoogleGenerativeAI } from "@google/generative-ai";

let cachedClient: GoogleGenerativeAI | null = null;

export const getGeminiClient = () => {
  if (!cachedClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not set in environment variables");
    }
    cachedClient = new GoogleGenerativeAI(apiKey);
  }
  return cachedClient;
};

const DEFAULT_MODEL = "gemini-2.5-flash";

// Gemini 2.0+ supports the lightweight { googleSearch: {} } tool.
// Older 1.x models need { googleSearchRetrieval: {...} } instead.
// We cast to `any` because the SDK type defs don't include googleSearch yet.
export const getGeminiModel = (options?: { grounding?: boolean }) => {
  const client = getGeminiClient();
  const modelName = process.env.GEMINI_MODEL || DEFAULT_MODEL;

  if (options?.grounding) {
    return client.getGenerativeModel({
      model: modelName,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      tools: [{ googleSearch: {} } as any],
    });
  }
  return client.getGenerativeModel({ model: modelName });
};
