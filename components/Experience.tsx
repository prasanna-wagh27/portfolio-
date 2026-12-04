import { duration } from "@/lib/duration";
import Reveal from "./Reveal";
import Rich from "./Rich";

/** Newest first. A line of story, then the three things worth knowing. */
const JOBS = [
  {
    start: "2025-07-01",
    end: undefined,
    date: "Jul 2025 to now",
    org: "Octogle Technologies",
    title: "Full-stack developer",
    current: true,
    story:
      "My main project is a tour booking marketplace that's live across Spain and Europe. I work on every part of it, and lately on AI features that take real work off people's plates.",
    wins: [
      "An AI help desk that now answers **about 60%** of support tickets without a person stepping in.",
      "An AI import that turns an operator's existing tour page into a ready listing. Setup dropped from 20 minutes to **under 7**.",
      "A release pipeline on Docker and Railway. Shipping went from hours to **under 10 minutes**.",
    ],
  },
  {
    start: "2023-07-01",
    end: "2024-10-01",
    date: "Jul 2023 to Oct 2024",
    org: "Averta Strategy",
    title: "Java full-stack developer",
    story:
      "My first developer job. Healthcare and government projects in Java and Angular, where being careful mattered more than being fast.",
    wins: [
      "Made a healthcare app's APIs **40% faster** by rewriting slow queries and adding the right indexes.",
      "Helped build a university platform used by **10,000+ students**.",
      "Automated reports and email and SMS notices, which gave the team back **about 3 hours** a week.",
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
                    {job.title}
                    {job.current ? (
                      <span className="pill p-dark ml-2 align-middle">
                        <span className="live" aria-hidden="true" />
                        Now
                      </span>
                    ) : null}
                  </p>
                </div>
                <div>
                  <p className="story">{job.story}</p>
                  <ul className="wins">
                    {job.wins.map((w) => (
                      <li key={w}>
                        <Rich text={w} />
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
