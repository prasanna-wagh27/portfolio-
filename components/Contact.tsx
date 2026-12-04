import { EMAIL, RESUME } from "@/lib/site";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="sec">
      <Reveal>
        <div className="sec-h">
          <h2>
            Hiring for a full-stack <span>or product engineering role?</span>
          </h2>
          <p>
            Send the job description and I will reply the same day with an honest take on fit.
          </p>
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
