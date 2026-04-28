"use client";
import { useEffect } from "react";
import type { ChatContext } from "@/types";
import { useChat } from "@/hooks/useChat";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";

interface Props {
  context: ChatContext;
  onClose?: () => void;
}

export default function ChatSidebar({ context, onClose }: Props) {
  const { messages, isStreaming, sendMessage } = useChat();

  // Kick off the guided tour on first mount
  useEffect(() => {
    sendMessage(null, context);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSend(text: string) {
    sendMessage(text, { ...context, messages });
  }

  function handleHint() {
    sendMessage("Give me a hint for where I am right now.", { ...context, messages });
  }

  return (
    <div
      className="flex flex-col h-full border-l"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b flex-shrink-0"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="font-semibold text-sm" style={{ color: "var(--foreground)" }}>AI Tutor</span>
        </div>
        {onClose && (
          <button onClick={onClose} className="text-lg leading-none hover:text-red-400 transition-colors" style={{ color: "var(--muted)" }}>×</button>
        )}
      </div>

      <ChatMessages messages={messages} isStreaming={isStreaming} />
      <ChatInput onSend={handleSend} disabled={isStreaming} onHint={handleHint} />
    </div>
  );
}
