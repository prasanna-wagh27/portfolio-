import type { ReactNode } from "react";

import Reveal from "./Reveal";

/**
 * Text, not a wall of logos. Grouped by where each tool sits in a system,
 * because that is the question a reader is actually asking.
 */
const GROUPS: { title: string; items: string[] }[] = [
  {
    title: "Frontend",
    items: ["React", "TypeScript", "Next.js", "Angular", "Tailwind CSS", "React Query", "Zustand"],
  },
  { title: "Backend", items: ["Node.js", "Express", "Java", "Spring Boot", "TypeORM"] },
  {
    title: "Data and infrastructure",
    items: ["PostgreSQL", "MySQL", "Redis", "BullMQ", "Docker", "Railway", "GitHub Actions"],
  },
  {
    title: "Engineering",
    items: [
      "REST API design",
      "Authentication and RBAC",
      "Caching and query tuning",
      "CI/CD",
      "System design",
      "Code review",
    ],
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
            Stack <span>in full</span>
          </h2>
          <p>What I reach for, grouped by where it sits in the system.</p>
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
