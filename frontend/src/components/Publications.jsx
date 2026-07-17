import { useState } from "react";
import { publications } from "../data/data";

const YEARS = Object.keys(publications).sort((a, b) => b - a);

function matchesTopic(item, topic) {
  if (!topic) return true;
  const t = topic.toLowerCase();
  const text = [
    item.title,
    item.authors,
    item.venue,
    item.desc,
    item.tag,
    item.org,
    item.role,
    item.sub,
    item.thesis,
    ...(item.findings || []),
    ...(item.tech || [])
  ].filter(Boolean).join(" ").toLowerCase();

  // If the selected topic is a skill/tool, map it to keywords:
  let searchTerms = [t];
  if (t === "cst studio suite" || t === "cst") {
    searchTerms.push("antenna", "microstrip", "patch", "terahertz", "thz", "uwb", "reflector");
  } else if (t === "anaconda" || t === "jupyter notebook" || t === "python" || t === "java" || t === "c/c++") {
    searchTerms.push("machine learning", "deep learning", "yolo", "prediction", "neural", "algorithm", "stroke", "depression", "laryngeal", "suicidal", "regression", "svm");
  } else if (t === "proteus" || t === "cisco packet tracer" || t === "origin") {
    searchTerms.push("rover", "drone", "robotics", "iot", "sensor", "circuit", "path loss");
  } else if (t === "sql" || t === "html/css/bootstrap") {
    searchTerms.push("e-commerce", "web", "database", "site");
  } else if (t === "matlab") {
    searchTerms.push("antenna", "image", "processing", "signal", "microstrip");
  }

  // Broad research interests mapping:
  if (t === "ai/ml in healthcare" || t === "bio-medical ai/ml" || t === "bio medical ai ml") {
    searchTerms.push("machine learning", "deep learning", "depression", "stroke", "laryngeal", "suicidal", "healthcare", "medical", "clinical", "neural", "predict", "yolo", "dataset");
  } else if (t === "bio-medical application") {
    searchTerms.push("biological", "endoscopy", "laryngeal", "depression", "stroke", "suicidal", "medical", "riboflavin", "in-body", "capsule", "path loss");
  } else if (t === "antenna engineering") {
    searchTerms.push("antenna", "waveguide", "microstrip", "terahertz", "thz", "broadband", "uwb", "patch", "capsule", "endoscopy");
  } else if (t === "image processing") {
    searchTerms.push("yolo", "image", "detection", "cnn", "computer vision", "drone", "prediction", "stroke");
  } else if (t === "internet of things (iot)") {
    searchTerms.push("iot", "internet of things", "rover", "rf controller", "sensor", "drone");
  } else if (t === "software-defined networking") {
    searchTerms.push("software defined networking", "sdn", "openflow", "controller");
  } else if (t === "solar cells") {
    searchTerms.push("solar cell", "perovskite", "na2snbr6", "sr3sbi3", "kgecl3", "cdtese", "buffer layer");
  } else if (t === "robotics") {
    searchTerms.push("robotics", "rover", "drone", "uav", "tracking", "mars");
  }

  return searchTerms.some(term => text.includes(term)) || 
         t.split(" ").some(word => word.length > 2 && text.includes(word));
}

export default function Publications({ filterTopic, onClearFilter }) {
  const [activeYear, setActiveYear] = useState(YEARS[0]);

  // Gather matching publications across all years when a topic filter is active
  const allFiltered = [];
  if (filterTopic) {
    YEARS.forEach((year) => {
      publications[year].forEach((pub) => {
        if (matchesTopic(pub, filterTopic)) {
          allFiltered.push({ ...pub, year });
        }
      });
    });
  }

  return (
    <section id="publications">
      <div className="wrap">
        <div className="eyebrow">Publications</div>
        <h2 className="sec-title">Research Output</h2>

        {filterTopic && (
          <div className="filter-banner">
            <span className="filter-text">
              Showing publications and projects matching: <strong>{filterTopic}</strong>
            </span>
            <button className="clear-filter-btn" onClick={onClearFilter}>
              Clear Filter ✕
            </button>
          </div>
        )}

        {!filterTopic && (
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
        )}

        <div className="stagger in" key={filterTopic ? "filtered" : activeYear}>
          {filterTopic ? (
            allFiltered.length > 0 ? (
              allFiltered.map((pub, i) => (
                <div className="pub-item spot" key={i}>
                  <div className="pub-num">{pub.year}</div>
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
              ))
            ) : (
              <div className="no-results-msg">No publications found matching this topic.</div>
            )
          ) : (
            publications[activeYear].map((pub, i) => (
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
            ))
          )}
        </div>
      </div>
    </section>
  );
}
