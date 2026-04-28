import { notFound } from "next/navigation";
import { getProblemById, getProblems } from "@/lib/problems";
import WalkthroughShell from "@/components/walkthrough/WalkthroughShell";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProblemPage({ params }: Props) {
  const { id } = await params;
  const problem = getProblemById(id);
  if (!problem) notFound();

  const allProblems = getProblems();

  return <WalkthroughShell problem={problem} allProblems={allProblems} />;
}

export async function generateStaticParams() {
  return getProblems().map((p) => ({ id: p.id }));
}
