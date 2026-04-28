import { getProblems } from "@/lib/problems";
import ProblemGrid from "@/components/library/ProblemGrid";
import HomeHeader from "@/components/library/HomeHeader";

export default function Home() {
  const problems = getProblems();

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <HomeHeader />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
            Problem Library
          </h1>
          <p style={{ color: "var(--muted)" }}>
            {problems.length} problems across 6 topics — click any card to start an AI-guided walkthrough.
          </p>
        </div>
        <ProblemGrid problems={problems} />
      </main>
    </div>
  );
}
