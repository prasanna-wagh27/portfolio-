import { GearToCode } from "./Doodles";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="sec">
      <span id="background" aria-hidden="true" />
      <Reveal>
        <div className="sec-h">
          <h2>
            Education <span>and the detour</span>
          </h2>
        </div>
      </Reveal>

      <Reveal>
        <div className="edu">
          <div className="edu-art-wrap">
            <GearToCode />
            <p>
              Four years of gears, engines and machine design. What stayed with me was the problem
              solving, so I took it to software.
            </p>
          </div>

          <ol className="edu-list">
            <li>
              <span className="mono">2018 to 2022</span>
              <h3>B.Tech, Mechanical Engineering</h3>
              <p>University of Mumbai</p>
              <span className="grade">
                CGPA <b>7.77</b> / 10
              </span>
            </li>
            <li>
              <span className="mono">Certification</span>
              <h3>Full Stack Java Development</h3>
              <p>Vibrantminds Technologies</p>
              <span className="grade">Led to my first developer job, in 2023</span>
            </li>
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
