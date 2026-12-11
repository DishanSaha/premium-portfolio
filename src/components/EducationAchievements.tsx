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
import SectionLabel from "@/components/SectionLabel";
import { Card } from "@/components/ui/card";
import { siteContent, type AchievementIcon } from "@/data/content";
import { cn } from "@/lib/utils";

const achievementIcons: Record<AchievementIcon, LucideIcon> = {
  award: Award,
  "badge-check": BadgeCheck,
  trophy: Trophy,
  star: Star,
};

const iconTileClasses = [
  "bg-coral-soft text-coral-deep",
  "bg-teal-soft text-teal-deep",
  "bg-yellow text-navy",
  "bg-coral-soft text-coral-deep",
] as const;

export default function EducationAchievements() {
  const { education, achievements } = siteContent;
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-t border-line bg-white"
    >
      <div className="container-page py-20 sm:py-24 lg:py-32">
        <Reveal>
          <SectionLabel index="04" label="Education & Achievements" />
          <h2
            id="education-heading"
            className="mt-4 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-tight tracking-[-0.03em] text-navy"
          >
            {education.sectionHeading}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-10 lg:gap-16">
          <div>
            <Reveal>
              <h3 className="font-display text-xl font-bold text-navy">
                {education.heading}
              </h3>
            </Reveal>
            <ol className="relative mt-8 border-l-2 border-coral/30">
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
                    duration: shouldReduceMotion ? 0 : 0.5,
                    ease: "easeOut",
                    delay: index * 0.08,
                  }}
                  className="relative pb-8 pl-7 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-2 size-4 rounded-full border-4 border-white bg-coral"
                  />
                  <p className="font-display text-[17px] font-bold leading-snug text-navy">
                    {entry.qualification}
                  </p>
                  <p className="mt-1.5 text-[15px] text-muted">
                    {entry.institution}
                  </p>
                  <p className="mt-1 text-sm font-medium text-coral-deep">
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
                    <article className="h-full">
                      <Card className="h-full rounded-[20px] border border-line bg-card p-5 ring-0 transition-[transform,border-color] duration-200 motion-safe:hover:-translate-y-1 hover:border-teal-deep">
                        <span
                          className={cn(
                            "flex size-10 items-center justify-center rounded-[12px]",
                            iconTileClasses[index % iconTileClasses.length],
                          )}
                        >
                          <Icon
                            aria-hidden="true"
                            strokeWidth={1.75}
                            className="size-5"
                          />
                        </span>
                        <h4 className="mt-3 text-[15px] font-semibold leading-snug text-navy">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-sm text-muted">{item.year}</p>
                      </Card>
                    </article>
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
