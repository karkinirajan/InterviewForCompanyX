"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import theory from "@/data/technical-theory.json";
import { problems } from "@/data/technical-problems";

type Item = { id: string; question: string; topic: string; answer: string; source?: string; lesson?: string; language?: string; code?: string; complexity?: string };
const theoryItems: Item[] = theory.map((item, i) => ({ ...item, id: `theory-${i + 1}` }));
const problemItems: Item[] = problems.map((p, i) => ({ id: `problem-${i + 1}`, question: p.title, topic: p.topic, language: p.language, answer: `${p.prompt}\n\nApproach: ${p.steps}`, code: p.code, complexity: p.complexity }));
const plainText = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*|`/g, "");

function Card({ item, problem }: { item: Item; problem: boolean }) {
  const [state, setState] = useState<"closed" | "confirm" | "open">("closed");
  return <article className="round-card" id={item.id}>
    <div className="round-meta">{item.topic}{item.language ? ` · ${item.language}` : ""} · <a href={`#${item.id}`}>#{item.id}</a></div>
    <h3>{item.question}</h3>
    {problem && <p>{item.answer.split("\n\n")[0]}</p>}
    {state === "closed" && <button className="btn btn-primary" type="button" onClick={() => setState("confirm")}>Show answer</button>}
    {state === "confirm" && <div className="round-confirm" role="group" aria-label={`Confirm showing answer for ${item.question}`}>
      <span>Are you sure you want to reveal the answer?</span>
      <button className="btn btn-primary" type="button" onClick={() => setState("open")}>Yes, show answer</button>
      <button className="btn" type="button" onClick={() => setState("closed")}>Cancel</button>
    </div>}
    {state === "open" && <div className="round-answer">
      <p className="round-answer-text">{plainText(problem ? item.answer.split("\n\n").slice(1).join("\n\n") : item.answer)}</p>
      {item.code && <pre><code>{item.code}</code></pre>}
      {item.complexity && <p><strong>Complexity:</strong> {item.complexity}</p>}
      {item.lesson && <p><Link href={item.lesson}>Read the full lesson: {item.source}</Link></p>}
      <button className="btn" type="button" onClick={() => setState("closed")}>Hide answer</button>
    </div>}
  </article>;
}

export function QuestionBank({ mode }: { mode: "theory" | "problems" }) {
  const items = mode === "theory" ? theoryItems : problemItems;
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("All topics");
  const [language, setLanguage] = useState("All languages");
  const topics = useMemo(() => [...new Set(items.map((item) => item.topic))].sort(), [items]);
  const visible = items.filter((item) => (topic === "All topics" || item.topic === topic) && (language === "All languages" || item.language === language) && `${item.question} ${item.topic}`.toLowerCase().includes(query.toLowerCase().trim()));
  return <>
    <header className="stage-hero"><div className="stage-kicker">Technical round · {mode === "theory" ? "Theory" : "Problems"}</div>
      <h1>{mode === "theory" ? "Theory questions" : "Coding problems"}</h1>
      <p className="hero-lede">Practise answering first. Each answer takes two clicks to reveal, so you can test your recall without spoilers.</p>
      <nav className="round-tabs" aria-label="Technical round sections"><Link href="/technical-round/theory" aria-current={mode === "theory" ? "page" : undefined}>Theory</Link><Link href="/technical-round/problems" aria-current={mode === "problems" ? "page" : undefined}>Problems</Link></nav>
    </header>
    {mode === "problems" && <section className="round-roadmap" aria-labelledby="round-roadmap-title">
      <h2 id="round-roadmap-title">Practice by pattern</h2>
      <p>Start with arrays, then work through these patterns toward trees. Select a topic to filter the problems.</p>
      <div className="round-roadmap-grid">{["Arrays & hashing", "Two pointers", "Stack", "Linked list", "Binary search", "Sliding window", "Trees"].map((name) => <button key={name} type="button" className="round-topic" aria-pressed={topic === name} onClick={() => setTopic(topic === name ? "All topics" : name)}><strong>{name}</strong><span>{items.filter((item) => item.topic === name).length} problems</span></button>)}</div>
    </section>}
    <div className="round-filters">
      <label>Search questions<input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by question or topic" /></label>
      <label>Topic<select value={topic} onChange={(e) => setTopic(e.target.value)}><option>All topics</option>{topics.map((t) => <option key={t}>{t}</option>)}</select></label>
      {mode === "problems" && <label>Language<select value={language} onChange={(e) => setLanguage(e.target.value)}><option>All languages</option><option>Python</option><option>TypeScript</option></select></label>}
    </div>
    <p role="status">Showing {visible.length} of {items.length} questions</p>
    <div className="round-list">{visible.map((item) => <Card key={item.id} item={item} problem={mode === "problems"} />)}</div>
    {!visible.length && <p>No questions match these filters.</p>}
  </>;
}
