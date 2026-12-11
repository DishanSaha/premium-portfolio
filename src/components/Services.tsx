"use client";

import { motion, useReducedMotion } from "motion/react";
import Reveal from "@/components/Reveal";
import { siteContent } from "@/data/content";

export default function Services() {
  const { services } = siteContent;
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-line bg-canvas"
    >
      <div className="container-page py-20 sm:py-24">
        <Reveal>
          <h2
            id="services-heading"
            className="font-display text-[32px] font-bold leading-tight tracking-[-0.01em] text-navy sm:text-[36px]"
          >
            {services.heading}
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]">
          {services.items.map((service, index) => (
            <Reveal
              key={service.title}
              delay={index * 0.08}
              className="h-full"
            >
              <motion.article
                tabIndex={-1}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="relative h-full overflow-hidden rounded-xl border border-line bg-card p-7 pt-8 transition-colors hover:border-blue"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-orange"
                />
                <h3 className="font-display text-lg font-bold text-navy">
                  {service.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  {service.description}
                </p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
