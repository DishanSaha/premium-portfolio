"use client";

import { useEffect, useState } from "react";
import { siteContent } from "@/data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        scrolled ? "border-line bg-white" : "border-transparent bg-canvas"
      }`}
    >
      <div className="container-page flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-6">
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-navy transition-colors hover:text-blue"
        >
          {siteContent.name}
        </a>
        <nav aria-label="Primary">
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-7">
            {siteContent.nav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-muted transition-colors hover:text-blue sm:text-[15px]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
