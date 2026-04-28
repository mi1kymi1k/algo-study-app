# AlgoStudy

An AI-powered algorithm study app that walks you through computer science concepts using an interactive, Socratic tutoring approach. Built for understanding — not memorization.

---

## What It Does

AlgoStudy is a web app designed to help you deeply understand algorithm concepts through guided, conversational learning. Instead of passively reading notes or watching videos, you have a back-and-forth with an AI tutor (powered by Claude) that:

- **Initiates the lesson itself** — when you open a problem, the AI starts talking to you immediately, no prompting needed
- **Asks you questions first** — it checks what you already know before explaining anything
- **Guides you step by step** — walks through Intro → Key Concepts → Worked Example → Similar Problems → Summary
- **Stays context-aware** — the AI always knows which problem you're on, which step you're at, and what you've already covered
- **Answers your questions** — you can ask anything at any point and it responds in context
- **References your textbook** — upload a course PDF and the AI will draw from it when answering questions

There is no code writing or implementation — this app is purely about **understanding how algorithms work**.

---

## Topics Covered

The app ships with **17 pre-built problems** across 6 categories:

| Category | Problems |
|----------|----------|
| **Sorting** | Merge Sort, Quick Sort |
| **Searching** | Binary Search |
| **Graphs** | BFS, DFS, Dijkstra's Algorithm |
| **Trees** | Binary Search Tree |
| **Dynamic Programming** | Fibonacci (Memoization vs Tabulation), 0/1 Knapsack, Longest Common Subsequence, Coin Change |
| **Recursion** | Tower of Hanoi, Master Theorem |
| **NP-Complete** | P vs NP, Traveling Salesman Problem, 3-SAT, Vertex Cover |

Each problem has 5 structured steps:
1. **Introduction** — problem statement and example
2. **Key Concepts** — the core ideas explained with diagrams
3. **Worked Example** — step-by-step trace through a concrete input
4. **Similar Problems** — related problems that share the same pattern (with links)
5. **Summary** — complexity table and key takeaways

---

## How the AI Works

When you click a problem, the AI tutor starts a guided tour automatically. Here's what happens under the hood:

1. The frontend detects that the chat is empty and sends an **initiation request** to the backend (no user message needed)
2. The backend builds a **system prompt** containing:
   - The full problem content for all 5 steps (as a reference, not recited verbatim)
   - Your current position in the walkthrough (which step you're on)
   - Which steps you've already completed
   - Any relevant excerpts from your uploaded textbook
3. Claude responds in a **Socratic style** — it asks a warm-up question to gauge your existing knowledge, then progressively reveals concepts based on your answers
4. The response **streams back token by token**, so you see the answer appear in real time
5. You can ask follow-up questions freely at any point — the AI keeps the full conversation history in context

The AI model used is `claude-sonnet-4-6`.

---

## Textbook Upload

You can upload a PDF of your course textbook from the header button on the home page. When you do:

1. The PDF is sent to the server and parsed with `pdf-parse`
2. The text is split into ~600-character chunks at sentence boundaries
3. Chunks are saved to `data/textbook.json`
4. When you ask a question, the backend scores all chunks against the current problem's title and tags, selects the top 5 most relevant, and includes them in the AI's system prompt

This means the AI can give answers grounded in your actual course material.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| AI | [Anthropic Claude API](https://docs.anthropic.com/) (`@anthropic-ai/sdk`) |
| PDF Parsing | `pdf-parse` |
| Markdown Rendering | `react-markdown` + `remark-gfm` |
| Data Storage | Local JSON files (no database) |

---

## Project Structure

```
algo-study-app/
├── .env.local                          # Your API key (not committed)
├── data/
│   ├── problems.json                   # All 17 seed problems with full content
│   └── textbook.json                   # Extracted textbook chunks (written at runtime)
└── src/
    ├── types/index.ts                  # All shared TypeScript types
    ├── lib/
    │   ├── claude.ts                   # Anthropic client + system prompt builder
    │   ├── problems.ts                 # Read problems.json from the filesystem
    │   ├── textbook.ts                 # Chunk text, keyword scoring, read/write store
    │   ├── pdf.ts                      # PDF text extraction
    │   └── categoryColors.ts           # Tailwind color map per category
    ├── hooks/
    │   ├── useWalkthrough.ts           # Step navigation state
    │   └── useChat.ts                  # Streaming fetch + message state
    ├── app/
    │   ├── page.tsx                    # Home page (problem library grid)
    │   ├── problems/[id]/page.tsx      # Walkthrough page
    │   └── api/
    │       ├── chat/route.ts           # POST — streaming Claude response
    │       └── textbook/route.ts       # POST — PDF upload and extraction
    └── components/
        ├── library/
        │   ├── HomeHeader.tsx          # Nav bar with textbook upload button
        │   ├── ProblemCard.tsx         # Individual problem card
        │   ├── CategoryFilter.tsx      # Pill filter bar
        │   └── ProblemGrid.tsx         # Responsive card grid
        ├── walkthrough/
        │   ├── WalkthroughShell.tsx    # Main layout: step panel + chat sidebar
        │   ├── StepNav.tsx             # 5-node progress stepper
        │   ├── StepContent.tsx         # Renders the active step
        │   └── steps/
        │       └── SimilarStep.tsx     # Related problems with linked cards
        ├── chat/
        │   ├── ChatSidebar.tsx         # Full sidebar, kicks off guided tour on mount
        │   ├── ChatMessages.tsx        # Scrollable message list
        │   ├── ChatMessage.tsx         # Individual message bubble (markdown rendered)
        │   ├── ChatInput.tsx           # Textarea + hint button
        │   └── TypingIndicator.tsx     # Animated dots while AI streams
        └── upload/
            └── TextbookUpload.tsx      # Drag-and-drop PDF upload modal
```

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- An Anthropic API key ([get one at console.anthropic.com](https://console.anthropic.com))

### Setup

**1. Install dependencies**
```bash
npm install
```

**2. Add your API key**

Open `.env.local` and add your key:
```
ANTHROPIC_API_KEY=sk-ant-...your key here...
```

**3. Start the development server**
```bash
npm run dev
```

The app will be running at **http://localhost:3000**.

### Production Build

```bash
npm run build
npm start
```

---

## Adding New Problems

Problems live in [`data/problems.json`](data/problems.json). Each entry follows this structure:

```json
{
  "id": "unique-kebab-case-id",
  "title": "Human Readable Title",
  "category": "Sorting",
  "difficulty": "Medium",
  "tags": ["keyword1", "keyword2"],
  "summary": "One-line description for the library card.",
  "complexity": {
    "time": "O(n log n)",
    "space": "O(n)",
    "explanation": "Why these complexities hold."
  },
  "steps": [
    { "id": "intro",    "title": "Introduction",    "content": "Markdown content..." },
    { "id": "concepts", "title": "Key Concepts",    "content": "Markdown content..." },
    { "id": "example",  "title": "Worked Example",  "content": "Markdown content..." },
    { "id": "similar",  "title": "Similar Problems", "content": "Intro text...", "similarProblems": ["other-problem-id"] },
    { "id": "summary",  "title": "Summary",          "content": "Markdown content..." }
  ]
}
```

Valid `category` values: `"Sorting"`, `"Searching"`, `"Graphs"`, `"Trees"`, `"Dynamic Programming"`, `"Recursion"`, `"NP-Complete"`

All `content` fields support full GitHub-Flavored Markdown including code blocks, tables, and bold text.

---

## How Streaming Works

The chat uses the Anthropic SDK's streaming API. When you send a message:

1. The frontend `POST`s to `/api/chat` with the conversation history and context
2. The server calls `anthropic.messages.stream(...)` and pipes back a `ReadableStream`
3. The frontend reads chunks via `response.body.getReader()` and appends each token to the last message in React state
4. The UI re-renders on each chunk, giving the live typewriter effect

Long explanations appear progressively rather than making you wait for the full response.

---

## Notes

- `data/textbook.json` is written at runtime — add it to `.gitignore` if sharing the repo (it can be large)
- The app has no authentication or database — it's a local study tool
- Textbook context is limited to the top 5 most relevant chunks per query to keep prompts efficient
- The AI does not reveal full answers unprompted — it guides with hints and questions first, switching to free Q&A mode once you've worked through the intro
