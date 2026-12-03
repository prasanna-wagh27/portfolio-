import Link from "next/link";

export default function Footer({ roadmap = true }: { roadmap?: boolean }) {
  return (
    <footer className="foot">
      <p className="mono">Elsewhere</p>
      <div className="more">
        <a href="https://github.com/prasanna-wagh27" target="_blank" rel="noopener">
          GitHub ↗
        </a>
        <a href="https://www.linkedin.com/in/prasanna-wagh27" target="_blank" rel="noopener">
          LinkedIn ↗
        </a>
        <a href="https://sendkart.in" target="_blank" rel="noopener">
          sendkart.in ↗
        </a>
        <a href="/Prasanna-Wagh-Fullstack-Engineer.pdf" download>
          Résumé (PDF)
        </a>
        <a href="mailto:prasannawagh146@gmail.com">Email</a>
        {roadmap ? <Link href="/roadmap">Roadmap</Link> : null}
      </div>
      <p className="small">
        © {new Date().getFullYear()} Prasanna Wagh · Pune, Maharashtra, India ·{" "}
        <a href="#top">back to top ↑</a>
      </p>
    </footer>
  );
}
