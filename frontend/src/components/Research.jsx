import useFadeIn from "./useFadeIn";
import { grants } from "../data/data";

export default function Research() {
  const fadeRef = useFadeIn();
  return (
    <section id="research">
      <div className="wrap">
        <div className="eyebrow">Research</div>
        <h2 className="sec-title">Funded &amp; self-funded work</h2>
        <div ref={fadeRef} className="fade stagger">
          {grants.map((g, i) => (
            <div className="grant-card spot" key={i}>
              <div className="grant-top">
                <div className="grant-title">{g.title}</div>
                <span className={`status-badge ${g.type === "published" ? "status-published" : "status-review"}`}>
                  {g.status}
                </span>
              </div>
              <div className="grant-fund">Fund: {g.fund}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
