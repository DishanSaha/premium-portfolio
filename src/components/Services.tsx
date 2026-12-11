import { BarChart3, Megaphone, Search, Share2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { siteContent } from "@/data/content";
import { cn } from "@/lib/utils";

const icons = [Megaphone, Search, Share2, BarChart3] as const;

const cardSpans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
] as const;

const cardSurfaces = [
  "border border-line bg-white",
  "border border-yellow bg-yellow text-navy",
  "border border-navy bg-navy text-white",
  "border border-line bg-white",
] as const;

const iconTileClasses = [
  "bg-coral-soft text-coral-deep",
  "bg-white text-navy",
  "bg-white/10 text-teal",
  "bg-teal-soft text-teal-deep",
] as const;

const largeNumberClasses = [
  "text-navy/5",
  "text-navy/5",
  "text-white/10",
  "text-navy/5",
] as const;

const indexNumberClasses = [
  "text-coral-deep",
  "text-navy",
  "text-white",
  "text-coral-deep",
] as const;

const bodyTextClasses = [
  "text-muted",
  "text-navy",
  "text-white/75",
  "text-muted",
] as const;

export default function Services() {
  const { services } = siteContent;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-line bg-canvas"
    >
      <div className="container-page py-20 sm:py-24 lg:py-32">
        <Reveal>
          <SectionLabel index="02" label="Services" />
          <h2
            id="services-heading"
            className="mt-4 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-tight tracking-[-0.03em] text-navy"
          >
            {services.heading}
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {services.items.map((service, index) => {
            const Icon = icons[index % icons.length];
            const number = String(index + 1).padStart(2, "0");
            const surfaceIndex = index % cardSurfaces.length;

            return (
              <Reveal
                key={service.title}
                delay={index * 0.08}
                className={cn("h-full", cardSpans[index % cardSpans.length])}
              >
                <article
                  className={cn(
                    "relative h-full overflow-hidden rounded-[24px] p-7 transition-[transform,border-color] duration-200 motion-safe:hover:-translate-y-1",
                    cardSurfaces[surfaceIndex],
                  )}
                >
                  {surfaceIndex === 0 ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 bg-coral"
                    />
                  ) : null}
                  {surfaceIndex === 3 ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-1 bg-teal"
                    />
                  ) : null}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-5 right-6 font-display text-6xl font-bold leading-none",
                      largeNumberClasses[surfaceIndex],
                    )}
                  >
                    {number}
                  </span>
                  <div
                    className={cn(
                      "relative grid size-11 place-items-center rounded-[14px]",
                      iconTileClasses[surfaceIndex],
                    )}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </div>
                  <div className="relative mt-6 flex items-baseline gap-3">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "font-display text-sm font-bold",
                        indexNumberClasses[surfaceIndex],
                      )}
                    >
                      {number}
                    </span>
                    <h3 className="font-display text-xl font-bold leading-snug">
                      {service.title}
                    </h3>
                  </div>
                  <p
                    className={cn(
                      "relative mt-3 text-[15px] leading-relaxed",
                      bodyTextClasses[surfaceIndex],
                    )}
                  >
                    {service.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
