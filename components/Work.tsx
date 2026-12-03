import Link from "next/link";

import { FEATURED, SIDE, type Project } from "@/lib/work";
import ProjectVisual from "./ProjectVisual";
import Reveal from "./Reveal";

function Featured({ project }: { project: Project }) {
  const decisions = project.study?.decisions ?? [];
  return (
    <article className="feat" id={`w-${project.slug}`}>
      <div className="feat-l">
        <span className="num">{project.n}</span>
        <span className="mono">{project.period}</span>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>

        <div className="pills">
          {project.liveNote ? (
            <span className="pill p-dark">
              <span className="live pos" aria-hidden="true" />
              {project.liveNote}
            </span>
          ) : null}
          <span className="pill p-dim">{project.access}</span>
        </div>

        <dl className="specs">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>{project.stack.map((t) => t.label).join(", ")}</dd>
          </div>
        </dl>

        <p className="catch">
          <b>The hard part.</b> {project.hardPart}
        </p>

        <div className="links">
          {project.study ? (
            <Link className="chip" href={`/work/${project.slug}`}>
              How it works →
            </Link>
          ) : null}
          {project.link ? (
            <a className="chip" href={project.link.href} target="_blank" rel="noopener">
              {project.link.label} ↗
            </a>
          ) : null}
        </div>
      </div>

      {decisions.length ? (
        <div>
          <h4>
            {decisions.length} decisions worth explaining
          </h4>
          <ol className="steps">
            {decisions.map((d) => (
              <li key={d.title}>
                <b>{d.title}.</b> {d.result}
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      <div className="feat-wide">
        <ProjectVisual project={project} />
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="sec">
      <Reveal>
        <div className="sec-h">
          <h2>
            Work <span>and how it is built</span>
          </h2>
          <p>
            Two client systems I led or built, and one I built alone. The client code is private, so
            each one has a page on how it fits together and why.
          </p>
        </div>
      </Reveal>

      <nav className="fnav" aria-label="Projects">
        {[...FEATURED, ...SIDE].map((p) => (
          <a key={p.slug} href={`#w-${p.slug}`}>
            {p.name}
          </a>
        ))}
      </nav>

      {FEATURED.map((p) => (
        <Reveal key={p.slug}>
          <Featured project={p} />
        </Reveal>
      ))}

      {SIDE.map((p) => (
        <Reveal key={p.slug}>
          <article className="side" id={`w-${p.slug}`}>
            <span className="n">{p.n}</span>
            <div>
              <span className="mono">
                {p.role} · {p.period}
              </span>
              <h3 className="mt-2">{p.name}</h3>
              <p>{p.summary}</p>
              <p className="stack">{p.stack.map((t) => t.label).join(", ")}</p>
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
