import { siteContent } from "@/data/content";

export default function Tools() {
  const { tools } = siteContent;

  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="border-t border-line bg-canvas"
    >
      <div className="container-page py-20">
        <h2
          id="tools-heading"
          className="font-display text-[32px] font-bold leading-tight tracking-[-0.01em] text-navy sm:text-[36px]"
        >
          {tools.heading}
        </h2>
        <ul className="mt-8 flex flex-wrap gap-3">
          {tools.items.map((tool) => (
            <li
              key={tool}
              className="rounded-full border border-line bg-card px-4 py-2 text-[15px] text-muted transition-colors hover:border-orange hover:text-orange-deep"
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
