import type { Category } from "@/types";

export const categoryColors: Record<Category, { bg: string; text: string; border: string }> = {
  Sorting:               { bg: "bg-blue-900/40",   text: "text-blue-300",   border: "border-blue-700/50" },
  Searching:             { bg: "bg-cyan-900/40",    text: "text-cyan-300",   border: "border-cyan-700/50" },
  Graphs:                { bg: "bg-green-900/40",   text: "text-green-300",  border: "border-green-700/50" },
  Trees:                 { bg: "bg-emerald-900/40", text: "text-emerald-300",border: "border-emerald-700/50" },
  "Dynamic Programming": { bg: "bg-orange-900/40",  text: "text-orange-300", border: "border-orange-700/50" },
  Recursion:             { bg: "bg-yellow-900/40",  text: "text-yellow-300", border: "border-yellow-700/50" },
  "NP-Complete":         { bg: "bg-red-900/40",     text: "text-red-300",    border: "border-red-700/50" },
};

export const difficultyColors = {
  Easy:   { text: "text-green-400", bg: "bg-green-900/30" },
  Medium: { text: "text-yellow-400", bg: "bg-yellow-900/30" },
  Hard:   { text: "text-red-400", bg: "bg-red-900/30" },
};
