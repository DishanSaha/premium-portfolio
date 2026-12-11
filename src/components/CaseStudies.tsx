"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import Reveal from "@/components/Reveal";
import { siteContent } from "@/data/content";

type ParsedMetric = {
  prefix: string;
  target: number;
  suffix: string;
  decimals: number;
};

function parseMetric(value: string): ParsedMetric | null {
  if (value.includes("[")) {
    return null;
  }

  const match = value.match(/-?\d[\d,]*(?:\.\d+)?/);
  if (!match || match.index === undefined) {
    return null;
  }

  const target = Number(match[0].replace(/,/g, ""));
  if (!Number.isFinite(target)) {
    return null;
  }

  const decimals = match[0].includes(".") ? match[0].split(".")[1].length : 0;

  return {
    prefix: value.slice(0, match.index),
    target,
    suffix: value.slice(match.index + match[0].length),
    decimals,
  };
}

function formatMetric(value: number, decimals: number) {
  return value.toFixed(decimals);
}

function Metric({ value }: { value: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const shouldReduceMotion = useReducedMotion() ?? false;
  const parsed = useMemo(() => parseMetric(value), [value]);
  const [animatedValue, setAnimatedValue] = useState(() =>
    parsed
      ? `${parsed.prefix}${formatMetric(0, parsed.decimals)}${parsed.suffix}`
      : value,
  );

  useEffect(() => {
    if (!parsed || !inView || shouldReduceMotion) {
      return;
    }

    const controls = animate(0, parsed.target, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate: (latest) => {
        setAnimatedValue(
          `${parsed.prefix}${formatMetric(latest, parsed.decimals)}${parsed.suffix}`,
        );
      },
    });

    return () => controls.stop();
  }, [inView, parsed, shouldReduceMotion]);

  return (
    <motion.p
      ref={ref}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="font-display text-[clamp(32px,5vw,40px)] font-bold leading-none text-orange md:text-right"
    >
      <span className="sr-only">Result: </span>
      {parsed && !shouldReduceMotion && inView ? animatedValue : value}
    </motion.p>
  );
}

export default function CaseStudies() {
  const { caseStudies } = siteContent;
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="bg-navy text-white"
    >
      <div className="container-page py-20 sm:py-24">
        <Reveal>
          <h2
            id="work-heading"
            className="font-display text-[32px] font-bold leading-tight tracking-[-0.01em] text-white sm:text-[36px]"
          >
            {caseStudies.heading}
          </h2>
        </Reveal>
        <div className="mt-10 flex flex-col gap-5">
          {caseStudies.items.map((study, index) => (
            <Reveal key={`${study.label}-${index}`} delay={index * 0.08}>
              <motion.article
                tabIndex={-1}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="rounded-xl border border-white/15 bg-white/5 p-7 transition-colors hover:border-white/35 sm:p-8"
              >
                <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-10">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/70">
                      {study.label}
                    </p>
                    <h3 className="mt-3 font-display text-[22px] font-bold leading-snug text-white">
                      {study.title}
                    </h3>
                    <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-white/75">
                      {study.description}
                    </p>
                  </div>
                  <Metric value={study.metric} />
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
