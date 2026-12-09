import { motion, useReducedMotion } from "motion/react";
import { BriefcaseBusiness } from "lucide-react";
import { experiences } from "./experienceData";

export default function ExperienceSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="glass-background scroll-mt-24 border-t px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-500">
            My Journey
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Experience<span className="text-blue-500">.</span>
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-[var(--muted-foreground)]">
            My professional journey, learning experiences, and opportunities
            to grow as a developer.
          </p>
        </motion.div>

        {experiences.length > 0 ? (
          <div className="relative space-y-8 border-l border-blue-500/30 pl-8">
            {experiences.map((experience, index) => (
              <motion.article
                key={`${experience.organization}-${index}`}
                initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-panel relative rounded-2xl p-7"
              >
                <span className="absolute -left-[2.55rem] top-8 h-4 w-4 rounded-full border-4 border-[var(--background)] bg-blue-500" />

                <div className="mb-4 flex items-start gap-4">
                  <div className="rounded-xl bg-blue-500/10 p-3 text-blue-500">
                    <BriefcaseBusiness size={24} />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold">{experience.role}</h3>
                    <p className="mt-1 text-sm text-blue-500">
                      {experience.organization}
                    </p>
                  </div>
                </div>

                <div className="mb-4 flex flex-wrap gap-3 text-sm text-[var(--muted-foreground)]">
                  <span>{experience.type}</span>
                  <span>•</span>
                  <span>{experience.duration}</span>
                </div>

                <p className="mb-4 leading-7 text-[var(--muted-foreground)]">
                  {experience.description}
                </p>

                <ul className="space-y-2">
                  {experience.responsibilities.map((item) => (
                    <li key={item} className="flex gap-2 text-sm">
                      <span className="text-blue-500">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="glass-panel rounded-2xl p-8 text-center">
            <BriefcaseBusiness
              size={32}
              className="mx-auto mb-4 text-blue-500"
            />
            <h3 className="text-xl font-semibold">Your journey starts here</h3>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-[var(--muted-foreground)]">
              Professional experience and internships will appear here as
              you add them.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}