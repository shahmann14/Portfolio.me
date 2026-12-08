
import { motion, useReducedMotion } from "motion/react";

import {
  Code2,
  Server,
  Database,
  Wrench,
  ArrowUpRight,
} from "lucide-react";

import { skillCategories } from "./skillsData";

const categoryIcons = [Code2, Server, Database, Wrench];

function SkillsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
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
            WHAT I WORK WITH
          </p>

          <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">
            Technical Skills
            <span style={{ color: "var(--accent)" }}>.</span>
          </h2>

          <p
            className="mt-5 max-w-2xl text-base leading-8 sm:text-lg"
            style={{ color: "var(--text-secondary)" }}
          >
            Technologies, tools, and frameworks I use while
            learning and building digital products.
          </p>
        </motion.div>

        {/* Skill categories */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[index] ?? Code2;

            return (
              <motion.div
                key={category.title}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 30,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.55,
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
                whileHover={reduceMotion ? {} : { y: -6 }}
                className="glass-panel rounded-3xl p-6 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <div
                    className="grid size-13 place-items-center rounded-2xl"
                    style={{
                      background: "var(--surface-secondary)",
                      color: "var(--accent)",
                    }}
                  >
                    <Icon size={25} />
                  </div>

                  <ArrowUpRight
                    size={20}
                    style={{ color: "var(--text-secondary)" }}
                  />
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {category.title}
                </h3>

                <p
                  className="mt-2 text-sm leading-7"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {category.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl border px-3 py-2 text-sm font-medium transition hover:-translate-y-1"
                      style={{
                        background: "var(--glass-bg)",
                        borderColor: "var(--glass-border)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
