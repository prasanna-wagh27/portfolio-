import { duration } from "@/lib/duration";
import Reveal from "./Reveal";
import Rich from "./Rich";

/**
 * Newest first. Each role opens with one paragraph of context, what the
 * company does and where I sat in it, then the list of what I did, with the
 * figure in bold inside the sentence that says what it measures.
 */
const JOBS = [
  {
    start: "2025-07-01",
    end: undefined,
    date: "Jul 2025 to now",
    org: "Octogle Technologies",
    title: "Full-stack engineer, technical lead",
    place: "Pune, on site",
    current: true,
    scope: ["Tour marketplace", "4 role portals", "3 engineers"],
    intro:
      "Octogle runs a booking marketplace for walking tours, boat trips and local activities across Spain and Europe. I took it from an empty repository to production, and lead the three engineers who build it with me.",
    points: [
      "Led the product from an empty repository to production, across **four role portals** for Customer, Guide, Tour Operator and Admin, all on one backend.",
      "Replaced the third-party auth provider with a custom JWT and RBAC layer, cutting auth-related support issues by **roughly 60%**.",
      "Put Redis caching and BullMQ queues in front of the booking and notification pipelines. Redundant database queries **down about 40%**, average page load **down about 30%**.",
      "Built CI/CD on Docker and Railway, taking a release from hours of manual work to **under ten minutes**, for any engineer on the team.",
    ],
  },
  {
    start: "2023-07-01",
    end: "2024-10-01",
    date: "Jul 2023 to Oct 2024",
    org: "Averta Strategy",
    title: "Java full-stack engineer",
    place: "Pune, on site",
    scope: ["Healthcare", "Government", "Spring Boot"],
    intro:
      "Healthcare and public-sector software, where the rules arrive before the features. Spring Boot APIs and Angular front ends for a production healthcare platform, then a university platform for a government client.",
    points: [
      "Built and tuned Spring Boot REST APIs for a production healthcare platform, taking response time **down 40%** through query optimisation and indexing.",
      "Secured endpoints with JWT authentication and role-based access control across several roles, in a **HIPAA-sensitive** environment.",
      "Shipped responsive Angular and TypeScript components, cutting UI-related support tickets by **about 25%**.",
      "Co-built a government university platform serving **10,000+ students**, with concurrent sessions and dynamic content delivery.",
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
          <p>
            Two companies, two stacks. The pattern holds in both: give each kind of user the screen
            they need, and keep one backend honest underneath it.
          </p>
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
  
                <div>
                  <h4>What I did</h4>
                  <ol className="steps">
                    {job.points.map((p) => (
                      <li key={p}>
                        <Rich text={p} />
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
