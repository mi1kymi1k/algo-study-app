import { NextRequest } from "next/server";
import { anthropic, buildSystemPrompt } from "@/lib/claude";
import { loadTextbookStore, getRelevantChunks } from "@/lib/textbook";
import { getProblemById } from "@/lib/problems";
import type { ChatContext } from "@/types";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as { messages: { role: string; content: string }[]; context: ChatContext };
    const { messages, context } = body;

    const problem = getProblemById(context.problemId);
    if (!problem) return new Response("Problem not found", { status: 404 });

    const stepsContent: Record<string, string> = {};
    for (const step of problem.steps) {
      stepsContent[step.id] = step.content;
    }

    const textbookStore = loadTextbookStore();
    const query = `${problem.title} ${problem.tags.join(" ")}`;
    const relevantChunks = getRelevantChunks(query, 5);
    const storeForPrompt = { ...textbookStore, chunks: relevantChunks };

    const systemPrompt = buildSystemPrompt(context, storeForPrompt, stepsContent);

    const apiMessages = context.initiate
      ? [{ role: "user" as const, content: `[System: Begin the guided walkthrough for ${problem.title}. Introduce yourself and start the tour.]` }]
      : messages.map((m) => ({ role: m.role as "user" | "assistant", content: m.content }));

    const stream = anthropic.messages.stream({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      system: systemPrompt,
      messages: apiMessages,
    });

    const encoder = new TextEncoder();
    const readableStream = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          if (
            chunk.type === "content_block_delta" &&
            chunk.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(chunk.delta.text));
          }
        }
        controller.close();
      },
      cancel() {
        stream.abort();
      },
    });

    return new Response(readableStream, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch (err) {
    console.error("Chat error:", err);
    return new Response("Internal server error", { status: 500 });
  }
}
