import { motion, useReducedMotion } from "motion/react";

import {
  Code2,
  Lightbulb,
  Users,
  ArrowUpRight,
} from "lucide-react";

import { aboutData } from "./aboutData";

const icons = [Code2, Lightbulb, Users];

function AboutSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="px-5 py-24 sm:px-8 lg:px-10"
      style={{ background: "var(--surface)" }}
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}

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
            {aboutData.label}
          </p>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            {aboutData.title}
            <span style={{ color: "var(--accent)" }}>.</span>
          </h2>

          <p
            className="mt-5 max-w-2xl text-base leading-8 sm:text-lg"
            style={{ color: "var(--text-secondary)" }}
          >
            {aboutData.description}
          </p>
        </motion.div>

        {/* Main content */}

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">

          {/* Story */}

          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 0.6 }}
            className="space-y-6"
          >
            {aboutData.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-8"
                style={{ color: "var(--text-secondary)" }}
              >
                {paragraph}
              </p>
            ))}

            <a
              href="#contact"
              className="inline-flex items-center gap-2 pt-3 font-semibold transition hover:gap-4"
              style={{ color: "var(--accent)" }}
            >
              Let's connect
              <ArrowUpRight size={18} />
            </a>
          </motion.div>

          {/* Highlight cards */}

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {aboutData.highlights.map((item, index) => {
              const Icon = icons[index];

              return (
                <motion.div
                  key={item.number}
                  initial={{
                    opacity: 0,
                    x: reduceMotion ? 0 : 25,
                  }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.5,
                    delay: reduceMotion ? 0 : index * 0.12,
                  }}
                  whileHover={reduceMotion ? {} : { y: -5 }}
                  className="rounded-2xl border p-6 transition-shadow hover:shadow-lg"
                  style={{
                    background: "var(--background)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className="grid size-12 place-items-center rounded-xl"
                      style={{
                        background: "var(--surface-secondary)",
                        color: "var(--accent)",
                      }}
                    >
                      <Icon size={23} />
                    </div>

                    <span
                      className="text-sm font-bold"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold">
                    {item.title}
                  </h3>

                  <p
                    className="mt-2 text-sm leading-7"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}

export default AboutSection;