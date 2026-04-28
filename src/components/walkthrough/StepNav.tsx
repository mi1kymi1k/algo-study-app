"use client";
import type { ProblemStep } from "@/types";

interface Props {
  steps: ProblemStep[];
  currentIndex: number;
  completedSteps: string[];
  onGoTo: (index: number) => void;
}

export default function StepNav({ steps, currentIndex, completedSteps, onGoTo }: Props) {
  return (
    <div className="flex items-center gap-0 overflow-x-auto pb-1">
      {steps.map((step, i) => {
        const isActive = i === currentIndex;
        const isDone = completedSteps.includes(step.id);
        const isReachable = isDone || i <= currentIndex + 1;

        return (
          <div key={step.id} className="flex items-center">
            <button
              onClick={() => isReachable && onGoTo(i)}
              disabled={!isReachable}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                isActive
                  ? "bg-purple-700 text-white"
                  : isDone
                  ? "text-purple-400 hover:bg-purple-900/30"
                  : "disabled:opacity-40 disabled:cursor-not-allowed"
              }`}
              style={!isActive && !isDone ? { color: "var(--muted)" } : undefined}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  isActive ? "bg-white text-purple-700" : isDone ? "bg-purple-400 text-white" : "border"
                }`}
                style={!isActive && !isDone ? { borderColor: "var(--border)", color: "var(--muted)" } : undefined}
              >
                {isDone ? "✓" : i + 1}
              </span>
              <span className="hidden sm:inline">{step.title}</span>
            </button>
            {i < steps.length - 1 && (
              <span className="mx-1 text-xs" style={{ color: "var(--border)" }}>—</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
