import { useState, useEffect } from "react";

const LINKS = [
  ["#about", "About"],
  ["#education", "Education"],
  ["#experience", "Experience"],
  ["#publications", "Publications"],
  ["#research", "Research"],
  ["#skills", "Skills"],
  ["#projects", "Projects"],
  ["#contact", "Contact"],
];

const SECTION_IDS = LINKS.map(([href]) => href.slice(1));

const DownloadIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

export default function Nav({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? (doc.scrollTop / max) * 100 : 0);

      const mid = window.scrollY + window.innerHeight * 0.32;
      let current = "";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= mid) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <div className="wrap navrow">
        <div className="brand">Arafat<span className="dot">.</span>Hossain</div>
        <div className="navlinks">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className={active === href.slice(1) ? "active" : ""}>{label}</a>
          ))}
        </div>
        <div className="navtools">
          <a href="/resume.pdf" download className="navresume">
            <DownloadIcon />
            <span className="navresume-label">Resume</span>
            <span className="navresume-label-short">CV</span>
          </a>
          <button
            className="themebtn"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to paper mode" : "Switch to night mode"}
            title={theme === "light" ? "Paper mode" : "Night mode"}
          >
            {theme === "light" ? "☀" : "☾"}
          </button>
          <button className="menubtn" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
      <div id="mobilemenu" className={open ? "open" : ""}>
        <div className="menu-inner">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="menu-resume" href="/resume.pdf" download onClick={() => setOpen(false)}>
            Download resume ↓
          </a>
        </div>
      </div>
    </nav>
  );
}
