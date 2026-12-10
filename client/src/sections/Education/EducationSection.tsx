import { motion, useReducedMotion } from "motion/react";
import { GraduationCap, BookOpen, CalendarDays } from "lucide-react";

import { educationData } from "./educationData";

function EducationSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="glass-background scroll-mt-24 px-5 py-24 sm:px-8 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
        >
          <p
            className="text-sm font-bold tracking-[0.25em]"
            style={{ color: "var(--accent)" }}
          >
            MY ACADEMIC JOURNEY
          </p>

          <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">
            Education<span style={{ color: "var(--accent)" }}>.</span>
          </h2>

          <p
            className="mt-5 max-w-2xl text-base leading-8 sm:text-lg"
            style={{ color: "var(--text-secondary)" }}
          >
            My educational background and the learning experiences
            that have shaped my development journey.
          </p>
        </motion.div>

        {/* Education cards */}

        <div className="relative mt-14 space-y-8">
          <div
            className="absolute bottom-8 left-6 top-8 hidden w-px sm:block"
            style={{ background: "var(--border)" }}
          />

          {educationData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{
                opacity: 0,
                x: reduceMotion ? 0 : -25,
              }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : index * 0.15,
              }}
              className="relative sm:pl-16"
            >
              <div
                className="absolute left-0 top-7 z-10 hidden size-12 place-items-center rounded-full border sm:grid"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--accent)",
                  color: "var(--accent)",
                }}
              >
                <GraduationCap size={22} />
              </div>

              <div className="glass-panel rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold"
                    style={{
                      background: "var(--surface-secondary)",
                      color: "var(--accent)",
                    }}
                  >
                    <CalendarDays size={14} />
                    {item.duration}
                  </span>

                  <span
                    className="rounded-full px-3 py-1.5 text-xs font-semibold"
                    style={{
                      background: "var(--surface-secondary)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {item.status}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold sm:text-2xl">
                  {item.degree}
                </h3>

                <p
                  className="mt-2 flex items-center gap-2 font-medium"
                  style={{ color: "var(--accent)" }}
                >
                  <BookOpen size={17} />
                  {item.institution}
                </p>

                <p
                  className="mt-5 max-w-3xl text-sm leading-7 sm:text-base"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default EducationSection;