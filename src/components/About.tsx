"use client";

import Image from "next/image";
import { useState } from "react";
import { Download } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { siteContent } from "@/data/content";

const factRuleClasses = [
  "border-coral-deep",
  "border-teal-deep",
  "border-yellow",
] as const;

export default function About() {
  const { about } = siteContent;
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-line bg-white"
    >
      <div className="container-page grid gap-12 py-20 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-32">
        <Reveal
          delay={0}
          className="relative mx-auto w-full max-w-[400px] lg:col-span-5 lg:mx-0"
        >
          <div
            aria-hidden="true"
            className="absolute -top-4 -right-3 z-0 size-24 rounded-[16px] bg-yellow sm:-right-4 sm:size-28"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -left-3 z-0 size-24 rounded-full border-[3px] border-coral sm:-left-4 sm:size-28"
          />
          <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-[28px] border border-line bg-coral-soft">
            {imageMissing ? (
              <span className="flex h-full items-center justify-center p-6 text-center text-sm font-medium text-muted">
                {about.photo.alt}
              </span>
            ) : (
              <Image
                src={about.photo.src}
                alt={about.photo.alt}
                fill
                sizes="(min-width: 1024px) 440px, 320px"
                className="object-cover"
                onError={() => setImageMissing(true)}
              />
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <SectionLabel index="01" label="About" />
          <h2
            id="about-heading"
            className="mt-4 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-tight tracking-[-0.03em] text-navy"
          >
            {about.heading}
          </h2>
          <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-muted">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <Separator className="my-6 bg-line" />

          <ul className="grid gap-5 sm:grid-cols-3">
            {about.facts.map((fact, index) => (
              <li
                key={fact}
                className={`border-t-2 pt-3 text-[15px] font-medium leading-snug text-navy ${factRuleClasses[index % factRuleClasses.length]}`}
              >
                {fact}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <a
              href={about.cvCta.href}
              download={about.cvCta.download ? true : undefined}
              className={buttonVariants({
                variant: "brandOutline",
                size: "pill",
              })}
            >
              {about.cvCta.label}
              <Download aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
