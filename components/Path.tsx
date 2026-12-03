import Reveal from "./Reveal";

/**
 * Three steps, in order. Education lives here rather than in a section of its
 * own, because on its own it was a list of two rows that said nothing about
 * where it led.
 */
const STEPS = [
  {
    tag: "2018 to 2022",
    key: "B.Tech, Mumbai",
    name: "Mechanical",
    role: "B.Tech in Mechanical Engineering, University of Mumbai. CGPA 7.77.",
    body: "Trained as a mechanical engineer, then took a certification in full-stack Java development at Vibrantminds Technologies.",
  },
  {
    tag: "Jul 2023 to Oct 2024",
    key: "Averta Strategy",
    name: "Java",
    role: "Java full-stack engineer, Averta Strategy.",
    body: "Spring Boot APIs and Angular front ends for a healthcare platform, then a university platform for a government client.",
  },
  {
    tag: "Jul 2025 to now",
    key: "Octogle Technologies",
    name: "Full stack, leading",
    role: "Full-stack engineer and technical lead, Octogle Technologies.",
    body: "TypeScript across the stack, and a marketplace taken from an empty repository to production with three engineers.",
  },
];

export default function Path() {
  return (
    <section id="path" className="sec">
      <span id="background" aria-hidden="true" />
      <Reveal>
        <div className="sec-h">
          <h2>
            Mechanical, Java, <span>full stack</span>
          </h2>
          <p>
            Each step took on more of the system, from one platform&apos;s APIs to owning a product
            end to end.
          </p>
        </div>
      </Reveal>

      <div className="grid3">
        {STEPS.map((s, i) => (
          <Reveal key={s.name} delay={i * 60} className="h-full">
            <article className="card">
              <div className="thumb" aria-hidden="true">
                <span className="tag">{s.tag}</span>
                <span className="key">{s.key}</span>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="cb">
                <h3>{s.name}</h3>
                <p className="sub">{s.role}</p>
                <p className="bl">{s.body}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
