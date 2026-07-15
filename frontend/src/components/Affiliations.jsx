import useFadeIn from "./useFadeIn";
import { affiliations, awards } from "../data/data";

export default function Affiliations() {
  const fadeRef = useFadeIn();
  const fadeRef2 = useFadeIn();
  return (
    <section id="affiliations">
      <div className="wrap">
        <div className="eyebrow">Affiliations &amp; Awards</div>
        <h2 className="sec-title">Service and recognition</h2>
        <div className="flat-grid fade stagger" ref={fadeRef} style={{ marginBottom: 36 }}>
          {affiliations.map((a) => (
            <div className="flat-item spot" key={a.role + a.org}>
              <div className="flat-role">{a.role}</div>
              <div className="flat-org">{a.org}</div>
              <div className="flat-meta">{a.meta}</div>
            </div>
          ))}
        </div>
        <div className="flat-grid fade stagger" ref={fadeRef2}>
          {awards.map((a, i) => (
            <div className="flat-item spot" key={i}>
              <div className="flat-role">{a.role}</div>
              <div className="flat-org">{a.org}</div>
              <div className="flat-meta">{a.meta}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
