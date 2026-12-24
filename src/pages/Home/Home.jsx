import { useEffect } from "react";
import { useLocation, useOutletContext } from "react-router-dom";
import Hero from "../../sections/Hero/Hero";
import About from "../../sections/About/About";
import Expertise from "../../sections/Expertise/Expertise";
import ScrollCards from "../../sections/ScrollCards/ScrollCards";
import ExperienceSection from "../../sections/Experience/Experience";
import EducationSection from "../../sections/Education/Education";
import ContactSection from "../../sections/Contact/Contact";
import TravelCard from "../../components/Lanyard/TravelCard";

const Home = () => {
  const location = useLocation();
  const outletContext = useOutletContext();
  const introDone = outletContext?.introDone ?? true;

  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 60);
      }
    }
  }, [location.state]);

  return (
    <main id="main-content">
      {introDone && <TravelCard />}
      <Hero />
      <About />
      <Expertise />
      <ScrollCards />
      <ExperienceSection />
      <EducationSection />
      <ContactSection />
    </main>
  );
};

export default Home;
