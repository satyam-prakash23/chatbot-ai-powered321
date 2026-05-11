import { google } from "@ai-sdk/google";
import { streamText } from "ai";

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    // Changed "gemini-1.5-flash" to "models/gemini-1.5-flash-latest"
    model: google("models/gemini-1.5-flash-latest"), 
    messages: messages.map((m: any) => ({
      role: m.role,
      content: m.content || m.parts?.[0]?.text || "",
    })),
  });

  return result.toTextStreamResponse();
}