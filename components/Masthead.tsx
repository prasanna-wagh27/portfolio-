import { RESUME } from "@/lib/site";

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
          <span className="dim">builds web products, end to end.</span>
        </h1>

        <div className="rise" style={{ "--d": "80ms" } as React.CSSProperties}>
          <p className="lede">
            I work across the whole product, from the database to the screen, mostly in React,
            Node.js, TypeScript and PostgreSQL. More and more of that work is the AI part: a help
            desk that answers real customers, and an import tool that turns a pasted link into a
            clean listing.
          </p>
          <p className="lede-2">
            I studied mechanical engineering and have been writing software for a living since 2023.
            Today I lead a team of three at Octogle Technologies in Pune.
          </p>

          <div className="ctas">
            <a className="btn dark" href="mailto:prasannawagh146@gmail.com">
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
