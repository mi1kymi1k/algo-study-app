"use client";
import { useState, useCallback } from "react";
import type { ChatMessage, ChatContext } from "@/types";

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);

  const sendMessage = useCallback(async (text: string | null, context: ChatContext) => {
    const userMessages: ChatMessage[] = text
      ? [...messages, { role: "user", content: text }]
      : messages;

    if (text) setMessages(userMessages);

    setIsStreaming(true);
    setMessages((prev) => [...(text ? userMessages : prev), { role: "assistant", content: "" }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: userMessages,
          context: { ...context, initiate: !text },
        }),
      });

      if (!res.ok || !res.body) throw new Error("Stream failed");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let fullContent = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        fullContent += chunk;
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: "assistant", content: fullContent };
          return updated;
        });
      }
    } catch (err) {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          content: "Sorry, something went wrong. Please try again.",
        };
        return updated;
      });
    } finally {
      setIsStreaming(false);
    }
  }, [messages]);

  function clearMessages() {
    setMessages([]);
  }

  return { messages, isStreaming, sendMessage, clearMessages };
}
