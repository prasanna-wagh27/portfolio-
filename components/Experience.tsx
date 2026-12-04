import { duration } from "@/lib/duration";
import Reveal from "./Reveal";
import Rich from "./Rich";

/** Newest first. Numbers in **bold** so they can be scanned. */
const JOBS = [
  {
    start: "2025-07-01",
    end: undefined,
    date: "Jul 2025 – Present",
    place: "Pune",
    org: "Octogle Technologies",
    title: "Full-Stack Engineer",
    current: true,
    wins: [
      "Built a four-portal European tour marketplace (Customer, Guide, Tour Operator, Admin) from initial repo to production with **3 engineers**.",
      "Built an AI help desk using RAG (pgvector) and OpenAI tool calling, resolving **~60%** of tickets autonomously.",
      "Built an AI tour importer with OpenAI structured outputs, cutting listing setup from ~20 minutes to **under 7**.",
      "Replaced third-party auth with custom JWT and RBAC, cutting auth support tickets by **~60%**.",
      "Added Redis caching and BullMQ queues, cutting redundant DB queries by **~40%** and page loads by **~30%**.",
      "Set up Docker and Railway CI/CD, cutting release times from hours to **under 10 minutes**.",
    ],
  },
  {
    start: "2023-07-01",
    end: "2024-10-01",
    date: "Jul 2023 – Oct 2024",
    place: "Pune",
    org: "Averta Strategy Pvt Ltd",
    title: "Java Full-Stack Engineer",
    wins: [
      "Tuned Spring Boot REST APIs for a healthcare platform, cutting response times by **40%**.",
      "Secured multi-role APIs with JWT and RBAC in a HIPAA-sensitive environment.",
      "Built responsive Angular and TypeScript UIs, cutting UI support tickets by **~25%**.",
      "Co-built a government university platform for **10,000+ students** with automated PDF reports and notifications.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="sec">
      <Reveal>
        <div className="sec-h">
          <h2>
            Experience <span>so far</span>
          </h2>
        </div>
      </Reveal>

      <ol>
        {JOBS.map((job) => (
          <li key={job.org}>
            <Reveal>
              <article className="job">
                <div>
                  <span className="mono">
                    {job.date} · {duration(job.start, job.end)}
                  </span>
                  <h3>{job.org}</h3>
                  <p className="role">
                    {job.title} · {job.place}
                    {job.current ? (
                      <span className="pill p-dark ml-2 align-middle">
                        <span className="live" aria-hidden="true" />
                        Now
                      </span>
                    ) : null}
                  </p>
                </div>
                <ul className="wins">
                  {job.wins.map((w) => (
                    <li key={w}>
                      <Rich text={w} />
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
