
import Navbar from "./components/layout/Navbar";
import ScrollProgress from "./components/layout/ScrollProgress";

import HeroSection from "./sections/Hero/HeroSection";
import AboutSection from "./sections/About/AboutSection";
import EducationSection from "./sections/Education/EducationSection";
import SkillsSection from "./sections/Skills/SkillsSection";
import ProjectsSection from "./sections/Projects/ProjectsSection";
import ExperienceSection from "./sections/Experience/ExperienceSection";
import AchievementsSection from "./sections/Achievements/AchievementsSection";

const sections = [

  {
    id: "projects",
    title: "Projects",
    description: "Applications and products I have developed.",
  },
  {
    id: "experience",
    title: "Experience",
    description: "My professional and practical experience.",
  },
  {
    id: "achievements",
    title: "Achievements",
    description: "Certifications, awards and milestones.",
  },
  {
    id: "contact",
    title: "Contact Me",
    description: "Let's connect and build something meaningful.",
  },
];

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

        {/* Remaining Portfolio Sections */}
        {sections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            className="glass-background scroll-mt-24 border-t px-6 py-24"
            style={{
              borderColor: "var(--border)",
              background:
                index % 2 === 0
                  ? "var(--surface)"
                  : "var(--background)",
            }}
          >
            <div className="glass-background mx-auto max-w-7xl">
              <span
                className="glass-background text-sm font-semibold tracking-widest"
                style={{ color: "var(--accent)" }}
              >
                {String(index + 2).padStart(2, "0")} / PORTFOLIO
              </span>

              <h2 className="glass-background mt-4 text-4xl font-bold sm:text-5xl">
                {section.title}
              </h2>

              <p
                className="glass-background mt-5 max-w-xl text-lg leading-8"
                style={{ color: "var(--text-secondary)" }}
              >
                {section.description}
              </p>
            </div>
          </section>
        ))}
      </main>
    </>
  );
}

export default App;