import useFadeIn from "./useFadeIn";
import { references } from "../data/data";

export default function References() {
  const fadeRef = useFadeIn();
  return (
    <section id="references">
      <div className="wrap">
        <div className="eyebrow">References</div>
        <h2 className="sec-title">Referees</h2>
        <div className="ref-grid fade stagger" ref={fadeRef}>
          {references.map((r) => (
            <div className="ref-card spot" key={r.name}>
              <div className="ref-name">{r.name}</div>
              <div className="ref-title">{r.title}</div>
              <div className="ref-note">Contact details available on request</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
