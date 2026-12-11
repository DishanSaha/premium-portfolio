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
              className="inline-flex min-h-11 items-center text-[14px] text-white/70 hover:text-white"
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
              className="inline-flex min-h-11 items-center text-[13px] text-white/70 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
