import fs from "fs";
import path from "path";
import type { TextbookChunk, TextbookStore } from "@/types";

const storePath = path.join(process.cwd(), "data", "textbook.json");

export function loadTextbookStore(): TextbookStore {
  try {
    const raw = fs.readFileSync(storePath, "utf-8");
    return JSON.parse(raw) as TextbookStore;
  } catch {
    return { filename: "", uploadedAt: "", chunks: [] };
  }
}

export function saveTextbookStore(store: TextbookStore): void {
  fs.writeFileSync(storePath, JSON.stringify(store, null, 2), "utf-8");
}

export function chunkText(text: string, chunkSize = 600): TextbookChunk[] {
  const sentences = text.replace(/\s+/g, " ").split(/(?<=[.!?])\s+/);
  const chunks: TextbookChunk[] = [];
  let current = "";
  let index = 0;

  for (const sentence of sentences) {
    if ((current + " " + sentence).length > chunkSize && current.length > 0) {
      chunks.push({ index: index++, text: current.trim() });
      current = sentence;
    } else {
      current = current ? current + " " + sentence : sentence;
    }
  }
  if (current.trim()) chunks.push({ index: index, text: current.trim() });
  return chunks;
}

export function getRelevantChunks(query: string, topN = 5): TextbookChunk[] {
  const store = loadTextbookStore();
  if (!store.chunks.length) return [];

  const keywords = query.toLowerCase().split(/\W+/).filter((w) => w.length > 3);

  const scored = store.chunks.map((chunk) => {
    const text = chunk.text.toLowerCase();
    const score = keywords.reduce(
      (acc, kw) => acc + (text.includes(kw) ? 1 : 0),
      0
    );
    return { chunk, score };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topN)
    .map((s) => s.chunk);
}
