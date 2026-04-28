"use client";
import { useState } from "react";
import type { Category } from "@/types";
import { categoryColors } from "@/lib/categoryColors";

const ALL = "All";
type Filter = typeof ALL | Category;

const categories: Category[] = [
  "Sorting", "Searching", "Graphs", "Trees", "Dynamic Programming", "Recursion", "NP-Complete",
];

interface Props {
  onFilter: (category: Filter) => void;
}

export default function CategoryFilter({ onFilter }: Props) {
  const [active, setActive] = useState<Filter>(ALL);

  function select(cat: Filter) {
    setActive(cat);
    onFilter(cat);
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => select(ALL)}
        className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
          active === ALL
            ? "bg-purple-700 text-white border-purple-600"
            : "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)] hover:border-purple-700"
        }`}
      >
        All
      </button>
      {categories.map((cat) => {
        const c = categoryColors[cat];
        const isActive = active === cat;
        return (
          <button
            key={cat}
            onClick={() => select(cat)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
              isActive
                ? `${c.bg} ${c.text} ${c.border}`
                : "border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--border)]"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
