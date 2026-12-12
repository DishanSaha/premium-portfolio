import BackToTop from "@/components/BackToTop";
import { BrandMark } from "@/components/BrandMark";
import { siteContent } from "@/data/content";

async function Copyright() {
  "use cache";

  return (
    <span className="text-[13px] text-white/50">
      © {new Date().getFullYear()} {siteContent.name}
    </span>
  );
}

async function DeveloperCredit() {
  "use cache";

  return (
    <div className="border-t border-white/10">
      <div className="container-page flex flex-col items-center gap-1 py-5 text-center">
        <p className="text-[13px] text-white/50">
          Copyright © {new Date().getFullYear()} Mredul Saha - All right
          reserved
        </p>
        <p className="text-[13px] text-white/50">
          Developed with <span aria-hidden="true">❤️</span> using Next.js and
          Tailwind CSS
        </p>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-deep text-white">
      <div className="container-page py-14">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-4">
            <BrandMark tone="dark" />
            <p className="max-w-[42ch] text-[15px] leading-relaxed text-white/70">
              {siteContent.seo.description}
            </p>
          </div>
          <BackToTop />
        </div>
        <nav
          aria-label="Footer"
          className="mt-8 flex flex-wrap gap-x-5 gap-y-1"
        >
          {siteContent.nav.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative inline-flex min-h-11 items-center pb-0.5 text-[14px] text-white/70 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-white after:transition-transform after:duration-200 hover:text-white hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-white/10 pt-6">
          <Copyright />
          {siteContent.contact.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              download={link.download ? true : undefined}
              className="relative inline-flex min-h-11 items-center pb-0.5 text-[13px] text-white/70 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-white after:transition-transform after:duration-200 hover:text-white hover:after:scale-x-100"
            >
              {link.label}
              {link.external && (
                <span className="sr-only"> (opens in a new tab)</span>
              )}
            </a>
          ))}
        </div>
      </div>
      <DeveloperCredit />
    </footer>
  );
}
