import Navbar from "./components/layout/Navbar";
import ScrollProgress from "./components/layout/ScrollProgress";
import HeroSection from "./sections/Hero/HeroSection";

const sections = [
  {
    id: "about",
    title: "About Me",
    description: "My introduction and developer journey.",
  },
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
        <HeroSection />

        <section
          id="home"
          className="flex min-h-[75vh] items-center px-6 py-24"
        >
          <div className="mx-auto w-full max-w-7xl">
            <p
              className="font-semibold tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              PERSONAL DEVELOPER PORTFOLIO
            </p>

            <h1 className="mt-6 max-w-4xl text-5xl font-extrabold leading-tight tracking-tight sm:text-7xl">
              Turning ideas into
              <span
                className="block"
                style={{ color: "var(--accent)" }}
              >
                digital experiences.
              </span>
            </h1>

            <p
              className="mt-7 max-w-2xl text-lg leading-8"
              style={{ color: "var(--text-secondary)" }}
            >
              Exploring technology, building projects,
              solving problems and continuously growing
              as a developer.
            </p>

            <a
              href="#projects"
              className="mt-9 inline-flex rounded-xl px-7 py-3.5 font-semibold text-white transition hover:-translate-y-1"
              style={{ background: "var(--accent)" }}
            >
              Explore My Work
            </a>
          </div>
        </section>

        {/* Portfolio sections */}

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
                0{index + 1} / PORTFOLIO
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