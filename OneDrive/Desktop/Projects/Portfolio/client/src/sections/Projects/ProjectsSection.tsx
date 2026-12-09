import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ExternalLink,
  Code2,
} from "lucide-react";
import { projects } from "./projectsData";

export default function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="glass-background scroll-mt-24 border-t px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-500">
            My Work
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Featured Projects<span className="text-blue-500">.</span>
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted-foreground)]">
            A collection of projects where I explore technologies,
            solve problems, and turn ideas into applications.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 30 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : index * 0.1,
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -6 }}
              className="glass-panel group flex flex-col rounded-2xl p-7 transition-shadow duration-300 hover:shadow-xl"
            >
              {/* Card Header */}
              <div className="mb-6 flex items-start justify-between">
                <div className="rounded-xl bg-blue-500/10 p-3 text-blue-500">
                  <Code2 size={27} />
                </div>

                <span className="text-sm font-medium text-[var(--muted-foreground)]">
                  0{index + 1}
                </span>
              </div>

              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-500">
                {project.category}
              </p>

              <h3 className="mb-3 text-2xl font-bold">
                {project.title}
              </h3>

              <p className="mb-6 leading-7 text-[var(--muted-foreground)]">
                {project.description}
              </p>

              {/* Highlights */}
              <ul className="mb-6 space-y-2">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    {highlight}
                  </li>
                ))}
              </ul>

              {/* Technologies */}
              <div className="mt-auto flex flex-wrap gap-2 border-t border-[var(--glass-border)] pt-5">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3 py-1.5 text-xs font-medium"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* Links */}
              {(project.githubUrl || project.liveUrl) && (
                <div className="mt-5 flex items-center gap-5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-blue-500"
                    >
                      <Code2 size={17} />
                      GitHub
                      <ArrowUpRight size={15} />
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-blue-500"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}