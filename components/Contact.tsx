import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="sec">
      <Reveal>
        <div className="sec-h">
          <h2>
            Hiring? <span>Send me the brief.</span>
          </h2>
          <p>I reply the same day, and I will tell you honestly whether I am a fit.</p>
        </div>
      </Reveal>

      <Reveal>
        <div className="reach">
          <span className="av" aria-hidden="true">
            PW
          </span>
          <div>
            <b>
              Prasanna Wagh <span>Pune, hybrid</span>
            </b>
            <p>
              Send the job description to{" "}
              <a className="link text-ink" href="mailto:prasannawagh146@gmail.com">
                prasannawagh146@gmail.com
              </a>
              , or call{" "}
              <a className="link text-ink" href="tel:+917798701635">
                +91 77987 01635
              </a>
              .
            </p>
          </div>
          <div className="ctas">
            <a className="btn dark" href="mailto:prasannawagh146@gmail.com">
              Email me
            </a>
            <a className="btn" href="/Prasanna-Wagh-Fullstack-Engineer.pdf" download>
              Résumé
            </a>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <p className="note-box">
          <b>The details.</b> Based in Pune, Maharashtra, and open to on-site or hybrid work. I speak
          English, Hindi and Marathi.
        </p>
      </Reveal>
    </section>
  );
}
