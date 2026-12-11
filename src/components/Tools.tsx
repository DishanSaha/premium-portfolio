import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import ToolTile from "@/components/ToolTile";
import { siteContent } from "@/data/content";

export default function Tools() {
  const { tools } = siteContent;

  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="relative overflow-hidden border-t border-line bg-canvas"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full bg-yellow/70"
      />
      <div className="container-page relative py-20 sm:py-24 lg:py-32">
        <Reveal>
          <SectionLabel index="05" label="Tools I Use" />
          <h2
            id="tools-heading"
            className="mt-4 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-tight tracking-[-0.03em] text-navy"
          >
            {tools.heading}
          </h2>
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {tools.items.map((tool, index) => (
            <li key={tool}>
              <Reveal delay={index * 0.05} className="h-full">
                <ToolTile name={tool} index={index} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
