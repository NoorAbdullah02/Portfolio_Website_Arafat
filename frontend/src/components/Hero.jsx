import useCountUp from "./useCountUp";

function Stat({ value, suffix, label }) {
  const [ref, display] = useCountUp(value, { suffix });
  return (
    <div className="hero-stat">
      <div className="n" ref={ref}>{display}</div>
      <div className="l">{label}</div>
    </div>
  );
}

export default function Hero() {
  return (
    <header className="hero">
      <div className="wrap herogrid">
        <div className="herophoto">
          <div className="herophoto-wrap hero-rise d2">
            <img
              src="/profile.jpeg"
              alt="Md. Arafat Hossain"
              className="herophoto-img"
            />
          </div>
        </div>
        <div className="herocontent">
          <h1 className="hero-rise d2"><span className="grad">Md. Arafat Hossain</span><br /><em>engineer, researcher, educator</em></h1>
          <p className="role hero-rise d3">
            Assistant Professor working across biomedical AI, antenna engineering, IoT and renewable
            energy — designing systems that turn faint signals into reliable diagnoses.
          </p>
          <p className="institute hero-rise d3">
            Dept. of Information &amp; Communication Engineering, Bangladesh Army University of
            Engineering and Technology (BAUET)
          </p>
          <div className="hero-actions hero-rise d4">
            <a href="#contact" className="btn btn-primary">Get In Touch</a>
            <a href="/CV_MD._ARAFAT_HOSSAIN.pdf" target="_blank" rel="noreferrer" className="btn btn-ghost">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '6px', verticalAlign: 'middle'}}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              Preview CV
            </a>
            <a href="/CV_MD._ARAFAT_HOSSAIN.pdf" download="CV_Md_Arafat_Hossain.pdf" className="btn btn-ghost">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '6px', verticalAlign: 'middle'}}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Download CV
            </a>
            <a href="#publications" className="btn btn-ghost">View Publications</a>
          </div>
          <div className="social hero-rise d5">
            <a href="mailto:arafat.hossain@bauet.ac.bd" title="Email" aria-label="Email">@</a>
            <a href="https://scholar.google.com/citations?hl=en&user=vQ1koHAAAAAJ" target="_blank" rel="noreferrer" title="Google Scholar" aria-label="Google Scholar">G</a>
            <a href="https://www.linkedin.com/in/md-arafat-hossain-9730a1349" target="_blank" rel="noreferrer" title="LinkedIn" aria-label="LinkedIn">in</a>
            <a href="https://orcid.org/0009-0007-1879-7678" target="_blank" rel="noreferrer" title="ORCID iD" aria-label="ORCID iD">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" style={{ display: "block" }}>
                <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.745 3.024h1.49v11.854h-1.49V7.402zm6.758 5.927c0 1.93-.83 3.018-2.316 3.018h-1.637V7.402h1.666c1.436 0 2.287.973 2.287 2.923 0 1.583-.687 2.454-2.008 2.684 1.341.258 2.008 1.139 2.008 2.32zm-2.463-3.766h-.697v2.302h.697c.727 0 1.077-.393 1.077-1.15 0-.756-.35-1.152-1.077-1.152zm.072 4.148h-.769v2.399h.769c.794 0 1.18-.411 1.18-1.205 0-.783-.386-1.194-1.18-1.194z" />
              </svg>
            </a>
          </div>
          <div className="hero-stats hero-rise d6">
            <Stat value={12} suffix="+" label="Publications" />
            <Stat value={3} label="Theses" />
            <Stat value={5} suffix="+" label="Years teaching" />
            <Stat value={8} label="Research areas" />
          </div>
        </div>
      </div>
    </header>
  );
}
