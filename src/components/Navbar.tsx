"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Menu } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteContent } from "@/data/content";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#top");
  const shouldReduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    for (const link of siteContent.nav) {
      const section = document.getElementById(link.href.slice(1));
      if (section) observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors",
        scrolled
          ? "border-line bg-white/85 backdrop-blur-md"
          : "border-transparent bg-canvas",
      )}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <a
          href="#top"
          aria-label={`${siteContent.name} home`}
          className="inline-flex min-h-11 items-center"
        >
          <BrandMark />
        </a>

        <nav
          aria-label="Primary"
          className="hidden lg:flex lg:items-center lg:gap-1"
        >
          {siteContent.nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "true" : undefined}
              className="relative inline-flex min-h-11 items-center px-3 text-[15px] font-medium text-navy transition-colors hover:text-coral-deep"
            >
              {link.label}
              {active === link.href ? (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-coral"
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.3,
                    ease: EASE,
                  }}
                />
              ) : null}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className={cn(
              buttonVariants({ variant: "brand", size: "pill" }),
              "hidden sm:inline-flex",
            )}
          >
            Contact
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="iconPill"
                  aria-label="Open menu"
                  className="text-navy lg:hidden"
                />
              }
            >
              <Menu aria-hidden="true" />
            </SheetTrigger>

            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>

              <nav
                aria-label="Mobile"
                className="mt-2 flex flex-col gap-1 px-4"
              >
                {siteContent.nav.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={
                      active === link.href ? "true" : undefined
                    }
                    className={cn(
                      "flex min-h-11 items-center text-2xl font-display font-bold text-navy",
                      active === link.href && "text-coral-deep",
                    )}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <SheetFooter className="mt-auto border-t border-line p-4">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className={cn(
                    buttonVariants({ variant: "brand", size: "pill" }),
                    "w-full",
                  )}
                >
                  Contact
                </a>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
