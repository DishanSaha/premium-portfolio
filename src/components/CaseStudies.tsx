"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import CaseVisual from "@/components/CaseVisual";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { Badge } from "@/components/ui/badge";
import { siteContent } from "@/data/content";
import { cn } from "@/lib/utils";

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
      initial={
        shouldReduceMotion || !parsed ? false : { opacity: 0 }
      }
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{
        duration: shouldReduceMotion || !parsed ? 0 : 0.5,
        ease: "easeOut",
      }}
      className="font-display text-[clamp(32px,5vw,40px)] font-bold leading-none text-coral"
    >
      <span className="sr-only">Result: </span>
      {parsed && !shouldReduceMotion && inView ? animatedValue : value}
    </motion.p>
  );
}

export default function CaseStudies() {
  const { caseStudies } = siteContent;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="bg-navy text-white"
    >
      <div className="container-page py-20 sm:py-24 lg:py-32">
        <Reveal>
          <SectionLabel index="03" label="Selected Work" tone="dark" />
          <h2
            id="work-heading"
            className="mt-4 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-tight tracking-[-0.03em] text-white"
          >
            {caseStudies.heading}
          </h2>
        </Reveal>
        <div className="mt-10 divide-y divide-white/10">
          {caseStudies.items.map((study, index) => (
            <Reveal
              key={`${study.label}-${index}`}
              delay={index * 0.08}
              className="py-10 first:pt-0 last:pb-0"
            >
              <article className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                <div
                  className={cn(
                    "mx-auto w-full max-w-[560px] lg:col-span-5 lg:mx-0 lg:max-w-none",
                    index % 2 === 1 && "lg:order-2",
                  )}
                >
                  <CaseVisual
                    variant={
                      (["social", "seo", "email"] as const)[index % 3]
                    }
                  />
                </div>
                <div
                  className={cn(
                    "lg:col-span-7",
                    index % 2 === 1 && "lg:order-1",
                  )}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="font-display text-sm font-bold text-yellow"
                    >
                      {`0${index + 1}`}
                    </span>
                    <Badge
                      variant="teal"
                      className="h-auto rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]"
                    >
                      {study.label}
                    </Badge>
                  </div>
                  <h3 className="mt-5 font-display text-[clamp(1.375rem,2.5vw,1.75rem)] font-bold leading-snug text-white">
                    {study.title}
                  </h3>
                  <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-white/75">
                    {study.description}
                  </p>
                  <div className="mt-6">
                    <Metric value={study.metric} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
