
import Navbar from "./components/layout/Navbar";
import ScrollProgress from "./components/layout/ScrollProgress";

import HeroSection from "./sections/Hero/HeroSection";
import AboutSection from "./sections/About/AboutSection";

const sections = [
  {
    id: "education",
    title: "Education",
    description: "My academic background and learning journey.",
  },
  {
    id: "skills",
    title: "Technical Skills",
    description: "Technologies, tools and programming languages.",
  },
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
        {/* Hero Section */}
        <HeroSection />

        {/* About Section */}
        <AboutSection />

        {/* Remaining Portfolio Sections */}
        {sections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-24 border-t px-6 py-24"
            style={{
              borderColor: "var(--border)",
              background:
                index % 2 === 0
                  ? "var(--surface)"
                  : "var(--background)",
            }}
          >
            <div className="mx-auto max-w-7xl">
              <span
                className="text-sm font-semibold tracking-widest"
                style={{ color: "var(--accent)" }}
              >
                {String(index + 2).padStart(2, "0")} / PORTFOLIO
              </span>

              <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
                {section.title}
              </h2>

              <p
                className="mt-5 max-w-xl text-lg leading-8"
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