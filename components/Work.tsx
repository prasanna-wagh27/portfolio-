import { PROJECTS, type Project } from "@/lib/work";
import { MatchDoodle, RouteDoodle, StampDoodle } from "./Doodles";
import Reveal from "./Reveal";

const ART: Record<Project["art"], () => React.JSX.Element> = {
  route: RouteDoodle,
  match: MatchDoodle,
  stamp: StampDoodle,
};

export default function Work() {
  return (
    <section id="work" className="sec">
      <Reveal>
        <div className="sec-h">
          <h2>
            Work <span>what I&apos;ve built</span>
          </h2>
        </div>
      </Reveal>

      <ol className="projs">
        {PROJECTS.map((p, i) => {
          const Art = ART[p.art];
          return (
            <li key={p.slug}>
              <Reveal>
                <article className="proj" id={`w-${p.slug}`}>
                  <div className="proj-art">
                    <Art />
                  </div>
                  <div className="proj-body">
                    <span className="mono">
                      {String(i + 1).padStart(2, "0")}
                      {p.label ? (
                        <>
                          <span className="sep" aria-hidden="true">
                            ·
                          </span>
                          {p.live ? <span className="live pos" aria-hidden="true" /> : null}
                          {p.label}
                        </>
                      ) : null}
                    </span>
                    <h3>{p.name}</h3>
                    <p className="proj-meta">
                      {p.role} · {p.period}
                    </p>
                    <p>{p.about}</p>
                    <p>{p.built}</p>
                    <div className="proj-foot">
                      {p.stack.length ? (
                        <span className="stack">
                          <b>Stack</b> {p.stack.join(", ")}
                        </span>
                      ) : null}
                      {p.link ? (
                        <a className="chip" href={p.link.href} target="_blank" rel="noopener">
                          {p.link.label} ↗
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
