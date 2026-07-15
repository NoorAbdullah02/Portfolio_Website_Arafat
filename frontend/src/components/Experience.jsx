import useFadeIn from "./useFadeIn";
import Timeline from "./Timeline";
import { experience } from "../data/data";

export default function Experience() {
  const fadeRef = useFadeIn();
  return (
    <section id="experience">
      <div className="wrap">
        <div className="eyebrow">Experience</div>
        <h2 className="sec-title">Work history</h2>
        <div className="fade" ref={fadeRef}>
          <Timeline items={experience} />
        </div>
      </div>
    </section>
  );
}
