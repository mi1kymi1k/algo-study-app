"use client";
import { useState } from "react";
import type { Problem, Category } from "@/types";
import ProblemCard from "./ProblemCard";
import CategoryFilter from "./CategoryFilter";

export default function ProblemGrid({ problems }: { problems: Problem[] }) {
  const [filter, setFilter] = useState<"All" | Category>("All");

  const visible = filter === "All" ? problems : problems.filter((p) => p.category === filter);

  return (
    <div className="space-y-6">
      <CategoryFilter onFilter={(f) => setFilter(f as "All" | Category)} />
      {visible.length === 0 ? (
        <p className="text-center py-16" style={{ color: "var(--muted)" }}>
          No problems in this category yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visible.map((p) => (
            <ProblemCard key={p.id} problem={p} />
          ))}
        </div>
      )}
    </div>
  );
}
