import ThemeToggle from "./components/layout/ThemeToggle";

function App() {
  return (
    <main
      className="min-h-screen px-6 py-12"
      style={{ background: "var(--background)" }}
    >
      <div className="mx-auto max-w-5xl">

        <header className="flex items-center justify-between">
          <h1 className="text-xl font-bold">
            Portfolio<span style={{ color: "var(--accent)" }}>.</span>
          </h1>

          <ThemeToggle />
        </header>

        <section className="py-24">

          <p
            className="font-semibold"
            style={{ color: "var(--accent)" }}
          >
            PERSONAL DEVELOPER PORTFOLIO
          </p>

          <h2 className="mt-5 text-4xl font-bold sm:text-6xl">
            Turning ideas into
            <span
              className="block"
              style={{ color: "var(--accent)" }}
            >
              digital experiences.
            </span>
          </h2>

          <p
            className="mt-6 max-w-2xl text-lg leading-8"
            style={{ color: "var(--text-secondary)" }}
          >
            A developer passionate about building meaningful
            digital products, solving problems and continuously
            learning new technologies.
          </p>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">

            {["Education", "Projects", "Achievements"].map((item) => (
              <div
                key={item}
                className="rounded-2xl border p-7 transition duration-300 hover:-translate-y-2"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow)",
                }}
              >
                <h3 className="text-xl font-bold">{item}</h3>

                <p
                  className="mt-3"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Explore my {item.toLowerCase()} journey.
                </p>
              </div>
            ))}

          </div>
        </section>
      </div>
    </main>
  );
}

export default App;