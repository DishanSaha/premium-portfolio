import { Asterisk } from "lucide-react";
import { siteContent } from "@/data/content";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  name?: string;
  tone?: "light" | "dark";
  className?: string;
};

export function BrandMark({
  name = siteContent.name,
  tone = "light",
  className,
}: BrandMarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="size-10 rounded-[12px] bg-coral text-navy grid place-items-center">
        <Asterisk aria-hidden="true" className="size-5" strokeWidth={2.25} />
      </span>
      <span
        className={cn(
          "font-display text-[17px] font-bold tracking-tight",
          tone === "dark" ? "text-white" : "text-navy",
        )}
      >
        {name}
      </span>
    </span>
  );
}

export default BrandMark;
