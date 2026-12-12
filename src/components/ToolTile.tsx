import type { JSX } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const monogramClasses = [
  "bg-coral-soft text-coral-deep",
  "bg-teal-soft text-teal-deep",
  "bg-yellow text-navy",
  "bg-coral-soft text-coral-deep",
] as const;

const toolIcons: Record<string, string> = {
  "Meta Ads Manager": "/tools/meta.svg",
  "Google Ads": "/tools/google-ads.svg",
  "Google Merchant Center (GMC)": "/tools/google-merchant-center.svg",
  "Google Tag Manager (GTM)": "/tools/google-tag-manager.svg",
  "Google Analytics 4 (GA4)": "/tools/google-analytics.svg",
  "Google Data Studio": "/tools/google-data-studio.svg",
  Canva: "/tools/canva.svg",
  "Google Sheets": "/tools/google-sheets.svg",
  "Google Docs": "/tools/google-docs.svg",
};

export function monogram(name: string): string {
  if (/^[A-Z0-9]{2,4}$/.test(name)) {
    return name;
  }

  return name
    .split(/\s+/)
    .filter((word) => word.length > 0)
    .map((word) => word.charAt(0))
    .join("")
    .slice(0, 3)
    .toUpperCase();
}

export default function ToolTile({
  name,
  index,
}: {
  name: string;
  index: number;
}): JSX.Element {
  const icon = toolIcons[name];

  return (
    <div className="group flex h-full items-center gap-3 rounded-[20px] border border-line bg-white p-4 transition-[transform,border-color] duration-200 motion-safe:hover:-translate-y-1 hover:border-teal-deep">
      <span
        aria-hidden="true"
        className={cn(
          "grid size-11 shrink-0 place-items-center rounded-[14px] text-[13px] font-bold",
          !icon && monogramClasses[index % monogramClasses.length],
        )}
      >
        {icon ? (
          <Image
            src={icon}
            alt=""
            width={32}
            height={32}
            className="size-8 object-contain"
          />
        ) : (
          monogram(name)
        )}
      </span>
      <span className="min-w-0 text-[15px] font-medium leading-snug text-navy">
        {name}
      </span>
    </div>
  );
}
