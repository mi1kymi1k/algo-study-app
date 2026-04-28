"use client";
import { useState } from "react";
import type { ProblemStep } from "@/types";

const STEP_ORDER: ProblemStep["id"][] = ["intro", "concepts", "example", "similar", "summary"];

export function useWalkthrough(steps: ProblemStep[]) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());

  const currentStep = steps[currentIndex];

  function goToStep(index: number) {
    setCurrentIndex(Math.max(0, Math.min(index, steps.length - 1)));
  }

  function nextStep() {
    if (currentIndex < steps.length - 1) {
      setCompletedSteps((prev) => new Set([...prev, currentStep.id]));
      setCurrentIndex((i) => i + 1);
    }
  }

  function prevStep() {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1);
  }

  function markCurrentComplete() {
    setCompletedSteps((prev) => new Set([...prev, currentStep.id]));
  }

  function advanceToStep(stepId: ProblemStep["id"]) {
    const idx = steps.findIndex((s) => s.id === stepId);
    if (idx > currentIndex) {
      setCompletedSteps((prev) => new Set([...prev, currentStep.id]));
      setCurrentIndex(idx);
    }
  }

  return {
    currentStep,
    currentIndex,
    completedSteps: [...completedSteps],
    stepOrder: STEP_ORDER,
    goToStep,
    nextStep,
    prevStep,
    markCurrentComplete,
    advanceToStep,
    isFirst: currentIndex === 0,
    isLast: currentIndex === steps.length - 1,
  };
}
