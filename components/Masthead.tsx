import { EMAIL, RESUME } from "@/lib/site";
import { Scribble } from "./Doodles";

export default function Masthead() {
  return (
    <section className="hero single">
      <div>
        <p className="mono eyebrow rise">
          <i />
          full-stack engineer · pune
        </p>

        <h1 className="display rise" style={{ "--d": "40ms" } as React.CSSProperties}>
          <span className="sel">
            Prasanna Wagh
            <b />
            <b />
            <b />
            <b />
          </span>{" "}
          <span className="dim">
            <span className="scrib">
              Full-stack engineer
              <Scribble />
            </span>{" "}
            based in Pune.
          </span>
        </h1>

        <div className="rise" style={{ "--d": "80ms" } as React.CSSProperties}>
          <p className="lede">I design schemas, build APIs and frontends, and ship to production.</p>
          <p className="lede-2">
            I currently build a live European tour booking marketplace at Octogle Technologies
            alongside three engineers. Before that, I worked on healthcare and university platforms
            in Java and Spring Boot.
          </p>

          <div className="ctas">
            <a className="btn dark" href={`mailto:${EMAIL}`}>
              Email me
            </a>
            <a className="btn" href={RESUME} target="_blank" rel="noopener">
              Résumé (PDF)
            </a>
          </div>

          <p className="chk">
            <span>
              <span className="live" aria-hidden="true" />
              Open to full-stack roles
            </span>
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
  );
}
