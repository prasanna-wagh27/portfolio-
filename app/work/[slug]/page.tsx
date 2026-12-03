import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import ProjectVisual from "@/components/ProjectVisual";
import Reveal from "@/components/Reveal";
import ScrollProgress from "@/components/ScrollProgress";
import TechIcon from "@/components/TechIcon";
import { PROJECTS, projectBySlug } from "@/lib/work";

export function generateStaticParams() {
  return PROJECTS.filter((p) => p.study).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return {};
  const title = `${project.name} · Prasanna Wagh`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title, description: project.summary, type: "article" },
  };
}

/** Lowercases each label for use mid-sentence, leaving acronyms like REST API alone. */
function lower(items: string[]): string[] {
  return items.map((i) => (/^[A-Z][A-Z/]/.test(i) ? i : i[0].toLowerCase() + i.slice(1)));
}

function Head({ title, dim, note }: { title: string; dim?: string; note?: string }) {
  return (
    <Reveal>
      <div className="sec-h">
        <h2>
          {title} {dim ? <span>{dim}</span> : null}
        </h2>
        {note ? <p>{note}</p> : null}
      </div>
    </Reveal>
  );
}

const DECISION_ROWS = [
  { key: "problem", label: "Problem" },
  { key: "decision", label: "Decision" },
  { key: "tradeoff", label: "Trade-off" },
  { key: "result", label: "Result" },
] as const;

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project?.study) notFound();

  const study = project.study;
  const others = PROJECTS.filter((p) => p.study && p.slug !== project.slug);

  return (
    <>
      <ScrollProgress />
      <Nav home={false} />

      <main>
        <section className="hero single">
          <div>
            <Link href="/#work" className="chip rise">
              ← All work
            </Link>

            <p className="mono eyebrow rise mt-8">
              <i />
              case study {project.n} / {project.period}
            </p>

            <h1 className="display sm rise max-w-[16ch]" style={{ "--d": "40ms" } as React.CSSProperties}>
              {project.name}
              <span className="dim tagline">{project.tagline}</span>
            </h1>

            <div className="rise max-w-[760px]" style={{ "--d": "80ms" } as React.CSSProperties}>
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
                  <dt>When</dt>
                  <dd>{project.period}</dd>
                </div>
                <div>
                  <dt>Built with</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
                      {project.stack.map((t) => (
                        <li key={t.label} className="inline-flex items-center gap-1.5">
                          <TechIcon slug={t.slug} className="h-3.5 w-3.5" />
                          {t.label}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <div className="px-[18px] min-[701px]:px-[44px]">
          <Reveal>
            <ProjectVisual project={project} />
          </Reveal>
        </div>

        <section className="sec">
          <Head title="The problem" />
          <Reveal>
            <div className="max-w-[70ch] space-y-4 text-[16px] leading-[1.65] text-body">
              {study.problem.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="sec">
          <Head title="My part" dim="and what I owned" />
          <Reveal>
            <div className="max-w-[70ch] space-y-4 text-[16px] leading-[1.65] text-body">
              <p>{study.responsibility}</p>
              <p>The parts I was responsible for: {lower(project.owned).join(", ")}.</p>
            </div>
          </Reveal>
        </section>

        {study.surfaces ? (
          <section className="sec">
            <Head title="The surfaces" dim="one backend" note={project.hardPart} />
            <div className="grid2">
              {study.surfaces.map((s, i) => (
                <Reveal key={s.name} delay={i * 50} className="h-full">
                  <article className="card">
                    <div className="cb">
                      <span className="mono mb-2 block">{String(i + 1).padStart(2, "0")}</span>
                      <h3>{s.name}</h3>
                      <p className="bl">{s.body}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        ) : null}

        <section id="decisions" className="band mt-20 scroll-mt-[72px]">
          <div className="band-in">
            <Reveal>
              <h2>
                Decisions <span>worth explaining.</span>
              </h2>
            </Reveal>

            <div>
              {study.decisions.map((d, i) => (
                <Reveal key={d.title}>
                  <article className="grid gap-x-10 gap-y-4 border-t border-white/25 py-8 lg:grid-cols-[1fr_1.4fr]">
                    <div>
                      <span className="block text-[44px] font-light leading-none tracking-[-0.05em] text-[#5c5c5c]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-3 max-w-[26ch] text-[24px] font-medium leading-[1.15] tracking-[-0.035em]">
                        {d.title}
                      </h3>
                    </div>
                    <dl className="specs dark">
                      {DECISION_ROWS.map((row) => (
                        <div key={row.key}>
                          <dt>{row.label}</dt>
                          <dd>{d[row.key]}</dd>
                        </div>
                      ))}
                    </dl>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="sec">
          <Head title="Outcome" />
          <Reveal>
            <ol className="steps max-w-[72ch]">
              {study.outcome.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ol>
          </Reveal>
        </section>

        {study.notBuilt ? (
          <section className="sec">
            <Head title="Not built" dim="on purpose" note="Things I considered and left out." />
            <Reveal>
              <ol className="steps max-w-[72ch]">
                {study.notBuilt.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ol>
            </Reveal>
          </section>
        ) : null}

        <section className="sec">
          <div className="reach">
            <span className="av" aria-hidden="true">
              PW
            </span>
            <div>
              <b>Next</b>
              <p>
                {others.length ? "Read " : ""}
                {others.map((o, i) => (
                  <span key={o.slug}>
                    {i > 0 ? (i === others.length - 1 ? " and " : ", ") : null}
                    <Link href={`/work/${o.slug}`} className="link font-medium text-ink">
                      {o.name}
                    </Link>
                  </span>
                ))}
                {others.length ? ", or s" : "S"}end me the job description and I will reply the same day.
              </p>
            </div>
            <div className="ctas">
              <a className="btn dark" href="mailto:prasannawagh146@gmail.com">
                Email me
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
