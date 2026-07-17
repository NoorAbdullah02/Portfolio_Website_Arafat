import useFadeIn from "./useFadeIn";
import { projects } from "../data/data";

const RoverIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="proj-svg">
    <circle cx="4" cy="18" r="2" />
    <circle cx="12" cy="18" r="2" />
    <circle cx="20" cy="18" r="2" />
    <path d="M4 16h16v-4H4z" />
    <path d="M7 12V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v6" />
    <circle cx="12" cy="7" r="1.5" />
    <line x1="12" y1="4" x2="12" y2="2" />
  </svg>
);

const DroneIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="proj-svg">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
    <path d="m4.93 4.93 2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
  </svg>
);

const ShopIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="proj-svg">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

function getProjectIcon(iconName) {
  if (iconName === "rover") return <RoverIcon />;
  if (iconName === "drone") return <DroneIcon />;
  if (iconName === "shop") return <ShopIcon />;
  return <ShopIcon />;
}

function matchesTopic(item, topic) {
  if (!topic) return true;
  const t = topic.toLowerCase();
  
  if (item.icon === "rover") {
    // Project 1: MARS Rover (Robotics & IoT)
    return t === "robotics" || 
           t === "internet of things (iot)" || 
           t === "iot" || 
           t === "rf control" || 
           t === "android app" || 
           t === "web dashboard" ||
           t === "proteus" ||
           t === "cisco packet tracer" ||
           t === "origin";
  }
  if (item.icon === "drone") {
    // Project 2: Surveillance Drone (Defense & Image Processing)
    return t === "defense" || 
           t === "image processing" || 
           t === "aerodynamics" || 
           t === "solidworks" || 
           t === "cst studio suite" || 
           t === "cst" ||
           t === "matlab";
  }
  if (item.icon === "shop") {
    // Project 3: E-commerce Site (Web)
    return t === "web" || 
           t === "html/css/bootstrap" || 
           t === "sql" || 
           t === "database" || 
           t === "web dev";
  }
  return false;
}

export default function Projects({ filterTopic }) {
  const fadeRef = useFadeIn();
  const filteredProjects = projects.filter(p => matchesTopic(p, filterTopic));

  // If a filter is active and no projects match, hide the section entirely
  if (filterTopic && filteredProjects.length === 0) {
    return null;
  }

  return (
    <section id="projects">
      <div className="wrap">
        <div className="eyebrow">Projects</div>
        <h2 className="sec-title">Technical Projects</h2>
        <div className="proj-grid fade stagger" ref={fadeRef}>
          {filteredProjects.map((p) => (
            <div className="proj-card spot" key={p.title}>
              <div className="proj-header">
                <div className="proj-icon-wrap">
                  {getProjectIcon(p.icon)}
                </div>
                <div className="proj-tag">{p.tag}</div>
              </div>
              <div className="proj-title">{p.title}</div>
              <div className="proj-desc">{p.desc}</div>
              {p.tech && (
                <div className="proj-tech-row">
                  {p.tech.map((t) => (
                    <span className="tech-badge" key={t}>{t}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
