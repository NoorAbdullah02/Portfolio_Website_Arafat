import useFadeIn from "./useFadeIn";
import Timeline from "./Timeline";
import { education } from "../data/data";

export default function Education() {
  const fadeRef = useFadeIn();
  return (
    <section id="education">
      <div className="wrap">
        <div className="eyebrow">Education</div>
        <h2 className="sec-title">Academic Record</h2>
        <div className="fade" ref={fadeRef}>
          <Timeline items={education} />
        </div>
      </div>
    </section>
  );
}
