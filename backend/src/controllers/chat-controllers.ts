import { NextFunction, Request, Response } from "express";
import User from "../models/User";
import { getGeminiModel } from "../utils/ai-config";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type Source = { uri: string; title?: string };

// Gemini uses { role: "user" | "model", parts: [{ text }] }
const toGeminiHistory = (chats: ChatMessage[]) =>
  chats.map((c) => ({
    role: c.role === "assistant" ? "model" : "user",
    parts: [{ text: c.content }],
  }));

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const extractSources = (response: any): Source[] => {
  const chunks =
    response?.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
  const seen = new Set<string>();
  const sources: Source[] = [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  for (const ch of chunks as any[]) {
    const uri = ch?.web?.uri;
    const title = ch?.web?.title;
    if (uri && !seen.has(uri)) {
      seen.add(uri);
      sources.push({ uri, title });
    }
  }
  return sources;
};

export const generateChatCompletion = async (
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  const { message } = req.body;
  try {
    const user = await User.findById(res.locals.jwtData.id);
    if (!user) {
      return res
        .status(401)
        .json({ message: "User not registered or token malfunctioned" });
    }

    const previousChats: ChatMessage[] = user.chats.map((c) => ({
      role: c.role as "user" | "assistant",
      content: c.content as string,
    }));

    user.chats.push({ role: "user", content: message } as never);

    // Use Google Search grounding so the model can fetch real-time web info.
    const model = getGeminiModel({ grounding: true });
    const chat = model.startChat({
      history: toGeminiHistory(previousChats),
      generationConfig: {
        maxOutputTokens: 8192,
        temperature: 0.7,
      },
    });

    const result = await chat.sendMessage(message);
    const responseText = result.response.text();
    const sources = extractSources(result.response);

    user.chats.push({
      role: "assistant",
      content: responseText,
      sources,
    } as never);
    await user.save();

    return res.status(200).json({ chats: user.chats });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: "Something went wrong", cause: (error as Error).message });
  }
};

export const sendChatsToUser = async (
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  try {
    const user = await User.findById(res.locals.jwtData.id);
    if (!user) {
      return res
        .status(401)
        .json({ message: "User not registered or token malfunctioned" });
    }
    if (user._id.toString() !== res.locals.jwtData.id) {
      return res.status(401).json({ message: "Permissions didn't match" });
    }
    return res.status(200).json({ message: "OK", chats: user.chats });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: "ERROR", cause: (error as Error).message });
  }
};

export const deleteChats = async (
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  try {
    const user = await User.findById(res.locals.jwtData.id);
    if (!user) {
      return res
        .status(401)
        .json({ message: "User not registered or token malfunctioned" });
    }
    if (user._id.toString() !== res.locals.jwtData.id) {
      return res.status(401).json({ message: "Permissions didn't match" });
    }
    // @ts-ignore - mongoose subdoc array supports splice/empty assignment
    user.chats.splice(0, user.chats.length);
    await user.save();
    return res.status(200).json({ message: "OK" });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: "ERROR", cause: (error as Error).message });
  }
};
