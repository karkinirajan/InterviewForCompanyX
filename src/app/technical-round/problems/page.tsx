import type { Metadata } from "next";
import { QuestionBank } from "@/components/technical-round/QuestionBank";
export const metadata: Metadata = { title: "Technical round: problems" };
export default function ProblemsPage() { return <div className="layout"><main className="main" id="main"><QuestionBank mode="problems" /></main></div>; }
