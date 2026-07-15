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
import References from "../components/References";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import ChatWidget from "../components/ChatWidget";

export default function PortfolioPage({ theme, toggleTheme }) {
  return (
    <>
      <Nav theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <About />
      <Education />
      <Experience />
      <Publications />
      <Research />
      <Skills />
      <Projects />
      <Affiliations />
      <References />
      <Contact />
      <Footer />
      <ChatWidget />
    </>
  );
}
