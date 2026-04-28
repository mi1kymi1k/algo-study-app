"use client";
import { useState } from "react";
import type { Problem } from "@/types";
import { useWalkthrough } from "@/hooks/useWalkthrough";
import StepNav from "./StepNav";
import StepContent from "./StepContent";
import ChatSidebar from "@/components/chat/ChatSidebar";
import { categoryColors, difficultyColors } from "@/lib/categoryColors";
import Link from "next/link";

interface Props {
  problem: Problem;
  allProblems: Problem[];
}

export default function WalkthroughShell({ problem, allProblems }: Props) {
  const walk = useWalkthrough(problem.steps);
  const [chatOpen, setChatOpen] = useState(true);

  const cat = categoryColors[problem.category];
  const diff = difficultyColors[problem.difficulty];

  const chatContext = {
    problemId: problem.id,
    problemTitle: problem.title,
    category: problem.category,
    difficulty: problem.difficulty,
    currentStep: walk.currentStep.id,
    completedSteps: walk.completedSteps,
    messages: [],
  };

  return (
    <div className="flex flex-col h-screen" style={{ background: "var(--background)" }}>
      {/* Top bar */}
      <header
        className="flex items-center gap-3 px-4 py-3 border-b flex-shrink-0 flex-wrap gap-y-2"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <Link
          href="/"
          className="flex items-center gap-1.5 text-sm font-medium hover:text-purple-400 transition-colors mr-2"
          style={{ color: "var(--muted)" }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <span className="hidden sm:inline">Library</span>
        </Link>

        <h1 className="font-bold text-base flex-1 min-w-0 truncate" style={{ color: "var(--foreground)" }}>
          {problem.title}
        </h1>

        <div className="flex items-center gap-2 flex-shrink-0">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${cat.bg} ${cat.text} ${cat.border}`}>
            {problem.category}
          </span>
          <span className={`text-xs px-2 py-0.5 rounded-full ${diff.bg} ${diff.text}`}>
            {problem.difficulty}
          </span>
          <button
            onClick={() => setChatOpen((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
              chatOpen ? "bg-purple-700 text-white border-purple-600" : "hover:border-purple-600 hover:text-purple-400"
            }`}
            style={!chatOpen ? { borderColor: "var(--border)", color: "var(--muted)" } : undefined}
          >
            💬 AI Tutor
          </button>
        </div>
      </header>

      {/* Step nav */}
      <div
        className="px-4 py-2 border-b flex-shrink-0"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <StepNav
          steps={problem.steps}
          currentIndex={walk.currentIndex}
          completedSteps={walk.completedSteps}
          onGoTo={walk.goToStep}
        />
      </div>

      {/* Main content area */}
      <div className="flex flex-1 min-h-0">
        {/* Step content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
              {walk.currentStep.title}
            </h2>
            <StepContent step={walk.currentStep} allProblems={allProblems} />
          </div>

          {/* Prev/Next */}
          <div className="max-w-2xl mx-auto mt-8 flex items-center justify-between pt-6 border-t" style={{ borderColor: "var(--border)" }}>
            <button
              onClick={walk.prevStep}
              disabled={walk.isFirst}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-all hover:border-purple-600 hover:text-purple-400 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ borderColor: "var(--border)", color: "var(--muted)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              Previous
            </button>

            {!walk.isLast ? (
              <button
                onClick={walk.nextStep}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-700 hover:bg-purple-600 text-white text-sm font-medium transition-all"
              >
                Next
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            ) : (
              <Link
                href="/"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-700 hover:bg-green-600 text-white text-sm font-medium transition-all"
              >
                ✓ Complete — Back to Library
              </Link>
            )}
          </div>
        </div>

        {/* Chat sidebar */}
        {chatOpen && (
          <div className="w-80 xl:w-96 flex-shrink-0 border-l hidden md:flex flex-col" style={{ borderColor: "var(--border)" }}>
            <ChatSidebar context={chatContext} onClose={() => setChatOpen(false)} />
          </div>
        )}
      </div>

      {/* Mobile floating chat button */}
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          className="fixed bottom-6 right-6 md:hidden w-14 h-14 rounded-full bg-purple-700 hover:bg-purple-600 shadow-lg flex items-center justify-center text-2xl transition-all"
        >
          💬
        </button>
      )}

      {/* Mobile chat overlay */}
      {chatOpen && (
        <div className="fixed inset-0 z-40 md:hidden flex flex-col" style={{ background: "var(--background)" }}>
          <ChatSidebar context={chatContext} onClose={() => setChatOpen(false)} />
        </div>
      )}
    </div>
  );
}
