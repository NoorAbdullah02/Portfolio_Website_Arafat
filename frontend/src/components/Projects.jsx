import useFadeIn from "./useFadeIn";
import { projects } from "../data/data";

export default function Projects() {
  const fadeRef = useFadeIn();
  return (
    <section id="projects">
      <div className="wrap">
        <div className="eyebrow">Projects</div>
        <h2 className="sec-title">Technical projects</h2>
        <div className="proj-grid fade stagger" ref={fadeRef}>
          {projects.map((p) => (
            <div className="proj-card spot" key={p.title}>
              <div className="proj-icon">{p.tag}</div>
              <div className="proj-title">{p.title}</div>
              <div className="proj-desc">{p.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
