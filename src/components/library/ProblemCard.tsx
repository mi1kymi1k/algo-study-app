"use client";
import Link from "next/link";
import type { Problem } from "@/types";
import { categoryColors, difficultyColors } from "@/lib/categoryColors";

export default function ProblemCard({ problem }: { problem: Problem }) {
  const cat = categoryColors[problem.category];
  const diff = difficultyColors[problem.difficulty];

  return (
    <Link href={`/problems/${problem.id}`} className="block group">
      <div
        className="rounded-xl border p-5 h-full flex flex-col gap-3 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-900/20"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${cat.bg} ${cat.text} ${cat.border}`}>
            {problem.category}
          </span>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${diff.bg} ${diff.text}`}>
            {problem.difficulty}
          </span>
        </div>

        <div>
          <h3 className="font-bold text-base group-hover:text-purple-400 transition-colors" style={{ color: "var(--foreground)" }}>
            {problem.title}
          </h3>
          <p className="text-sm mt-1 leading-relaxed" style={{ color: "var(--muted)" }}>
            {problem.summary}
          </p>
        </div>

        <div className="mt-auto pt-2 flex items-center gap-1.5 text-xs font-medium text-purple-400 group-hover:gap-2.5 transition-all">
          <span>Start walkthrough</span>
          <span>→</span>
        </div>
      </div>
    </Link>
  );
}
