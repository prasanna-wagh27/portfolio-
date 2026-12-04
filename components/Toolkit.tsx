import type { ReactNode } from "react";

import Reveal from "./Reveal";

const GROUPS: { title: string; items: string[] }[] = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Vite", "Tailwind CSS", "Material UI", "Zustand", "React Query"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "REST APIs", "TypeORM", "JWT and RBAC", "BullMQ", "Java", "Spring Boot"],
  },
  {
    title: "Data and DevOps",
    items: ["PostgreSQL", "pgvector", "MySQL", "Redis", "Docker", "Railway", "Vercel", "GitHub Actions"],
  },
  {
    title: "AI",
    items: ["OpenAI API", "RAG", "Embeddings", "Tool calling", "Structured outputs", "Claude Code"],
  },
];

export default function Toolkit({ children }: { children?: ReactNode }) {
  return (
    <section id="stack" className="sec">
      {/* old anchors, kept so links shared before the redesign still land here */}
      <span id="toolkit" aria-hidden="true" />
      <span id="github" aria-hidden="true" />
      <Reveal>
        <div className="sec-h">
          <h2>
            Stack <span>what I reach for</span>
          </h2>
        </div>
      </Reveal>

      <Reveal>
        <dl className="specs wide">
          {GROUPS.map((g) => (
            <div key={g.title}>
              <dt>{g.title}</dt>
              <dd>{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      {children}
    </section>
  );
}
