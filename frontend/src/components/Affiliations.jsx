import useFadeIn from "./useFadeIn";
import { affiliations, awards } from "../data/data";

const TrophyIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="bold-icon">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34" />
    <path d="M12 2a6 6 0 0 1 6 6c0 3.3-2 6-6 6S6 11.3 6 8a6 6 0 0 1 6-6z" />
  </svg>
);

const MedalIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="bold-icon">
    <circle cx="12" cy="8" r="7" />
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
  </svg>
);

const GradCapIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="bold-icon">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
  </svg>
);

const BriefcaseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="bold-icon">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const CompassIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="bold-icon">
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </svg>
);

const CodeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="bold-icon">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

function getAffiliationIcon(org) {
  const o = org.toLowerCase();
  if (o.includes("ieee")) return <BriefcaseIcon />;
  if (o.includes("ict club")) return <CodeIcon />;
  if (o.includes("career club")) return <CompassIcon />;
  return <BriefcaseIcon />;
}

function getAwardIcon(role, org) {
  const r = role.toLowerCase();
  const o = org.toLowerCase();
  if (r.includes("scholarship") || o.includes("scholarship")) return <GradCapIcon />;
  if (r.includes("champion")) return <TrophyIcon />;
  if (r.includes("runners-up") || r.includes("runner") || r.includes("4th")) return <MedalIcon />;
  return <TrophyIcon />;
}

export default function Affiliations() {
  const fadeRef = useFadeIn();
  const fadeRef2 = useFadeIn();
  return (
    <section id="affiliations">
      <div className="wrap">
        <div className="eyebrow">Affiliations &amp; Awards</div>
        <h2 className="sec-title">Service and Recognition</h2>
        <div className="flat-grid fade stagger" ref={fadeRef} style={{ marginBottom: 36 }}>
          {affiliations.map((a) => (
            <div className="flat-item spot" key={a.role + a.org}>
              <div className="flat-item-inner">
                <div className="flat-icon-wrap">
                  {getAffiliationIcon(a.org)}
                </div>
                <div className="flat-content">
                  <div className="flat-role">{a.role}</div>
                  <div className="flat-org">{a.org}</div>
                  <div className="flat-meta">{a.meta}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flat-grid fade stagger" ref={fadeRef2}>
          {awards.map((a, i) => (
            <div className="flat-item spot" key={i}>
              <div className="flat-item-inner">
                <div className="flat-icon-wrap">
                  {getAwardIcon(a.role, a.org)}
                </div>
                <div className="flat-content">
                  <div className="flat-role">{a.role}</div>
                  <div className="flat-org">{a.org}</div>
                  <div className="flat-meta">{a.meta}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
