import { EMAIL, RESUME } from "@/lib/site";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="sec">
      <Reveal>
        <div className="sec-h">
          <h2>
            Hiring? <span>Say hello.</span>
          </h2>
          <p>Send me the role. I reply within a day.</p>
        </div>
      </Reveal>

      <Reveal>
        <div className="reach">
          <span className="av" aria-hidden="true">
            PW
          </span>
          <div>
            <b>
              Prasanna Wagh <span>Pune, on site or hybrid</span>
            </b>
            <p>
              <a className="link text-ink" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
              {" · "}
              <a className="link text-ink" href="tel:+917798701635">
                +91 77987 01635
              </a>
            </p>
          </div>
          <div className="ctas">
            <a className="btn dark" href={`mailto:${EMAIL}`}>
              Email me
            </a>
            <a className="btn" href={RESUME} target="_blank" rel="noopener">
              Résumé (PDF)
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
