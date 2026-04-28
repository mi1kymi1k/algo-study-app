"use client";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ChatMessage as ChatMessageType } from "@/types";

export default function ChatMessage({ message }: { message: ChatMessageType }) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div
          className="max-w-[85%] rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm"
          style={{ background: "var(--accent)", color: "white" }}
        >
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start">
      <div className="max-w-[92%]">
        <div className="flex items-center gap-1.5 mb-1.5">
          <span className="text-xs font-semibold text-purple-400">AI Tutor</span>
        </div>
        <div
          className="prose text-sm rounded-2xl rounded-tl-sm px-4 py-3"
          style={{ background: "var(--surface-2)" }}
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {message.content || "​"}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
