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
            Work <span>a few things I&apos;ve built</span>
          </h2>
          <p>The first two are client products, so the code is private. The third one is mine.</p>
        </div>
      </Reveal>

      <div className="grid3">
        {PROJECTS.map((p, i) => {
          const Art = ART[p.art];
          return (
            <Reveal key={p.slug} delay={i * 80} className="h-full">
              <article className="proj" id={`w-${p.slug}`}>
                <div className="proj-art">
                  <Art />
                </div>
                <div className="proj-body">
                  <span className="mono">
                    {p.live ? <span className="live pos" aria-hidden="true" /> : null}
                    {p.label}
                  </span>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                  <div className="proj-foot">
                    {p.stack.length ? <span className="stack">{p.stack.join(" · ")}</span> : <span />}
                    {p.link ? (
                      <a className="chip" href={p.link.href} target="_blank" rel="noopener">
                        {p.link.label} ↗
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
