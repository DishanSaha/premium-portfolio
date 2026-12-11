"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Reveal from "@/components/Reveal";
import { siteContent } from "@/data/content";

export default function About() {
  const { about } = siteContent;
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-line bg-white"
    >
      <div className="container-page py-20 sm:py-24">
        <div className="grid items-center gap-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <Reveal className="relative mx-auto w-full max-w-[360px] md:mx-0">
            <div
              aria-hidden="true"
              className="absolute -right-3 -bottom-3 z-0 h-24 w-24 bg-orange sm:-right-4 sm:-bottom-4"
            />
            <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-[16px] border border-line bg-tint">
              {imageMissing ? (
                <span className="flex h-full items-center justify-center p-6 text-center text-sm font-medium text-muted">
                  {about.photo.alt}
                </span>
              ) : (
                <Image
                  src={about.photo.src}
                  alt={about.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 360px, 100vw"
                  className="object-cover"
                  onError={() => setImageMissing(true)}
                />
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2
              id="about-heading"
              className="font-display text-[32px] font-bold leading-tight tracking-[-0.01em] text-navy sm:text-[36px]"
            >
              {about.heading}
            </h2>
            <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-muted">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-3">
              {about.facts.map((fact) => (
                <li
                  key={fact}
                  className="flex items-start gap-2.5 text-[15px] font-medium leading-snug text-navy"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.4rem] h-2 w-2 shrink-0 bg-orange"
                  />
                  {fact}
                </li>
              ))}
            </ul>

            <motion.a
              href={about.cvCta.href}
              download={about.cvCta.download ? true : undefined}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg border border-blue px-6 py-3 text-[15px] font-semibold text-blue transition-colors hover:bg-blue hover:text-white"
            >
              {about.cvCta.label}
            </motion.a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
