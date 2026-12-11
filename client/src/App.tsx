
import Navbar from "./components/layout/Navbar";
import ScrollProgress from "./components/layout/ScrollProgress";

import HeroSection from "./sections/Hero/HeroSection";
import AboutSection from "./sections/About/AboutSection";
import EducationSection from "./sections/Education/EducationSection";
import SkillsSection from "./sections/Skills/SkillsSection";
import ProjectsSection from "./sections/Projects/ProjectsSection";
import ExperienceSection from "./sections/Experience/ExperienceSection";
import AchievementsSection from "./sections/Achievements/AchievementsSection";
import ContactSection from "./sections/Contact/ContactSection";
import GitHubActivitySection from "./sections/GitHub/GitHubActivitySection";

function App() {
  return (
    <>
      <ScrollProgress />

      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <AchievementsSection />
        <GitHubActivitySection />
        <ContactSection />
      </main>
    </>
  );
}

export default App;
