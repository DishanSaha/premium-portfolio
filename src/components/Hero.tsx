"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { siteContent } from "@/data/content";

const ease = "easeOut" as const;

export default function Hero() {
  const { hero } = siteContent;
  const shouldReduceMotion = useReducedMotion() ?? false;

  const highlightIndex = hero.heading
    .toLowerCase()
    .indexOf(hero.highlight.toLowerCase());
  const highlighted =
    highlightIndex >= 0 ? hero.highlight.split(" ") : [];
  const before =
    highlightIndex >= 0 ? hero.heading.slice(0, highlightIndex) : hero.heading;
  const after =
    highlightIndex >= 0
      ? hero.heading.slice(highlightIndex + hero.highlight.length)
      : "";

  return (
    <section id="top" aria-labelledby="hero-heading" className="bg-canvas">
      <div className="container-page pt-24 pb-28">
        <motion.p
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="text-sm font-semibold uppercase tracking-[0.08em] text-blue"
        >
          {hero.eyebrow}
        </motion.p>

        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease, delay: 0.1 }}
          className="mt-5 max-w-[16ch] font-display text-[clamp(40px,6vw,72px)] font-bold leading-[1.05] tracking-[-0.02em] text-navy"
        >
          {before}
          {highlighted.map((word, index) => (
            <Fragment key={`${word}-${index}`}>
              <span className="relative inline-block">
                <span className="relative z-10">{word}</span>
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-[0.06em] h-[0.22em] origin-left bg-orange"
                  initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
                  animate={{ scaleX: 1 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.5,
                          ease,
                          delay: 0.6 + index * 0.08,
                        }
                  }
                />
              </span>
              {index < highlighted.length - 1 ? " " : null}
            </Fragment>
          ))}
          {after}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease, delay: 0.2 }}
          className="mt-6 max-w-[56ch] text-[19px] leading-relaxed text-muted"
        >
          {hero.subtext}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease, delay: 0.3 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <motion.a
            href={hero.primaryCta.href}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.2, ease }}
            className="inline-flex min-h-12 items-center justify-center rounded-lg bg-blue px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-blue-strong sm:px-6"
          >
            {hero.primaryCta.label}
          </motion.a>
          <motion.a
            href={hero.secondaryCta.href}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.2, ease }}
            className="inline-flex min-h-12 items-center justify-center rounded-lg border border-navy px-5 py-3 text-[15px] font-semibold text-navy transition-colors hover:border-orange hover:bg-white sm:px-6"
          >
            {hero.secondaryCta.label}
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
