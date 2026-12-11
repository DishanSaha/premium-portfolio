import { cn } from "@/lib/utils";

export type CaseVisualVariant = "social" | "seo" | "email";

type CaseVisualProps = {
  variant: CaseVisualVariant;
  className?: string;
};

const barHeights = ["38%", "58%", "76%", "96%"] as const;

export default function CaseVisual({ variant, className }: CaseVisualProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative aspect-[5/4] overflow-hidden rounded-[28px] bg-navy-deep",
        className,
      )}
    >
      {variant === "social" ? (
        <>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative flex size-60 items-center justify-center sm:size-72">
              <span className="absolute inset-0 rounded-full border-[10px] border-coral" />
              <span className="absolute inset-10 rounded-full border-[10px] border-teal sm:inset-12" />
              <span className="absolute inset-20 rounded-full border-[10px] border-yellow sm:inset-24" />
            </div>
          </div>
          <div className="absolute right-6 bottom-6 flex h-28 items-end gap-2.5 sm:right-8 sm:bottom-8 sm:gap-3">
            {barHeights.map((height) => (
              <span
                key={height}
                className="w-6 rounded-t-lg bg-white/10 sm:w-8"
                style={{ height }}
              />
            ))}
          </div>
        </>
      ) : null}

      {variant === "seo" ? (
        <>
          <span className="absolute inset-6 bg-[radial-gradient(circle,#009fb7_2px,transparent_2px)] opacity-50 [background-size:22px_22px]" />
          <svg
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 400 300"
            preserveAspectRatio="none"
            fill="none"
          >
            <polyline
              points="20,250 100,210 180,225 260,140 340,90 380,55"
              stroke="#fe4a49"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="absolute top-[18%] left-[95%] size-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow ring-4 ring-navy-deep" />
        </>
      ) : null}

      {variant === "email" ? (
        <>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative h-44 w-[72%] max-w-[320px] sm:h-52">
              <span className="absolute inset-x-0 top-0 h-28 rounded-[20px] bg-white/10 sm:h-32" />
              <span className="absolute inset-x-0 top-8 h-28 rounded-[20px] bg-white/10 sm:top-10 sm:h-32" />
              <span className="absolute inset-x-0 top-16 h-28 rounded-[20px] bg-white/10 sm:top-20 sm:h-32" />
            </div>
          </div>
          <svg
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 400 300"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M40 230 C120 170 180 260 260 180 C300 140 340 95 365 70"
              stroke="#fe4a49"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="absolute top-[76%] left-[10%] size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-coral ring-4 ring-navy-deep" />
          <span className="absolute top-[23%] left-[91%] size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-coral ring-4 ring-navy-deep" />
        </>
      ) : null}
    </div>
  );
}
