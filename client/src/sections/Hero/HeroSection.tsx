import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Mail,
  MapPin,
} from "lucide-react";

import { Github, Linkedin } from "lucide-brands";

import { motion, useReducedMotion } from "motion/react";

import { profile } from "../../data/profile";
import { useTypewriter } from "../../hooks/useTypewriter";

function HeroSection() {
  const typedRole = useTypewriter(profile.roles);
  const reduceMotion = useReducedMotion();

  const entrance = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 30,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const transition = {
    duration: reduceMotion ? 0 : 0.7,
    ease: "easeOut" as const,
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-76px)] items-center overflow-hidden px-5 py-20 sm:px-8 lg:px-10"
    >
      {/* Decorative background */}

      <div
        className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--accent)" }}
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">

        {/* Introduction */}

        <motion.div
          initial="hidden"
          animate="visible"
          variants={entrance}
          transition={transition}
        >
          <div
            className="mb-7 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium"
            style={{
              borderColor: "var(--border)",
              background: "var(--surface)",
              color: "var(--text-secondary)",
            }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-50"
                style={{ background: "#22c55e" }}
              />
              <span
                className="relative inline-flex h-2.5 w-2.5 rounded-full"
                style={{ background: "#22c55e" }}
              />
            </span>

            Open to opportunities
          </div>

          <p
            className="text-lg font-semibold"
            style={{ color: "var(--accent)" }}
          >
            {profile.greeting}
          </p>

          <h1 className="mt-3 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            {profile.name}
            <span style={{ color: "var(--accent)" }}>.</span>
          </h1>

          <div className="mt-7 min-h-10 text-xl font-semibold sm:text-2xl">
            <span style={{ color: "var(--text-secondary)" }}>
              I'm a{" "}
            </span>

            <span style={{ color: "var(--accent)" }}>
              {typedRole}
            </span>

            <span className="ml-1 animate-pulse">|</span>
          </div>

          <p
            className="mt-6 max-w-xl text-base leading-8 sm:text-lg"
            style={{ color: "var(--text-secondary)" }}
          >
            {profile.description}
          </p>

          <div
            className="mt-6 flex items-center gap-2 text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            <MapPin size={17} />
            {profile.location}
          </div>

          {/* Main actions */}

          <div className="mt-9 flex flex-wrap gap-4">

            <motion.a
              href="#projects"
              whileHover={reduceMotion ? {} : { y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-semibold text-white shadow-lg"
              style={{
                background: "var(--accent)",
                boxShadow: "var(--shadow)",
              }}
            >
              Explore Projects
              <ArrowUpRight size={18} />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={reduceMotion ? {} : { y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 font-semibold"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface)",
                color: "var(--text-primary)",
              }}
            >
              Contact Me
              <Mail size={18} />
            </motion.a>

          </div>

          {/* Social links */}

          <div className="mt-10 flex items-center gap-5">

            <span
              className="text-sm font-medium"
              style={{ color: "var(--text-secondary)" }}
            >
              Find me on
            </span>

            {profile.socials
              .filter((social) => social.url.trim() !== "")
              .map((social) => {
                const Icon =
                  social.name === "GitHub"
                    ? Github
                    : social.name === "LinkedIn"
                      ? Linkedin
                      : Code2;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="transition hover:-translate-y-1"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <Icon size={21} />
                  </a>
                );
              })}

          </div>
        </motion.div>

        {/* Profile image */}

        <motion.div
          initial={{
            opacity: 0,
            scale: reduceMotion ? 1 : 0.9,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
            delay: reduceMotion ? 0 : 0.2,
          }}
          className="relative mx-auto w-full max-w-md"
        >
          <div
            className="absolute -inset-5 rounded-[2.5rem] opacity-30 blur-2xl"
            style={{ background: "var(--accent)" }}
          />

          <div
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-4 shadow-2xl"
            style={{
              borderColor: "var(--surface)",
              background: "var(--surface-secondary)",
              boxShadow: "var(--shadow)",
            }}
          >
            <img
              src="/images/profile.jpg"
              alt={`${profile.name} - Developer portrait`}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Floating card */}

          <motion.div
            animate={
              reduceMotion
                ? {}
                : { y: [0, -10, 0] }
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-6 -left-5 rounded-2xl border p-4 shadow-xl sm:-left-10"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="grid size-11 place-items-center rounded-xl"
                style={{
                  background: "var(--surface-secondary)",
                  color: "var(--accent)",
                }}
              >
                <Code2 size={23} />
              </div>

              <div>
                <p className="font-bold">Always Learning</p>
                <p
                  className="text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Growing through code
                </p>
              </div>
            </div>
          </motion.div>

          {/* Decorative corner icon */}

          <div
            className="absolute -right-4 -top-4 grid size-14 place-items-center rounded-2xl shadow-lg"
            style={{
              background: "var(--accent)",
              color: "#ffffff",
            }}
          >
            <ArrowDownRight size={28} />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium md:flex"
        style={{ color: "var(--text-secondary)" }}
      >
        Scroll to explore
        <ArrowDown size={15} />
      </a>
    </section>
  );
}

export default HeroSection;