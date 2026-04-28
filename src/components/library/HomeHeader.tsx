"use client";
import { useState, useEffect } from "react";
import TextbookUpload from "@/components/upload/TextbookUpload";

export default function HomeHeader() {
  const [showUpload, setShowUpload] = useState(false);
  const [textbookLoaded, setTextbookLoaded] = useState(false);
  const [textbookFilename, setTextbookFilename] = useState("");

  useEffect(() => {
    setTextbookLoaded(localStorage.getItem("textbookLoaded") === "true");
    setTextbookFilename(localStorage.getItem("textbookFilename") ?? "");
  }, []);

  function handleUploadClose() {
    setShowUpload(false);
    setTextbookLoaded(localStorage.getItem("textbookLoaded") === "true");
    setTextbookFilename(localStorage.getItem("textbookFilename") ?? "");
  }

  return (
    <>
      <header
        className="border-b px-4 py-3 flex items-center justify-between"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <div className="flex items-center gap-2">
          <span className="text-xl font-black tracking-tight text-purple-400">Algo</span>
          <span className="text-xl font-black tracking-tight" style={{ color: "var(--foreground)" }}>Study</span>
        </div>
        <button
          onClick={() => setShowUpload(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-all hover:border-purple-600 hover:text-purple-400"
          style={{ borderColor: "var(--border)", color: "var(--muted)" }}
        >
          {textbookLoaded ? (
            <>
              <span className="text-green-400">📚</span>
              <span className="text-green-400 hidden sm:inline">{textbookFilename || "Textbook loaded"}</span>
              <span className="text-xs text-green-500 hidden sm:inline">· Update</span>
            </>
          ) : (
            <>
              <span>📄</span>
              <span>Upload Textbook</span>
            </>
          )}
        </button>
      </header>
      {showUpload && <TextbookUpload onClose={handleUploadClose} />}
    </>
  );
}
