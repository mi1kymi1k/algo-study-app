"use client";
import { useState, useRef } from "react";

interface Props {
  onSend: (text: string) => void;
  disabled: boolean;
  onHint: () => void;
}

export default function ChatInput({ onSend, disabled, onHint }: Props) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function submit() {
    const text = value.trim();
    if (!text || disabled) return;
    onSend(text);
    setValue("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  }

  return (
    <div className="p-3 border-t space-y-2" style={{ borderColor: "var(--border)" }}>
      <button
        onClick={onHint}
        disabled={disabled}
        className="w-full py-1.5 rounded-lg border text-xs font-medium transition-all hover:border-purple-600 hover:text-purple-400 disabled:opacity-40"
        style={{ borderColor: "var(--border)", color: "var(--muted)" }}
      >
        💡 Give me a hint
      </button>
      <div
        className="flex items-end gap-2 rounded-xl border px-3 py-2"
        style={{ background: "var(--surface-2)", borderColor: "var(--border)" }}
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            e.target.style.height = "auto";
            e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); }
          }}
          disabled={disabled}
          placeholder="Ask anything about this problem..."
          rows={1}
          className="flex-1 bg-transparent resize-none outline-none text-sm leading-relaxed disabled:opacity-50"
          style={{ color: "var(--foreground)", maxHeight: "120px" }}
        />
        <button
          onClick={submit}
          disabled={disabled || !value.trim()}
          className="flex-shrink-0 w-8 h-8 rounded-lg bg-purple-700 hover:bg-purple-600 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>
      <p className="text-xs text-center" style={{ color: "var(--muted)" }}>Enter to send · Shift+Enter for new line</p>
    </div>
  );
}
