"use client";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ProblemStep, Problem } from "@/types";
import SimilarStep from "./steps/SimilarStep";

interface Props {
  step: ProblemStep;
  allProblems: Problem[];
}

export default function StepContent({ step, allProblems }: Props) {
  if (step.id === "similar") {
    return <SimilarStep step={step} allProblems={allProblems} />;
  }

  return (
    <div className="prose max-w-none">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{step.content}</ReactMarkdown>
    </div>
  );
}
