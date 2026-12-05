
function App() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-20">

      <div className="mx-auto max-w-5xl">

        <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
          Personal Developer Portfolio
        </span>

        <h1 className="mt-8 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
          Building ideas into
          <span className="block text-blue-600">
            digital experiences.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Welcome to my personal portfolio. Explore my
          education, technical skills, projects, achievements
          and coding journey.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
          >
            Explore Projects
          </a>

          <a
            href="#contact"
            className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-600"
          >
            Contact Me
          </a>
        </div>

        <div className="mt-20 grid gap-5 sm:grid-cols-3">

          {[
            {
              title: 'Education',
              description: 'My academic journey',
            },
            {
              title: 'Projects',
              description: 'Things I have built',
            },
            {
              title: 'Coding',
              description: 'My problem-solving journey',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <h2 className="text-xl font-bold text-slate-900">
                {item.title}
              </h2>

              <p className="mt-2 text-slate-500">
                {item.description}
              </p>
            </div>
          ))}

        </div>
      </div>

    </main>
  )
}

export default App