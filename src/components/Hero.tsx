"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import HeroVisual from "@/components/HeroVisual";
import { buttonVariants } from "@/components/ui/button";
import { siteContent, type CallToAction } from "@/data/content";
import { EASE, staggerChild, staggerParent } from "@/lib/motion";

export default function Hero() {
  const { hero } = siteContent;
  const primaryCta: CallToAction = hero.primaryCta;
  const secondaryCta: CallToAction = hero.secondaryCta;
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

  const serviceStrip = siteContent.services.items
    .slice(0, 3)
    .map((item) => item.title)
    .join(" · ");

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-canvas"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 size-[26rem] rounded-full border-[2.5rem] border-coral/10"
      />
      <motion.div
        className="container-page grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:py-32"
        variants={staggerParent}
        initial={shouldReduceMotion ? false : "hidden"}
        animate="visible"
      >
        <motion.div className="lg:col-span-7" variants={staggerParent}>
          <motion.p
            variants={staggerChild}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-navy"
          >
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-teal"
            />
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={staggerChild}
            className="mt-6 max-w-[15ch] font-display text-[clamp(2.75rem,7vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.03em] text-navy"
          >
            {before}
            {highlighted.map((word, index) => {
              const isLast = index === highlighted.length - 1;
              return (
                <Fragment key={`${word}-${index}`}>
                  {isLast ? (
                    <motion.span
                      variants={staggerChild}
                      className="relative inline-block"
                    >
                      <motion.span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-[0.06em] h-[0.34em] origin-left -rotate-1 bg-yellow"
                        initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.5,
                          delay: shouldReduceMotion ? 0 : 0.55,
                          ease: EASE,
                        }}
                      />
                      <span className="relative font-accent italic text-navy">
                        {word}
                      </span>
                    </motion.span>
                  ) : (
                    <motion.span
                      variants={staggerChild}
                      className="font-accent italic text-coral"
                    >
                      {word}
                    </motion.span>
                  )}
                  {index < highlighted.length - 1 ? " " : null}
                </Fragment>
              );
            })}
            {after}
          </motion.h1>

          <motion.p
            variants={staggerChild}
            className="mt-6 max-w-[56ch] text-[17px] leading-relaxed text-muted sm:text-[19px]"
          >
            {hero.subtext}
          </motion.p>

          <motion.div
            variants={staggerChild}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href={primaryCta.href}
              target={primaryCta.external ? "_blank" : undefined}
              rel={
                primaryCta.external ? "noopener noreferrer" : undefined
              }
              download={primaryCta.download ? true : undefined}
              className={buttonVariants({ variant: "brand", size: "pill" })}
            >
              {primaryCta.label}
              <ArrowRight aria-hidden="true" />
              {primaryCta.external && (
                <span className="sr-only"> (opens in a new tab)</span>
              )}
            </a>
            <a
              href={secondaryCta.href}
              target={secondaryCta.external ? "_blank" : undefined}
              rel={
                secondaryCta.external ? "noopener noreferrer" : undefined
              }
              download={secondaryCta.download ? true : undefined}
              className={buttonVariants({
                variant: "brandOutline",
                size: "pill",
              })}
            >
              {secondaryCta.label}
              {secondaryCta.external && (
                <span className="sr-only"> (opens in a new tab)</span>
              )}
            </a>
          </motion.div>

          <motion.p
            variants={staggerChild}
            className="mt-8 text-[13px] font-medium uppercase tracking-[0.12em] text-muted"
          >
            {serviceStrip}
          </motion.p>
        </motion.div>

        <motion.div className="lg:col-span-5" variants={staggerChild}>
          <HeroVisual />
        </motion.div>
      </motion.div>
    </section>
  );
}
