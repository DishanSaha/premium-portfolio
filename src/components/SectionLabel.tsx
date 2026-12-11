import { cn } from "@/lib/utils";

type SectionLabelProps = {
  index: string;
  label: string;
  tone?: "light" | "dark" | "coral";
  className?: string;
};

const toneClasses = {
  light: {
    index: "text-coral-deep",
    separator: "text-line",
    label: "text-muted",
  },
  dark: {
    index: "text-yellow",
    separator: "text-white/25",
    label: "text-white/70",
  },
  coral: {
    index: "text-navy",
    separator: "text-navy/30",
    label: "text-navy",
  },
} as const;

export function SectionLabel({
  index,
  label,
  tone = "light",
  className,
}: SectionLabelProps) {
  const tones = toneClasses[tone];

  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em]",
        className,
      )}
    >
      <span className={tones.index}>{index}</span>
      <span aria-hidden="true" className={tones.separator}>
        /
      </span>
      <span className={tones.label}>{label}</span>
    </p>
  );
}

export default SectionLabel;
