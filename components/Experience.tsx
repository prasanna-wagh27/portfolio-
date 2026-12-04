import { duration } from "@/lib/duration";
import Reveal from "./Reveal";
import Rich from "./Rich";

/** Newest first. Each figure is in bold inside the sentence that says what it measures. */
const JOBS = [
  {
    start: "2025-07-01",
    end: undefined,
    date: "Jul 2025 to now",
    org: "Octogle Technologies",
    title: "Full-stack developer",
    place: "Pune",
    current: true,
    scope: ["Lead", "Team of 3", "AI features"],
    intro: "I report to the CEO and guide three developers.",
    points: [
      "Lead the build of a tour booking marketplace live in Spain and Europe, with **four portals** for operators, guides, customers and admins.",
      "Built an AI help desk that sorts tickets, drafts replies and answers FAQs with RAG on pgvector, and checks live booking status through OpenAI tool calling. It now resolves **around 60%** of tickets without a person.",
      "Built an AI tour import that turns a pasted link or text into a checked listing using OpenAI structured outputs. Setting up a tour went from about 20 minutes to **under 7**.",
      "Replaced the hosted login with custom JWT auth and role-based access for **3 roles**, which cut login and access support requests.",
      "Built a recruiter marketplace in React, Vite and TypeScript, with employer, recruiter, candidate and admin views, bidding, commissions and job matching.",
      "Set up CI/CD with Docker and Railway. A release went from hours to **under 10 minutes**.",
    ],
  },
  {
    start: "2023-07-01",
    end: "2024-10-01",
    date: "Jul 2023 to Oct 2024",
    org: "Averta Strategy",
    title: "Java full-stack developer",
    place: "Pune",
    scope: ["Healthcare", "Government", "Spring Boot"],
    intro: "Spring Boot and Angular, for a healthcare app and a government university platform.",
    points: [
      "Tuned Spring Boot REST APIs for a production healthcare app, cutting response time by **40%** with better queries and indexes.",
      "Secured endpoints with JWT and role-based access for several user roles, in a **HIPAA-sensitive** setting.",
      "Built responsive Angular and TypeScript screens, which reduced UI support tickets.",
      "Co-built a university platform used by **10,000+ students**, and automated its PDF reports and email and SMS notices, saving the team about **3 hours a week**.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="sec">
      <Reveal>
        <div className="sec-h">
          <h2>
            Experience <span>newest first</span>
          </h2>
        </div>
      </Reveal>

      <ol>
        {JOBS.map((job, i) => (
          <li key={job.org}>
            <Reveal>
              <article className="feat">
                <div className="feat-l">
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mono">
                    {job.date} · {duration(job.start, job.end)}
                  </span>
                  <h3>{job.org}</h3>
                  <p className="role">
                    {job.title} <span className="font-normal text-muted">· {job.place}</span>
                  </p>
                  <div className="pills">
                    {job.current ? (
                      <span className="pill p-dark">
                        <span className="live" aria-hidden="true" />
                        Current
                      </span>
                    ) : null}
                    {job.scope.map((s) => (
                      <span key={s} className="pill">
                        {s}
                      </span>
                    ))}
                  </div>
                  <p>{job.intro}</p>
                </div>

                <ol className="steps">
                  {job.points.map((p) => (
                    <li key={p}>
                      <Rich text={p} />
                    </li>
                  ))}
                </ol>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal>
        <article className="side" id="education">
          <span className="n">03</span>
          <div>
            <span className="mono">2018 to 2022</span>
            <h3 className="mt-2">Before software</h3>
            <p>
              B.Tech in Mechanical Engineering, University of Mumbai, CGPA 7.77. Then a Full Stack
              Java Development certification at Vibrantminds Technologies, which is how I got into
              software.
            </p>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
