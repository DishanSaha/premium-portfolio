"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { BarChart3 } from "lucide-react";
import { siteContent } from "@/data/content";
import { EASE } from "@/lib/motion";

export default function HeroVisual() {
  const { about } = siteContent;
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <motion.div
      className="relative mx-auto w-full max-w-[320px] sm:max-w-[400px] lg:max-w-none"
      initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.04 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: EASE,
      }}
    >
      <div
        aria-hidden="true"
        className="absolute -top-8 -left-8 z-0 size-32 rounded-full bg-yellow sm:size-36"
      />
      <div
        aria-hidden="true"
        className="absolute -right-4 -bottom-4 z-0 h-44 w-44 rounded-[28px] bg-coral sm:-right-6 sm:-bottom-6"
      />
      <div
        aria-hidden="true"
        className="absolute top-10 -right-2 z-0 size-28 [background-size:14px_14px] sm:-right-6"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--color-teal) 1.75px, transparent 1.75px)",
        }}
      />

      <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[28px] border-4 border-white bg-coral-soft shadow-[0_24px_60px_-30px_rgba(16,24,40,0.35)]">
        {imageMissing ? (
          <span className="flex h-full items-center justify-center p-6 text-center text-sm font-medium text-muted">
            {about.photo.alt}
          </span>
        ) : (
          <Image
            src={about.photo.src}
            alt={about.photo.alt}
            fill
            priority
            sizes="(min-width: 1024px) 440px, 320px"
            className="object-cover"
            onError={() => setImageMissing(true)}
          />
        )}
      </div>

      <div
        aria-hidden="true"
        className="absolute -bottom-5 -left-2 z-20 w-[180px] rounded-[20px] border border-line bg-white p-4 shadow-lg sm:-left-6"
      >
        <div className="flex items-center justify-between">
          <BarChart3 className="size-5 text-teal-deep" />
          <span className="h-2 w-10 rounded-full bg-line" />
        </div>
        <div className="mt-4 flex h-16 items-end gap-2">
          <span className="w-full rounded-t-md bg-coral" style={{ height: "38%" }} />
          <span className="w-full rounded-t-md bg-teal" style={{ height: "64%" }} />
          <span className="w-full rounded-t-md bg-yellow" style={{ height: "50%" }} />
          <span className="w-full rounded-t-md bg-coral-deep" style={{ height: "88%" }} />
        </div>
      </div>
    </motion.div>
  );
}
