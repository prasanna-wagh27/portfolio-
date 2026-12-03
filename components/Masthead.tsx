import Link from "next/link";

import HeroArt from "./HeroArt";

const STACK = ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "BullMQ", "Docker"];

/**
 * Figures in the band are the same ones in the experience list, each with the
 * sentence that says what it measures, so none of them stands on its own.
 */
const STATS = [
  { v: "~60%", k: "fewer auth support issues after replacing the hosted provider" },
  { v: "~40%", k: "fewer redundant database queries, behind a Redis cache" },
  { v: "<10 min", k: "from merge to deployed, for anyone on the team" },
  { v: "10,000+", k: "students on the university platform I co-built" },
];

export default function Masthead() {
  return (
    <>
      <section className="hero">
        <div className="hero-art rise">
          <HeroArt />
        </div>

        <div>
          <p className="mono eyebrow rise">
            <i />
            react / node / typescript / postgres
          </p>

          <h1 className="display rise" style={{ "--d": "40ms" } as React.CSSProperties}>
            <span className="sel">
              Prasanna Wagh
              <b />
              <b />
              <b />
              <b />
            </span>{" "}
            <span className="dim">full-stack engineer</span>
          </h1>

          <div className="rise" style={{ "--d": "80ms" } as React.CSSProperties}>
            <p className="lede">
              I started on Java and Spring Boot, building healthcare and government platforms, moved
              across the whole stack, and now lead the build of a tour booking marketplace that runs
              across Spain and Europe. I work on all of it: the schema, the API, the interface and the
              deploy.
            </p>
            <p className="lede-2">
              Based in Pune. Open to full-stack and product engineering roles, on site or hybrid.
            </p>

            <div className="ctas">
              <a className="btn dark" href="#work">
                See the work
              </a>
              <a className="btn" href="/Prasanna-Wagh-Fullstack-Engineer.pdf" download>
                Download résumé
              </a>
            </div>

            <p className="chk">
              <span>
                <span className="live" aria-hidden="true" />
                Now at Octogle Technologies
              </span>
              <a href="mailto:prasannawagh146@gmail.com">prasannawagh146@gmail.com</a>
              <a href="https://github.com/prasanna-wagh27" target="_blank" rel="noopener">
                github ↗
              </a>
              <a href="https://www.linkedin.com/in/prasanna-wagh27" target="_blank" rel="noopener">
                linkedin ↗
              </a>
            </p>
          </div>
        </div>
      </section>

      <div className="strip">
        <span>Day to day</span>
        {STACK.map((s) => (
          <b key={s}>{s}</b>
        ))}
      </div>

      <section className="band" aria-label="The current project in brief">
        <div className="band-in">
          <h2>
            Four portals. <span>One backend.</span>
            <br />
            Live in Spain and Europe.
          </h2>
          <Link className="btn ghost" href="/work/tour-booking-marketplace">
            How it is built
          </Link>
          <div className="stats">
            {STATS.map((s) => (
              <div key={s.v}>
                <b>{s.v}</b>
                <span>{s.k}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
