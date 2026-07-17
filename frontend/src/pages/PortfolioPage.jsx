import { useState } from "react";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import About from "../components/About";
import Education from "../components/Education";
import Experience from "../components/Experience";
import Publications from "../components/Publications";
import Research from "../components/Research";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Affiliations from "../components/Affiliations";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import ChatWidget from "../components/ChatWidget";

export default function PortfolioPage({ theme, toggleTheme }) {
  const [filterTopic, setFilterTopic] = useState(null);

  const handleSelectTopic = (topic) => {
    setFilterTopic(topic);
    const target = document.getElementById("publications");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleClearFilter = () => {
    setFilterTopic(null);
  };

  return (
    <>
      <Nav theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <About onSelectInterest={handleSelectTopic} />
      <Education />
      <Publications filterTopic={filterTopic} onClearFilter={handleClearFilter} />
      <Research filterTopic={filterTopic} />
      <Experience />
      <Skills onSelectSkill={handleSelectTopic} />
      <Projects filterTopic={filterTopic} />
      <Affiliations />
      <Contact />
      <Footer />
      <ChatWidget />
    </>
  );
}
