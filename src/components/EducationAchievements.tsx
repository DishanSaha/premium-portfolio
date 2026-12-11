"use client";

import {
  Award,
  BadgeCheck,
  Star,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Reveal from "@/components/Reveal";
import { siteContent, type AchievementIcon } from "@/data/content";

const achievementIcons: Record<AchievementIcon, LucideIcon> = {
  award: Award,
  "badge-check": BadgeCheck,
  trophy: Trophy,
  star: Star,
};

export default function EducationAchievements() {
  const { education, achievements } = siteContent;
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-t border-line bg-white"
    >
      <div className="container-page py-20 sm:py-24">
        <Reveal>
          <h2
            id="education-heading"
            className="font-display text-[32px] font-bold leading-tight tracking-[-0.01em] text-navy sm:text-[36px]"
          >
            {education.sectionHeading}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <h3 className="font-display text-xl font-bold text-navy">
                {education.heading}
              </h3>
            </Reveal>
            <ol className="mt-6 border-l border-navy/30 pl-7">
              {education.items.map((entry, index) => (
                <motion.li
                  key={`${entry.qualification}-${entry.period}`}
                  initial={{
                    opacity: 0,
                    y: shouldReduceMotion ? 0 : 24,
                  }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.5,
                    ease: "easeOut",
                    delay: index * 0.1,
                  }}
                  className="relative pb-8 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[34px] h-3 w-3 rounded-full bg-orange"
                  />
                  <p className="font-display text-[17px] font-bold leading-snug text-navy">
                    {entry.qualification}
                  </p>
                  <p className="mt-1.5 text-[15px] text-muted">
                    {entry.institution}
                  </p>
                  <p className="mt-1 text-sm font-medium text-orange-deep">
                    {entry.period}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>

          <div className="md:border-l md:border-line md:pl-8 lg:pl-12">
            <Reveal delay={0.08}>
              <h3 className="font-display text-xl font-bold text-navy">
                {achievements.heading}
              </h3>
            </Reveal>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {achievements.items.map((item, index) => {
                const Icon = achievementIcons[item.icon];

                return (
                  <Reveal
                    key={item.title}
                    delay={index * 0.08}
                    className="h-full"
                  >
                    <motion.article
                      tabIndex={-1}
                      whileHover={
                        shouldReduceMotion ? undefined : { y: -4 }
                      }
                      whileTap={
                        shouldReduceMotion ? undefined : { scale: 0.98 }
                      }
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="h-full rounded-xl border border-line bg-card p-5 shadow-sm transition-colors hover:border-blue"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-tint">
                        <Icon
                          aria-hidden="true"
                          strokeWidth={1.75}
                          className="h-5 w-5 text-blue"
                        />
                      </span>
                      <h4 className="mt-3 text-[15px] font-semibold leading-snug text-navy">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm text-muted">{item.year}</p>
                    </motion.article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
