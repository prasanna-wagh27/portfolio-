import { PROJECTS } from "@/lib/work";
import Reveal from "./Reveal";

export default function Work() {
  return (
    <section id="work" className="sec">
      <Reveal>
        <div className="sec-h">
          <h2>
            Work <span>selected</span>
          </h2>
          <p>Two client products, whose code is private, and one product of my own.</p>
        </div>
      </Reveal>

      {PROJECTS.map((p) => (
        <Reveal key={p.slug}>
          <article className="side" id={`w-${p.slug}`}>
            <span className="n">{p.n}</span>
            <div>
              <span className="mono">
                {p.role}
                {p.period ? ` · ${p.period}` : null}
              </span>
              <h3 className="mt-2">
                {p.name}
                {p.liveNote ? (
                  <span className="pill p-dark ml-3 align-middle">
                    <span className="live pos" aria-hidden="true" />
                    {p.liveNote}
                  </span>
                ) : null}
              </h3>
              <p>{p.summary}</p>
              {p.stack.length ? <p className="stack">{p.stack.join(", ")}</p> : null}
            </div>
            {p.link ? (
              <a className="chip" href={p.link.href} target="_blank" rel="noopener">
                {p.link.label} ↗
              </a>
            ) : null}
          </article>
        </Reveal>
      ))}
    </section>
  );
}
