import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { buttonVariants } from "@/components/ui/button";
import { siteContent } from "@/data/content";

export default function Contact() {
  const { contact } = siteContent;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-coral text-navy"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -bottom-32 size-96 rounded-full bg-yellow"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 size-72 rounded-full border-2 border-navy/20"
      />
      <div className="container-page relative z-10 py-24 sm:py-32">
        <Reveal>
          <SectionLabel index="06" label="Contact" tone="coral" />
          <h2
            id="contact-heading"
            className="mt-4 font-display text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-navy"
          >
            {contact.heading}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-navy sm:text-[19px]">
            {contact.text}
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <ul className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            {contact.links.map((link) => (
              <li key={link.label}>
                {link.variant === "primary" ? (
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={
                      link.external ? "noopener noreferrer" : undefined
                    }
                    download={link.download ? true : undefined}
                    className={buttonVariants({
                      variant: "dark",
                      size: "pill",
                    })}
                  >
                    {link.label}
                    <ArrowRight aria-hidden="true" />
                    {link.external && (
                      <span className="sr-only"> (opens in a new tab)</span>
                    )}
                  </a>
                ) : (
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={
                      link.external ? "noopener noreferrer" : undefined
                    }
                    download={link.download ? true : undefined}
                    className="relative inline-flex min-h-11 items-center gap-1.5 pb-0.5 text-[17px] font-semibold text-navy after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-navy after:transition-transform after:duration-200 hover:after:scale-x-100"
                  >
                    {link.label}
                    {link.external && <ArrowUpRight aria-hidden="true" />}
                    {link.external && (
                      <span className="sr-only"> (opens in a new tab)</span>
                    )}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
