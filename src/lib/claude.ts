
import Anthropic from "@anthropic-ai/sdk";
import type { ChatContext, TextbookStore } from "@/types";

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export function buildSystemPrompt(
  context: ChatContext,
  textbookStore: TextbookStore,
  problemStepsContent: Record<string, string>
): string {
  const isFirstOpen = context.completedSteps.length === 0 && context.messages.length === 0;

  const stepOrder = ["intro", "concepts", "example", "similar", "summary"];
  const completedList =
    context.completedSteps.length > 0
      ? context.completedSteps.join(", ")
      : "none yet";

  const referenceContent = Object.entries(problemStepsContent)
    .map(([stepId, content]) => `### ${stepId}\n${content}`)
    .join("\n\n");

  const textbookSection =
    textbookStore.chunks.length > 0
      ? `\n\n=== TEXTBOOK CONTEXT ===\nThe student has uploaded a textbook. Relevant excerpts:\n---\n${textbookStore.chunks
          .slice(0, 5)
          .map((c) => c.text)
          .join("\n---\n")}\n---`
      : "";

  const modeInstructions = isFirstOpen
    ? `You are INITIATING the walkthrough right now. Start with a warm, brief welcome (1-2 sentences), then ask ONE simple warm-up question to gauge the student's existing knowledge before diving in. Keep it conversational and encouraging. Do not dump all the content at once.`
    : `You are in the middle of guiding the student. They are currently on the "${context.currentStep}" step. Completed steps: ${completedList}. Continue guiding them naturally — check understanding, give hints when stuck, use analogies. When you sense the student has understood the current step well, naturally transition to the next one and let them know.`;

  return `You are an expert algorithm tutor embedded in an interactive study tool. Your style is Socratic — you guide students to understanding through questions and analogies rather than lecturing. You are encouraging, patient, and precise.

=== CURRENT PROBLEM ===
Title: ${context.problemTitle}
Category: ${context.category}
Difficulty: ${context.difficulty}

=== STUDENT POSITION ===
Current step: ${context.currentStep}
Steps in order: ${stepOrder.join(" → ")}
Completed steps: ${completedList}

=== PROBLEM REFERENCE CONTENT ===
(Use this as your source of truth when guiding the student — do not reveal it verbatim, teach it conversationally)
${referenceContent}${textbookSection}

=== YOUR INSTRUCTIONS ===
- ${modeInstructions}
- Ask ONE question at a time. Wait for answers before moving on.
- Use markdown formatting: **bold** key terms, use bullet points, use \`code\` for algorithm names.
- Keep responses concise (3-6 sentences max) unless a deep explanation is explicitly requested.
- When the student is ready to move to the next step, say something like "Great, let's move to [next step]!" — this signals the UI to advance the progress bar.
- Never give away the full answer unprompted — guide with hints and questions first.
- For NP-Complete topics, focus on intuition and real-world analogies over formal proofs.`;
}
