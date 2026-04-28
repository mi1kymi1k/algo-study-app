"use client";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ProblemStep, Problem } from "@/types";
import { categoryColors, difficultyColors } from "@/lib/categoryColors";

interface Props {
  step: ProblemStep;
  allProblems: Problem[];
}

export default function SimilarStep({ step, allProblems }: Props) {
  const similar = (step.similarProblems ?? [])
    .map((id) => allProblems.find((p) => p.id === id))
    .filter(Boolean) as Problem[];

  return (
    <div className="space-y-4">
      <div className="prose max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{step.content}</ReactMarkdown>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
        {similar.map((p) => {
          const cat = categoryColors[p.category];
          const diff = difficultyColors[p.difficulty];
          return (
            <Link
              key={p.id}
              href={`/problems/${p.id}`}
              className="block rounded-xl border p-4 transition-all hover:border-purple-600 hover:shadow-md group"
              style={{ background: "var(--surface-2)", borderColor: "var(--border)" }}
            >
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${cat.bg} ${cat.text} ${cat.border}`}>
                  {p.category}
                </span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${diff.bg} ${diff.text}`}>
                  {p.difficulty}
                </span>
              </div>
              <p className="font-semibold text-sm group-hover:text-purple-400 transition-colors" style={{ color: "var(--foreground)" }}>
                {p.title}
              </p>
              <p className="text-xs mt-1 leading-relaxed" style={{ color: "var(--muted)" }}>{p.summary}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
