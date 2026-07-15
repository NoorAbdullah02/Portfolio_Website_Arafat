import useFadeIn from "./useFadeIn";
import { interests } from "../data/data";

export default function About() {
  const fadeRef = useFadeIn();

  return (
    <section id="about">
      <div className="wrap">
        <div className="eyebrow">About</div>
        <h2 className="sec-title">Bridging antennas, algorithms, and outcomes</h2>
        <div className="fade" ref={fadeRef}>
          <div className="about-text">
            <p>
              I'm an Assistant Professor at BAUET, where my work sits at the intersection of applied
              electromagnetics and machine learning. Across three postgraduate theses I've moved from
              designing miniaturized in-body antennas for wireless capsule endoscopy, to building ML
              pipelines that detect laryngeal disease from clinical data — always chasing the same
              goal: getting a faint or noisy signal to say something a doctor or engineer can trust.
            </p>
            <p>
              Alongside my core antenna and biomedical work, I collaborate widely — on perovskite solar
              cell optimization, mental health screening with machine learning, and terahertz antenna
              design. I currently teach, advise students, and run funded research at BAUET's Dept. of
              Information and Communication Engineering.
            </p>
          </div>
          <div className="interest-row">
            {interests.map((i) => (
              <span key={i} className="chip">{i}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
