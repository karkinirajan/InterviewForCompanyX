import type { Metadata } from "next";
import { QuestionBank } from "@/components/technical-round/QuestionBank";
export const metadata: Metadata = { title: "Technical round: theory" };
export default function TheoryPage() { return <div className="layout"><main className="main" id="main"><QuestionBank mode="theory" /></main></div>; }
