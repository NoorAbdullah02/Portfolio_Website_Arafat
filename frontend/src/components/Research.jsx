import useFadeIn from "./useFadeIn";
import { grants } from "../data/data";

function matchesTopic(item, topic) {
  if (!topic) return true;
  const t = topic.toLowerCase();
  const text = (item.title + " " + item.fund + " " + item.status).toLowerCase();
  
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

export default function Research({ filterTopic }) {
  const fadeRef = useFadeIn();
  const filteredGrants = grants.filter(g => matchesTopic(g, filterTopic));

  return (
    <section id="research">
      <div className="wrap">
        <div className="eyebrow">Research</div>
        <h2 className="sec-title">Funded &amp; Self-Funded Work</h2>
        {filterTopic && filteredGrants.length === 0 && (
          <div className="no-results-msg">No funded research matches this topic.</div>
        )}
        <div ref={fadeRef} className="fade stagger">
          {filteredGrants.map((g, i) => (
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
