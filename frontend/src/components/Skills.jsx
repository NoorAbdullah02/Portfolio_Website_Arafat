import useFadeIn from "./useFadeIn";
import { skills } from "../data/data";

export default function Skills() {
  const fadeRef = useFadeIn();
  return (
    <section id="skills">
      <div className="wrap">
        <div className="eyebrow">Skills</div>
        <h2 className="sec-title">Tools &amp; languages</h2>
        <div className="skill-cols fade" ref={fadeRef}>
          <div>
            <div className="skill-group-title">Software</div>
            <div className="skill-tags">
              {skills.software.map((s) => <span className="skill-tag" key={s}>{s}</span>)}
            </div>
            <div className="skill-group-title">Office</div>
            <div className="skill-tags">
              {skills.office.map((s) => <span className="skill-tag" key={s}>{s}</span>)}
            </div>
          </div>
          <div>
            <div className="skill-group-title">Programming</div>
            <div className="skill-tags">
              {skills.programming.map((s) => <span className="skill-tag" key={s}>{s}</span>)}
            </div>
            <div className="skill-group-title">Languages</div>
            <div className="skill-tags">
              {skills.languages.map((s) => <span className="skill-tag" key={s}>{s}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
