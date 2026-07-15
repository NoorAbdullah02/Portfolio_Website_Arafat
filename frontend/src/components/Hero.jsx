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
              src="/profile.jpg"
              alt="Md. Arafat Hossain"
              className="herophoto-img"
            />
          </div>
        </div>
        <div className="herocontent">
          <div className="kicker mono hero-rise d1" style={{ color: "var(--cyan)", fontSize: 13, letterSpacing: 1.5, marginBottom: 18 }}>
            // SIGNAL ⟶ INSIGHT
          </div>
          <h1 className="hero-rise d2"><span className="grad">Md. Arafat Hossain</span><br /><em>engineer, researcher, educator</em></h1>
          <p className="role hero-rise d3">
            Assistant Professor working across antenna engineering, biomedical AI, IoT and renewable
            energy — designing systems that turn faint signals into reliable diagnoses.
          </p>
          <p className="institute hero-rise d3">
            Dept. of Information &amp; Communication Engineering, Bangladesh Army University of
            Engineering and Technology (BAUET)
          </p>
          <div className="heroactions hero-rise d4">
            <a href="#contact" className="btn btn-primary">Get in touch</a>
            <a href="/resume.pdf" download className="btn btn-ghost">Download resume</a>
            <a href="#publications" className="btn btn-ghost">View publications</a>
          </div>
          <div className="social hero-rise d5">
            <a href="mailto:arafat.hossain@bauet.ac.bd" title="Email" aria-label="Email">@</a>
            <a href="https://scholar.google.com/citations?hl=en&user=vQ1koHAAAAAJ" target="_blank" rel="noreferrer" title="Google Scholar" aria-label="Google Scholar">G</a>
            <a href="https://www.linkedin.com/in/md-arafat-hossain-9730a1349" target="_blank" rel="noreferrer" title="LinkedIn" aria-label="LinkedIn">in</a>
          </div>
          <div className="hero-stats hero-rise d6">
            <Stat value={15} suffix="+" label="Publications" />
            <Stat value={3} label="Theses" />
            <Stat value={5} suffix="+" label="Years teaching" />
            <Stat value={6} label="Research areas" />
          </div>
        </div>
      </div>
    </header>
  );
}
