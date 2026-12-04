import { EMAIL, RESUME } from "@/lib/site";

export default function Footer() {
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
        <a href="https://klino.in" target="_blank" rel="noopener">
          klino.in ↗
        </a>
        <a href={RESUME} target="_blank" rel="noopener">
          Résumé (PDF)
        </a>
        <a href={`mailto:${EMAIL}`}>Email</a>
      </div>
      <p className="small">
        © {new Date().getFullYear()} Prasanna Wagh · Pune, Maharashtra, India ·{" "}
        <a href="#top">back to top ↑</a>
      </p>
    </footer>
  );
}
