import { useState } from "react";
import { publications } from "../data/data";

const YEARS = Object.keys(publications).sort((a, b) => b - a);

export default function Publications() {
  const [activeYear, setActiveYear] = useState(YEARS[0]);

  return (
    <section id="publications">
      <div className="wrap">
        <div className="eyebrow">Publications</div>
        <h2 className="sec-title">Research output</h2>

        <div className="pub-tabs">
          {YEARS.map((y) => (
            <button
              key={y}
              className={`pub-tab${activeYear === y ? " active" : ""}`}
              onClick={() => setActiveYear(y)}
            >
              {y}
            </button>
          ))}
        </div>

        <div className="stagger in" key={activeYear}>
          {publications[activeYear].map((pub, i) => (
            <div className="pub-item spot" key={i}>
              <div className="pub-num">{String(i + 1).padStart(2, "0")}</div>
              <div>
                <div className="pub-title">{pub.title}</div>
                <div className="pub-authors">{pub.authors}</div>
                <div className="pub-venue">{pub.venue}</div>
                {pub.doi && (
                  <a className="doi" href={`https://doi.org/${pub.doi}`} target="_blank" rel="noreferrer">
                    doi.org/{pub.doi}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
