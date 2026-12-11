"use client";

import { motion, useReducedMotion } from "motion/react";
import { siteContent } from "@/data/content";

export default function Contact() {
  const { contact } = siteContent;
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-blue text-white"
    >
      <div className="container-page pt-20 pb-28 sm:pb-32">
        <motion.h2
          id="contact-heading"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="font-display text-[36px] font-bold leading-tight tracking-[-0.01em] text-white sm:text-[44px]"
        >
          {contact.heading}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          className="mt-4 max-w-[56ch] text-[19px] leading-relaxed text-white/90"
        >
          {contact.text}
        </motion.p>
        <motion.ul
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
          className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4 sm:gap-x-8"
        >
          {contact.links.map((link) => (
            <li key={link.label}>
              {link.variant === "primary" ? (
                <motion.a
                  href={link.href}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-6 py-3 text-[15px] font-semibold text-blue transition-colors hover:bg-white/90 focus-visible:outline-white"
                >
                  {link.label}
                </motion.a>
              ) : (
                <a
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  download={link.download ? true : undefined}
                  className="text-[17px] font-medium text-white underline decoration-1 underline-offset-4 transition-colors hover:decoration-orange focus-visible:outline-white"
                >
                  {link.label}
                  {link.external && (
                    <span className="sr-only"> (opens in a new tab)</span>
                  )}
                </a>
              )}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
