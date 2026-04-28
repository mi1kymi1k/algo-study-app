import fs from "fs";
import path from "path";
import type { Problem } from "@/types";

const dataPath = path.join(process.cwd(), "data", "problems.json");

export function getProblems(): Problem[] {
  const raw = fs.readFileSync(dataPath, "utf-8");
  return JSON.parse(raw) as Problem[];
}

export function getProblemById(id: string): Problem | undefined {
  return getProblems().find((p) => p.id === id);
}
