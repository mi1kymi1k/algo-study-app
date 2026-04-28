"use client";
import { useState, useRef } from "react";

export default function TextbookUpload({ onClose }: { onClose: () => void }) {
  const [status, setStatus] = useState<"idle" | "uploading" | "done" | "error">("idle");
  const [chunkCount, setChunkCount] = useState(0);
  const [filename, setFilename] = useState("");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function upload(file: File) {
    if (!file.name.endsWith(".pdf")) {
      setStatus("error");
      return;
    }
    setFilename(file.name);
    setStatus("uploading");
    const form = new FormData();
    form.append("file", file);
    try {
      const res = await fetch("/api/textbook", { method: "POST", body: form });
      const data = await res.json();
      if (data.success) {
        setChunkCount(data.chunkCount);
        setStatus("done");
        localStorage.setItem("textbookLoaded", "true");
        localStorage.setItem("textbookFilename", file.name);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.7)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-md rounded-2xl border p-6 shadow-2xl"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-lg" style={{ color: "var(--foreground)" }}>Upload Textbook</h2>
          <button onClick={onClose} className="text-2xl leading-none hover:text-red-400 transition-colors" style={{ color: "var(--muted)" }}>×</button>
        </div>

        {status === "done" ? (
          <div className="text-center space-y-3 py-4">
            <div className="text-4xl">📚</div>
            <p className="font-semibold text-green-400">{filename} loaded</p>
            <p style={{ color: "var(--muted)" }}>{chunkCount} chunks extracted</p>
            <p className="text-sm" style={{ color: "var(--muted)" }}>
              The AI tutor will now reference your textbook when answering questions.
            </p>
            <button
              onClick={onClose}
              className="mt-2 px-6 py-2 rounded-lg bg-purple-700 hover:bg-purple-600 text-white font-medium transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if (f) upload(f); }}
              onClick={() => inputRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all ${
                dragging ? "border-purple-500 bg-purple-900/20" : "hover:border-purple-700"
              }`}
              style={{ borderColor: dragging ? undefined : "var(--border)" }}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f); }}
              />
              <div className="text-4xl mb-3">📄</div>
              {status === "uploading" ? (
                <p className="font-medium text-purple-400">Extracting text from {filename}...</p>
              ) : (
                <>
                  <p className="font-medium" style={{ color: "var(--foreground)" }}>Drop PDF here</p>
                  <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>or click to browse files</p>
                </>
              )}
            </div>
            {status === "error" && (
              <p className="mt-3 text-sm text-red-400 text-center">Upload failed. Make sure the file is a valid PDF.</p>
            )}
            <p className="text-xs mt-4 text-center" style={{ color: "var(--muted)" }}>
              The AI will use this to answer questions about your course material.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
