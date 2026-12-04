import { EMAIL, RESUME } from "@/lib/site";
import { Scribble } from "./Doodles";

export default function Masthead() {
  return (
    <section className="hero single">
      <div>
        <p className="mono eyebrow rise">
          <i />
          full-stack developer · pune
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
            I build the{" "}
            <span className="scrib">
              whole thing
              <Scribble />
            </span>
            , front to back.
          </span>
        </h1>

        <div className="rise" style={{ "--d": "80ms" } as React.CSSProperties}>
          <p className="lede">
            I&apos;m a full-stack developer in Pune. I like owning a feature from the first table in
            the database to the last pixel on the screen, and then sticking around to see whether
            people actually use it.
          </p>
          <p className="lede-2">
            Mechanical engineer by degree, developer by choice. I mostly write React, Node.js,
            TypeScript and PostgreSQL, and right now I&apos;m doing it at Octogle Technologies.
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
