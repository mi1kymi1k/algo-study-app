export type Category =
  | "Sorting"
  | "Searching"
  | "Graphs"
  | "Trees"
  | "Dynamic Programming"
  | "Recursion"
  | "NP-Complete";

export interface ComplexityInfo {
  time: string;
  space: string;
  explanation: string;
}

export interface ProblemStep {
  id: "intro" | "concepts" | "example" | "similar" | "summary";
  title: string;
  content: string;
  similarProblems?: string[];
}

export interface Problem {
  id: string;
  title: string;
  category: Category;
  difficulty: "Easy" | "Medium" | "Hard";
  tags: string[];
  summary: string;
  steps: ProblemStep[];
  complexity: ComplexityInfo;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatContext {
  problemId: string;
  problemTitle: string;
  category: string;
  difficulty: string;
  currentStep: ProblemStep["id"];
  completedSteps: string[];
  messages: ChatMessage[];
  initiate?: boolean;
}

export interface TextbookChunk {
  index: number;
  text: string;
}

export interface TextbookStore {
  filename: string;
  uploadedAt: string;
  chunks: TextbookChunk[];
}
