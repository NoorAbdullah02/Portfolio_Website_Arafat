import useFadeIn from "./useFadeIn";
import { skills, skillLinks } from "../data/data";

export default function Skills({ onSelectSkill }) {
  const fadeRef = useFadeIn();
  return (
    <section id="skills">
      <div className="wrap">
        <div className="eyebrow">Skills</div>
        <h2 className="sec-title">Tools &amp; Languages</h2>
        <div className="skill-cols fade" ref={fadeRef}>
          <div>
            <div className="skill-group-title">Software</div>
            <div className="skill-tags">
              {skills.software.map((s) => (
                <a 
                  className="skill-tag" 
                  key={s}
                  href="#publications"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectSkill && onSelectSkill(s);
                  }}
                  title={`Filter publications & projects by ${s}`}
                >
                  {s}
                </a>
              ))}
            </div>
            <div className="skill-group-title">Office</div>
            <div className="skill-tags">
              {skills.office.map((s) => (
                <a 
                  className="skill-tag" 
                  key={s}
                  href="#publications"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectSkill && onSelectSkill(s);
                  }}
                  title={`Filter publications & projects by ${s}`}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
          <div>
            <div className="skill-group-title">Programming</div>
            <div className="skill-tags">
              {skills.programming.map((s) => (
                <a 
                  className="skill-tag" 
                  key={s}
                  href="#publications"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectSkill && onSelectSkill(s);
                  }}
                  title={`Filter publications & projects by ${s}`}
                >
                  {s}
                </a>
              ))}
            </div>
            <div className="skill-group-title">Languages</div>
            <div className="skill-tags">
              {skills.languages.map((s) => (
                <a 
                  className="skill-tag" 
                  key={s}
                  href="#publications"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectSkill && onSelectSkill(s);
                  }}
                  title={`Filter publications & projects by ${s}`}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
