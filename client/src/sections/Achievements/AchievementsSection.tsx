import { motion, useReducedMotion } from "motion/react";
import {
  Trophy,
  Award,
  Medal,
} from "lucide-react";
import { achievements } from "./achievementsData";

const achievementIcons = [Trophy, Award, Medal];

export default function AchievementsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="achievements"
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
            Milestones
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Achievements<span className="text-blue-500">.</span>
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-[var(--muted-foreground)]">
            Competitions, milestones, and experiences that have helped me
            grow and challenge myself.
          </p>
        </motion.div>

        <div className="grid gap-7 md:grid-cols-2">
          {achievements.map((achievement, index) => {
            const Icon = achievementIcons[index % achievementIcons.length];

            return (
              <motion.article
                key={achievement.title}
                initial={
                  shouldReduceMotion ? false : { opacity: 0, y: 25 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.1,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                className="glass-panel rounded-2xl p-7 transition-shadow hover:shadow-xl"
              >
                <div className="mb-6 flex items-start justify-between">
                  <div className="rounded-xl bg-blue-500/10 p-3 text-blue-500">
                    <Icon size={28} />
                  </div>

                  <span className="rounded-full border border-[var(--glass-border)] px-3 py-1 text-xs font-medium text-[var(--muted-foreground)]">
                    {achievement.year}
                  </span>
                </div>

                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-500">
                  {achievement.category}
                </p>

                <h3 className="text-2xl font-bold">
                  {achievement.title}
                </h3>

                <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                  {achievement.organization}
                </p>

                <p className="mt-5 leading-7 text-[var(--muted-foreground)]">
                  {achievement.description}
                </p>

                <ul className="mt-5 space-y-3 border-t border-[var(--glass-border)] pt-5">
                  {achievement.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm">
                      <span className="font-bold text-blue-500">✓</span>
                      <span className="text-[var(--muted-foreground)]">
                        {highlight}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}