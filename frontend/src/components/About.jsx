import { useState } from "react";
import useFadeIn from "./useFadeIn";
import { interests } from "../data/data";

export default function About({ onSelectInterest }) {
  const fadeRef = useFadeIn();
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about">
      <div className="wrap">
        <div className="eyebrow">About</div>
        <h2 className="sec-title">Bridging Antennas, Algorithms, and Outcomes</h2>
        <div className="fade" ref={fadeRef}>
          <div className="about-text">
            <p>
              I'm an Assistant Professor at BAUET, where my work sits at the intersection of applied
              electromagnetics and machine learning. Across three postgraduate theses I've moved from
              designing miniaturized in-body antennas for wireless capsule endoscopy, to building ML
              pipelines that detect laryngeal disease from clinical data — always chasing the same
              goal: getting a faint or noisy signal to say something a doctor or engineer can trust.
            </p>
            {expanded && (
              <p className="fade-in-text">
                Alongside my core antenna and biomedical work, I collaborate widely — on perovskite solar
                cell optimization, mental health screening with machine learning, and terahertz antenna
                design. I currently teach, advise students, and run funded research at BAUET's Dept. of
                Information and Communication Engineering.
              </p>
            )}
            <button 
              className="see-more-btn"
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
            >
              {expanded ? "See less ↑" : "See more ↓"}
            </button>
          </div>
          <div className="interest-row">
            {interests.map((i) => (
              <a 
                href="#publications"
                key={i} 
                className="interest-link"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectInterest && onSelectInterest(i);
                }}
                title={`Filter publications & projects by ${i}`}
              >
                <strong>{i}</strong> ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
