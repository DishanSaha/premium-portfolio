# Premium Digital Marketer Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Re-skin the existing portfolio as a premium coral/yellow/teal editorial digital-marketer site without changing its content model, section order, or working behavior.

**Architecture:** Evolve the current components in place (Approach A). Add a new token/typography layer, customize the existing shadcn primitives, then rewrite each section’s visual layer in order. Shared motion variants, section labels, brand mark, and CSS/SVG visuals keep the page consistent. `page.tsx` stays a Server Component; only components that need motion, state, or browser APIs are client components.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Motion 15 (`motion/react`), shadcn `base-nova` on Base UI, Lucide React, `next/image`.

**Spec:** `docs/superpowers/specs/2026-12-12-premium-portfolio-redesign-design.md`

## Global Constraints

- Preserve every `[bracketed]` placeholder in `src/data/content.ts` byte-for-byte. Do not invent clients, results, metrics, qualifications, tools, or experience.
- Palette: coral `#FE4A49`, coral-deep `#C93634`, coral-soft `#FFF1F1`; yellow `#FED766`, yellow-soft `#FFF8E1`; teal `#009FB7`, teal-deep `#007A8C`, teal-soft `#E6F6F8`; navy `#101828`, navy-deep `#0A0F1A`; canvas `#F8F9FA`; white `#FFFFFF`; muted `#667085`; line `#E5E7EB`.
- No new dependencies. `motion`, shadcn/Base UI, `lucide-react`, and `lottie-react` are already present.
- `src/app/page.tsx` remains a Server Component. Components that use `motion`, `useReducedMotion`, state, or browser APIs must have `"use client"`.
- All Motion imports come from `motion/react`.
- Respect `useReducedMotion()` and `prefers-reduced-motion`; no infinite loops, bounce, parallax, or scroll-jacking.
- Use `next/image` for the local profile photo.
- Base UI’s `Button` must not render an `<a>`. Link CTAs use `buttonVariants(...)` on `<a>`; real buttons use the shadcn `Button`.
- Body-size text must meet 4.5:1; large display text must meet 3:1. Use `coral-deep`/`teal-deep` for small text on light surfaces, never plain `coral`, `teal`, or `yellow`.
- Visible focus states on every interactive element. Touch targets at least 44×44px.
- Mark decorative Lucide icons, shapes, bars, rings, and dots `aria-hidden="true"`.
- No horizontal overflow at 375, 768, or 1440.
- `npm run lint` and `npm run build` must pass at the end of every task.
- Commit after every task. Keep old palette tokens in place until Task 13 so intermediate tasks still render.

## Review Focus

These are the failure modes most likely to bite a real visitor. The owning task’s verification must cover them.

1. **Small coral/yellow/teal text on light backgrounds** — a designer may use the bright brand color for a label and silently fail contrast. Task 13’s contrast audit must prove every small-text pair is ≥4.5:1.
2. **Mobile Sheet keyboard behavior** — focus must enter the sheet, Escape must close it, and focus must return to the menu button. Task 4 tests this at 375px.
3. **Long bracketed placeholders at 375px** — strings such as `[Google Analytics (GA4) Certification]` and `[One line about who you help and where you're based.]` must wrap, not overflow. Task 13 tests block-level `scrollWidth`.
4. **Reduced-motion users** — the hero and reveals must not leave content transparent or offset. Task 5 checks the hero; Task 13 checks the whole page.
5. **Sticky-header anchor offset** — clicking a nav link must not hide the section heading under the header. Task 4 checks the target’s top against the header height.

## File Structure

**Create**

- `src/lib/motion.ts` — shared easing and variants.
- `src/components/SectionLabel.tsx` — numbered overline used by every section.
- `src/components/BrandMark.tsx` — logo mark + name, light/dark tone.
- `src/components/HeroVisual.tsx` — hero photo, offset shapes, analytics card.
- `src/components/CaseVisual.tsx` — three CSS/SVG case-study art panels.
- `src/components/ToolTile.tsx` — tool monogram tile.
- `src/components/BackToTop.tsx` — footer back-to-top button + tooltip.
- `src/components/Footer.tsx` — navy footer shell.
- `scripts/verify-ui.mjs` — responsive/overflow/screenshot harness.
- `scripts/check-contrast.mjs` — token contrast audit.

**Modify**

- `src/app/globals.css` — tokens, fonts, base/focus/scroll styles, container.
- `src/app/layout.tsx` — Inter, Space Grotesk, Instrument Serif; remove Geist.
- `src/app/page.tsx` — skip link colors, add Footer.
- `src/data/content.ts` — nav, hero CTAs, About/Contact headings only.
- `src/components/Reveal.tsx` — extend props, keep behavior.
- `src/components/Navbar.tsx` — sticky/translucent header, active nav, Sheet.
- `src/components/Hero.tsx` — asymmetric hero + stagger + highlight.
- `src/components/About.tsx` — photo composition, facts, CV.
- `src/components/Services.tsx` — four distinct service surfaces.
- `src/components/CaseStudies.tsx` — alternating work rows + metric.
- `src/components/EducationAchievements.tsx` — timeline + achievement cards.
- `src/components/Tools.tsx` — tool wall.
- `src/components/Contact.tsx` — coral close section.
- `src/components/ui/button.tsx`, `badge.tsx`, `card.tsx`, `sheet.tsx`, `tooltip.tsx`, `separator.tsx` — brand variants.
- `.gitignore` — add `.screenshots/`.
- `docs/superpowers/plans/2026-12-12-premium-portfolio-redesign.md` — this plan.

**Unchanged**

- `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `components.json`, `eslint.config.mjs`.
- `public/profile-photo.jpg`, `public/cv.pdf`.

---

## Task 1: Foundations — tokens, fonts, content, base styles

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`
- Modify: `src/data/content.ts`
- Modify: `src/app/page.tsx`
- Create: `scripts/verify-ui.mjs`
- Modify: `.gitignore`

**Interfaces:**
- Consumes: nothing.
- Produces: tokens `coral`, `coral-deep`, `coral-soft`, `yellow`, `yellow-soft`, `teal`, `teal-deep`, `teal-soft`, `navy`, `navy-deep`, `canvas`, `card`, `muted`, `line`; font utilities `font-sans`, `font-display`, `font-accent`; `container-page`; updated `siteContent.nav`, `hero.primaryCta`, `hero.secondaryCta`, `about.heading`, `contact.heading`.

- [ ] **Step 1: Commit the current baseline**

If `.screenshots/` exists from an earlier run, remove it first so it is not committed. Then run:
```bash
git status --short
git add -A
git commit -m "chore: checkpoint current portfolio implementation"
```
Expected: commit succeeds; `git status --short` is empty.

- [ ] **Step 2: Add the new design tokens and base styles**

In `src/app/globals.css`, update the existing `--color-navy`, `--color-canvas`, `--color-card`, `--color-muted`, and `--color-line` values, add the new brand tokens, and keep the old `blue`/`orange`/`tint` tokens for now. Do not leave duplicate declarations for the same token:

```css
--color-coral: #fe4a49;
--color-coral-deep: #c93634;
--color-coral-soft: #fff1f1;
--color-yellow: #fed766;
--color-yellow-soft: #fff8e1;
--color-teal: #009fb7;
--color-teal-deep: #007a8c;
--color-teal-soft: #e6f6f8;
--color-navy: #101828;
--color-navy-deep: #0a0f1a;
--color-canvas: #f8f9fa;
--color-card: #ffffff;
--color-muted: #667085;
--color-line: #e5e7eb;

--font-sans: var(--font-inter);
--font-display: var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif;
--font-heading: var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif;
--font-accent: var(--font-instrument-serif), ui-serif, Georgia, serif;
```

Update `container-page`:

```css
@utility container-page {
  width: 100%;
  max-width: 1200px;
  margin-inline: auto;
  padding-inline: clamp(1.25rem, 4vw, 3rem);
}
```

Update the base rules:

```css
html {
  scroll-behavior: smooth;
  scroll-padding-top: 7rem;
}

@media (min-width: 640px) {
  html {
    scroll-padding-top: 6rem;
  }
}

body {
  background-color: #f8f9fa;
  color: #101828;
}

::selection {
  background-color: #fe4a49;
  color: #101828;
}

:where(a, button, [role="button"]):focus-visible {
  outline: 2px solid #007a8c;
  outline-offset: 3px;
}

#work :where(a, button, [role="button"]):focus-visible,
footer :where(a, button, [role="button"]):focus-visible {
  outline-color: #fed766;
}

#contact :where(a, button, [role="button"]):focus-visible {
  outline-color: #101828;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
```

Align the shadcn root variables in `:root` with the brand: `--background: #f8f9fa`, `--foreground: #101828`, `--card: #ffffff`, `--card-foreground: #101828`, `--popover: #ffffff`, `--popover-foreground: #101828`, `--primary: #101828`, `--primary-foreground: #ffffff`, `--secondary: #f8f9fa`, `--secondary-foreground: #101828`, `--muted: #f8f9fa`, `--muted-foreground: #667085`, `--accent: #e6f6f8`, `--accent-foreground: #101828`, `--destructive: #c93634`, `--border: #e5e7eb`, `--input: #e5e7eb`, `--ring: #007a8c`, `--radius: 0.875rem`. Leave the `.dark` block untouched (the site has no theme toggle).

- [ ] **Step 3: Wire the three fonts**

In `src/app/layout.tsx`, import `Inter`, `Space_Grotesk`, and `Instrument_Serif` from `next/font/google`. Remove the `Geist` import and `geist` constant. Add:

```ts
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});
```

Keep the existing Inter and Space Grotesk definitions. Render:

```tsx
<html
  lang="en"
  className={cn(
    inter.variable,
    spaceGrotesk.variable,
    instrumentSerif.variable,
    "font-sans",
  )}
>
  <body className="min-h-dvh bg-canvas font-sans text-navy antialiased">
    {children}
  </body>
</html>
```

- [ ] **Step 4: Apply the approved content changes**

In `src/data/content.ts`, change only these values:

```ts
nav: [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Education", href: "#education" },
  { label: "Tools", href: "#tools" },
  { label: "Contact", href: "#contact" },
],
```

```ts
primaryCta: { label: "View My Work", href: "#work" },
secondaryCta: { label: "Let's Talk", href: "#contact" },
```

```ts
heading: "A Little About Me",
```

```ts
heading: "Let's Grow Something Together.",
```

Leave every other string untouched, including all brackets.

- [ ] **Step 5: Update the skip link**

In `src/app/page.tsx`, change the skip link’s focus classes from `focus:bg-blue` to `focus:bg-navy focus:text-white`, and add `focus:inline-flex focus:min-h-11 focus:items-center` so the focused skip target is a full-size touch target. Keep the `sr-only`/`focus:not-sr-only` behavior.

- [ ] **Step 6: Create the responsive verification harness**

Create `scripts/verify-ui.mjs` with this CLI:

```text
node scripts/verify-ui.mjs [--assert "<expression>"] [--reduced] [--widths 375,768,1440] [--out .screenshots]
```

It must:

- Require a running server at `http://localhost:3000` (`npm run start`).
- Launch headless Chrome with `--remote-debugging-port=9333` using `process.env.CHROME_PATH` or the default `C:\Program Files\Google\Chrome\Application\chrome.exe`.
- For each width: set device metrics (height 900, deviceScaleFactor 1), emulate reduced motion when `--reduced` is present, navigate, wait for `document.fonts.ready`, scroll through the page in steps to trigger reveals, then return to the top.
- Assert `document.documentElement.scrollWidth <= window.innerWidth`.
- Assert these ids exist: `top`, `about`, `services`, `work`, `education`, `tools`, `contact`.
- If `--assert` is present, evaluate it with `Runtime.evaluate({ awaitPromise: true, returnByValue: true })` and fail unless it returns a truthy value.
- Capture a full-page PNG to `<out>/page-<width>.png` using `Page.captureScreenshot({ captureBeyondViewport: true })`.
- Print one JSON line per width and exit 1 on any failure.
- Kill the Chrome process it started.

Add `.screenshots/` to `.gitignore`.

- [ ] **Step 7: Run lint**

Run: `npm run lint`
Expected: exit 0, no errors.

- [ ] **Step 8: Run the production build**

Run: `npm run build`
Expected: exit 0, static `/` route generated.

- [ ] **Step 9: Verify the foundation in the browser**

Run `npm run start` in the background, then:
```bash
node scripts/verify-ui.mjs --assert "document.querySelectorAll('nav a[href^=\"#\"]').length === 7"
```
Expected: 375, 768, and 1440 each report `ok: true`, `scrollWidth === innerWidth`, and screenshots exist. The old layout may still show blue/orange, but all seven nav links must render and the page must not overflow.

- [ ] **Step 10: Commit**

```bash
git add src/app/globals.css src/app/layout.tsx src/app/page.tsx src/data/content.ts scripts/verify-ui.mjs .gitignore
git commit -m "feat: add brand tokens, fonts, and updated navigation content"
```

---

## Task 2: Customize shadcn primitives

**Files:**
- Modify: `src/components/ui/button.tsx`
- Modify: `src/components/ui/badge.tsx`
- Modify: `src/components/ui/card.tsx`
- Modify: `src/components/ui/sheet.tsx`
- Modify: `src/components/ui/tooltip.tsx`
- Modify: `src/components/ui/separator.tsx`

**Interfaces:**
- Consumes: tokens from Task 1.
- Produces: `buttonVariants` variants `brand`, `brandOutline`, `dark`, `darkGhost`; sizes `pill`, `iconPill`; badge variants `coral`, `yellow`, `teal`, `outline`; brand-styled `Sheet`, `Tooltip`, `Card`, `Separator`.

- [ ] **Step 1: Add button variants and sizes**

In `buttonVariants`, add:

```ts
brand:
  "bg-coral text-navy transition-colors hover:bg-coral-deep hover:text-white",
brandOutline:
  "border-navy/20 bg-transparent text-navy transition-colors hover:border-teal-deep hover:text-teal-deep",
dark:
  "bg-navy text-white transition-colors hover:bg-navy-deep",
darkGhost:
  "text-white/70 transition-colors hover:bg-white/10 hover:text-white",
```

Add sizes:

```ts
pill: "h-12 gap-2 rounded-full px-6 text-[15px] font-semibold motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 active:translate-y-0",
iconPill: "size-11 rounded-full",
```

Also update the existing `ghost` variant to `hover:bg-navy/5 hover:text-navy aria-expanded:bg-navy/5 aria-expanded:text-navy`. After the token change, `bg-muted` resolves to the darker text-muted color, so the stock ghost hover would otherwise put navy text on #667085 (3.57:1).

Keep the existing `default`, `outline`, `secondary`, `ghost`, `destructive`, `link`, and icon sizes. Do not remove Base UI semantics.

- [ ] **Step 2: Add badge variants**

In `badgeVariants`, add:

```ts
coral: "bg-coral-soft text-coral-deep",
yellow: "bg-yellow text-navy",
teal: "bg-teal-soft text-teal-deep",
outline: "border-line bg-white text-navy",
```

- [ ] **Step 3: Restyle the card surface**

In `card.tsx`, replace the default `ring-1 ring-foreground/10` with `border border-line ring-0`. Keep the existing spacing/size logic.

- [ ] **Step 4: Restyle the sheet**

In `sheet.tsx`:

- Overlay: `bg-navy/40 backdrop-blur-sm`.
- Content: `bg-white text-navy`. Replace the right-side `data-[side=right]:w-3/4` with `data-[side=right]:w-[min(88vw,24rem)]`.
- Keep the existing transition/data attributes and the close button.
- The sheet is white, so keep the close button’s `ghost` variant and add `text-navy hover:bg-navy/5`. Change its size from `icon-sm` to `iconPill` (44×44) so it meets the touch-target requirement.

- [ ] **Step 5: Restyle the tooltip and separator**

In `tooltip.tsx`, change the popup to `bg-navy text-white` and the arrow to `bg-navy fill-navy`. Keep the animation/data attributes.

In `separator.tsx`, change `bg-border` to `bg-line`.

- [ ] **Step 6: Run lint and build**

Run:
```bash
npm run lint
npm run build
```
Expected: both exit 0.

- [ ] **Step 7: Commit**

```bash
git add src/components/ui/button.tsx src/components/ui/badge.tsx src/components/ui/card.tsx src/components/ui/sheet.tsx src/components/ui/tooltip.tsx src/components/ui/separator.tsx
git commit -m "feat: customize shadcn primitives for the brand system"
```

---

## Task 3: Shared motion and brand components

**Files:**
- Create: `src/lib/motion.ts`
- Create: `src/components/SectionLabel.tsx`
- Create: `src/components/BrandMark.tsx`
- Modify: `src/components/Reveal.tsx`

**Interfaces:**
- Consumes: tokens from Task 1.
- Produces:
  - `EASE: readonly [number, number, number, number]`
  - `fadeUp`, `fadeIn`, `staggerParent`, `staggerChild: Variants`
  - `SectionLabel({ index, label, tone?, className? })`
  - `BrandMark({ name?, tone?, className? })`
  - `Reveal({ children, className?, delay?, amount?, y? })`

- [ ] **Step 1: Create `src/lib/motion.ts`**

```ts
import type { Variants } from "motion/react";

export const EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE },
  },
} satisfies Variants;

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: EASE } },
} satisfies Variants;

export const staggerParent = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
} satisfies Variants;

export const staggerChild = fadeUp;
```

- [ ] **Step 2: Extend `Reveal`**

Change its props to:

```ts
type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
  y?: number;
};
```

Keep `useReducedMotion()`. Use `initial={shouldReduceMotion ? false : { opacity: 0, y }}`, `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true, amount }}`, and `transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: EASE, delay }}`. Default `amount` to `0.2` and `y` to `24`. The `false` initial value keeps reduced-motion content visible immediately instead of waiting for an intersection.

- [ ] **Step 3: Create `SectionLabel`**

Props: `index: string`, `label: string`, `tone?: "light" | "dark" | "coral"`, `className?: string`. Default tone `"light"`.

Render a `<p>` with the index, an `aria-hidden` separator, and the label. Use `cn` from `@/lib/utils`.

Classes:
- base: `flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em]`
- light: index `text-coral-deep`, separator `text-line`, label `text-muted`
- dark: index `text-yellow`, separator `text-white/25`, label `text-white/70`
- coral: index `text-navy`, separator `text-navy/30`, label `text-navy` — full navy is required; navy at 70–80% opacity on coral falls below 4.5:1

- [ ] **Step 4: Create `BrandMark`**

Props: `name?: string` (default `siteContent.name`), `tone?: "light" | "dark"` (default `"light"`), `className?: string`.

Render an inline-flex span with:
- a `size-10 rounded-[12px] bg-coral text-navy grid place-items-center` mark containing `<Asterisk aria-hidden="true" className="size-5" strokeWidth={2.25} />`;
- the name in `font-display text-[17px] font-bold tracking-tight`, `text-navy` for light and `text-white` for dark.

Do not derive anything from the bracketed name.

- [ ] **Step 5: Run lint and build**

Run:
```bash
npm run lint
npm run build
```
Expected: both exit 0.

- [ ] **Step 6: Commit**

```bash
git add src/lib/motion.ts src/components/SectionLabel.tsx src/components/BrandMark.tsx src/components/Reveal.tsx
git commit -m "feat: add shared motion variants and brand components"
```

---

## Task 4: Navbar with active state and mobile Sheet

**Files:**
- Modify: `src/components/Navbar.tsx`

**Interfaces:**
- Consumes: `BrandMark`, `Button`, `buttonVariants`, `Sheet`/`SheetContent`/`SheetTrigger`/`SheetTitle`, `siteContent.nav`, `EASE`, `useReducedMotion`.
- Produces: sticky header with desktop nav, active-section indicator, and mobile Sheet.

- [ ] **Step 1: Rewrite `Navbar.tsx`**

`"use client"` with imports from `motion/react`: `motion`, `useReducedMotion`. State: `scrolled` (boolean), `open` (boolean), `active` (string, initial `"#top"`), and `const shouldReduceMotion = useReducedMotion() ?? false;`. Effects:

- Scroll listener sets `scrolled` to `window.scrollY > 32`; call it once on mount, add the listener passively, and clean up.
- `IntersectionObserver` over the section ids in `siteContent.nav` (`top`, `about`, `services`, `work`, `education`, `tools`, `contact`) with `rootMargin: "-40% 0px -55% 0px"`; set `active` to `#<id>` when a section intersects. Cleanup.

Render:

- `<header className={cn("sticky top-0 z-50 border-b transition-colors", scrolled ? "border-line bg-white/85 backdrop-blur-md" : "border-transparent bg-canvas")}>`
- Inner `container-page flex h-[72px] items-center justify-between gap-4`.
- Brand link to `#top` with `aria-label={`${siteContent.name} home`}` and `className="inline-flex min-h-11 items-center"`, wrapping `<BrandMark />`.
- Desktop `nav aria-label="Primary"` with `className="hidden lg:flex lg:items-center lg:gap-1"`, with links from `siteContent.nav`. Each link: `relative inline-flex min-h-11 items-center px-3 text-[15px] font-medium text-navy transition-colors hover:text-coral-deep`, `aria-current={active === link.href ? "true" : undefined}`. When active, render a `motion.span` with `layoutId="nav-active"` absolutely at the bottom, `h-0.5 rounded-full bg-coral`; use `transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: EASE }}`.
- Right cluster: `<div className="flex items-center gap-2">` containing a coral pill link to `#contact` using `buttonVariants({ variant: "brand", size: "pill" })` hidden below `sm`, plus a `Sheet` controlled by `open`/`onOpenChange`.
- `SheetTrigger` composes the real shadcn Button and the `Menu` icon, visible below `lg`:

```tsx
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
```

The `render` prop lets Base UI merge the trigger behavior onto the Button. Do not render an `<a>` as the trigger.
- `SheetContent` side `right`, with a `SheetHeader` containing `SheetTitle` “Menu”, a mobile nav list (`nav aria-label="Mobile"` with `mt-2 flex flex-col gap-1 px-4`), and a coral contact CTA in `SheetFooter` (`mt-auto border-t border-line p-4`). On every link click call `setOpen(false)`. Use large display links (`flex min-h-11 items-center text-2xl font-display font-bold text-navy`) with the active link in `text-coral-deep` and `aria-current="true"`.
- Keep the `Sheet` close button accessible; Task 2 makes it a 44×44 `iconPill`.

- [ ] **Step 2: Run lint and build**

Run:
```bash
npm run lint
npm run build
```
Expected: both exit 0.

- [ ] **Step 3: Verify desktop active state and anchor offset**

Start `npm run start`, then:
```bash
node scripts/verify-ui.mjs --widths 1440 --assert "(async()=>{const a=document.querySelector('nav[aria-label=\"Primary\"] a[href=\"#services\"]');a.click();await new Promise(r=>setTimeout(r,900));const top=document.querySelector('#services').getBoundingClientRect().top;const header=document.querySelector('header').getBoundingClientRect().height;return a.getAttribute('aria-current')==='true' && top >= header - 2;})()"
```
Expected: `ok: true`; the Services section is not hidden under the header.

- [ ] **Step 4: Verify the mobile Sheet**

```bash
node scripts/verify-ui.mjs --widths 375 --assert "(async()=>{const b=document.querySelector('header button[aria-label=\"Open menu\"]');b.click();await new Promise(r=>setTimeout(r,350));const d=document.querySelector('[role=\"dialog\"]');const opened=!!d && getComputedStyle(d).opacity!=='0';document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));await new Promise(r=>setTimeout(r,350));return opened && document.activeElement===b;})()"
```
Expected: `ok: true`; the sheet opens and Escape returns focus to the trigger. If synthetic Escape is unreliable in headless Chrome, verify manually and record the result in the commit message.

- [ ] **Step 5: Commit**

```bash
git add src/components/Navbar.tsx
git commit -m "feat: rebuild navbar with active section and mobile sheet"
```

---

## Task 5: Hero and hero visual

**Files:**
- Create: `src/components/HeroVisual.tsx`
- Modify: `src/components/Hero.tsx`

**Interfaces:**
- Consumes: `siteContent.hero`, `siteContent.about.photo`, `siteContent.services.items`, `buttonVariants`, `HeroVisual`, `staggerParent`, `staggerChild`, `EASE`, `useReducedMotion`.
- Produces: `Hero` section with `id="top"`, `h1#hero-heading`, two CTAs, photo/analytics composition.

- [ ] **Step 1: Create `HeroVisual.tsx`**

`"use client"` because it owns the image fallback state.

Use `siteContent.about.photo`. Render a relative wrapper with:

- a yellow circle behind the top-left (`bg-yellow`), a coral offset block behind the bottom-right (`bg-coral`), and a teal dot-grid decoration; all `aria-hidden` and clipped by the section’s `overflow-hidden`.
- a 4:5 frame: `relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[28px] border-4 border-white bg-coral-soft shadow-[0_24px_60px_-30px_rgba(16,24,40,0.35)]`. The `relative` is required for `next/image`’s `fill`.
- `<Image src={about.photo.src} alt={about.photo.alt} fill priority sizes="(min-width: 1024px) 420px, 100vw" className="object-cover" onError={() => setImageMissing(true)} />` or the existing tinted fallback text.
- A white analytics card absolute at the bottom-left: `w-[180px] rounded-[20px] border border-line bg-white p-4 shadow-lg`, with a `BarChart3` icon and four CSS bars of different heights in coral/teal/yellow. Mark the card `aria-hidden="true"`; it is decorative.
- A subtle one-time entry: `initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.04 }}`, `whileInView={{ opacity: 1, scale: 1 }}`, `viewport={{ once: true, amount: 0.3 }}`, `transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: EASE }}`.

Mobile: `mx-auto w-full max-w-[320px] sm:max-w-[400px] lg:max-w-none`.

- [ ] **Step 2: Rewrite `Hero.tsx`**

`"use client"`. Keep the existing highlight parsing (`before`, `highlighted`, `after`) from `siteContent.hero`.

Layout:

- `<section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden bg-canvas">`
- Outer `<motion.div className="container-page grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:py-32" variants={staggerParent} initial={shouldReduceMotion ? false : "hidden"} animate="visible">`.
- Copy column is `motion.div` with `lg:col-span-7` and `variants={staggerParent}`; visual column is `motion.div` with `lg:col-span-5` and `variants={staggerChild}`. The eyebrow, `h1`, subtext, CTA row, and service-strip blocks must each be `motion.*` elements with `variants={staggerChild}` so the copy column staggers them and the visual follows.
- Eyebrow: pill (`inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-navy`) with a `size-2 rounded-full bg-teal` dot. Text `hero.eyebrow`.
- `h1#hero-heading`: `mt-6 max-w-[15ch] font-display text-[clamp(2.75rem,7vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.03em] text-navy`.
- Highlight: for each word in `highlighted`, render a `motion.span` with `variants={staggerChild}` and preserve the original space between words so the heading’s `textContent` still contains `measurable growth`. The last word gets a relative wrapper with a `motion.span` yellow marker (`absolute inset-x-0 bottom-[0.06em] h-[0.34em] origin-left -rotate-1 bg-yellow`) and the word in `relative font-accent italic text-navy`. The marker uses `initial={{ scaleX: shouldReduceMotion ? 1 : 0 }}`, `animate={{ scaleX: 1 }}`, and `transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.55, ease: EASE }}`; it is decorative, so add `aria-hidden="true"`. Non-last highlighted words render in `font-accent italic text-coral`. Do not alter the heading string.
- Subtext: `mt-6 max-w-[56ch] text-[17px] leading-relaxed text-muted sm:text-[19px]`.
- CTA row: `mt-8 flex flex-wrap gap-3`. Primary anchor to `hero.primaryCta.href` with `buttonVariants({ variant: "brand", size: "pill" })` and `ArrowRight`; secondary anchor with `buttonVariants({ variant: "brandOutline", size: "pill" })`. Include visually hidden external-text handling only if `external`.
- Service strip: use `siteContent.services.items.slice(0, 3).map(item => item.title).join(" · ")` in `mt-8 text-[13px] font-medium uppercase tracking-[0.12em] text-muted`. This uses existing content; do not write a new tagline.
- The visual `motion.div` contains `<HeroVisual />`.
- Add one coral ring decoration in the section background (`aria-hidden`, absolute, clipped). Do not loop it.

- [ ] **Step 3: Run lint and build**

Run:
```bash
npm run lint
npm run build
```
Expected: both exit 0.

- [ ] **Step 4: Verify hero structure and photo**

Start `npm run start`, then:
```bash
node scripts/verify-ui.mjs --assert "document.querySelector('#hero-heading')?.textContent.includes('measurable growth') && document.querySelector('#top img')?.complete && document.querySelector('#top img')?.naturalWidth > 0 && document.querySelector('#top a[href=\"#work\"]') && document.querySelector('#top a[href=\"#contact\"]')"
```
Expected: `ok: true` at all three widths; no overflow.

- [ ] **Step 5: Verify reduced motion**

```bash
node scripts/verify-ui.mjs --reduced --assert "(()=>{const s=getComputedStyle(document.querySelector('#hero-heading'));return s.opacity==='1'&&(s.transform==='none'||s.transform==='matrix(1, 0, 0, 1, 0, 0)');})()"
```
Expected: `ok: true`; the heading is visible and not offset.

- [ ] **Step 6: Review the hero screenshots**

Open `.screenshots/page-375.png`, `page-768.png`, and `page-1440.png`. Confirm the photo is not clipped, the yellow marker sits behind “growth,” the CTAs fit without overflow, and the analytics card does not cover the photo’s face.

- [ ] **Step 7: Commit**

```bash
git add src/components/Hero.tsx src/components/HeroVisual.tsx
git commit -m "feat: build editorial hero with photo and analytics composition"
```

---

## Task 6: About section

**Files:**
- Modify: `src/components/About.tsx`

**Interfaces:**
- Consumes: `siteContent.about`, `SectionLabel`, `Reveal`, `buttonVariants`, `Separator`.
- Produces: `#about` two-column section with photo, facts, CV.

- [ ] **Step 1: Rewrite the visual layer**

`"use client"` for the image fallback state.

Layout:

- `<section id="about" aria-labelledby="about-heading" className="border-t border-line bg-white">`
- `container-page grid gap-12 py-20 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-32`
- Left `lg:col-span-5`: a relative photo wrapper, max-w 400px, with a yellow offset square (`bg-yellow`) behind the top-right and a coral outline ring behind the bottom-left. Frame: `relative aspect-[4/5] overflow-hidden rounded-[28px] border border-line bg-coral-soft`. The `relative` is required for `next/image`’s `fill`. Use the same `Image`/fallback pattern as Hero.
- Right `lg:col-span-7`: `<SectionLabel index="01" label="About" />`, `h2#about-heading` (`font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-tight tracking-[-0.03em] text-navy`), paragraphs, `<Separator className="my-6 bg-line" />`.
- Facts: `<ul className="grid gap-5 sm:grid-cols-3">`; each fact is an `<li>` with a 2px top rule (`border-t-2`) colored coral-deep, teal-deep, yellow in order, and `pt-3 text-[15px] font-medium leading-snug text-navy`. Render the fact text verbatim.
- CV: `<a href={about.cvCta.href} download className={buttonVariants({ variant: "brandOutline", size: "pill" })}>` with a `Download` icon. Keep the download attribute.
- Use `Reveal` with delay 0 for the photo and 0.1 for the text.

- [ ] **Step 2: Run lint and build**

Run:
```bash
npm run lint
npm run build
```
Expected: both exit 0.

- [ ] **Step 3: Verify About**

```bash
node scripts/verify-ui.mjs --assert "document.querySelectorAll('#about li').length === 3 && document.querySelector('#about a[href=\"/cv.pdf\"]')?.hasAttribute('download') && document.querySelector('#about img')?.complete"
```
Expected: `ok: true`; no overflow. Review the 375px screenshot for photo/fact wrapping.

- [ ] **Step 4: Commit**

```bash
git add src/components/About.tsx
git commit -m "feat: redesign about section with photo and fact strip"
```

---

## Task 7: Services section

**Files:**
- Modify: `src/components/Services.tsx`

**Interfaces:**
- Consumes: `siteContent.services`, `SectionLabel`, `Reveal`.
- Produces: `#services` asymmetric four-card grid with distinct surfaces.

- [ ] **Step 1: Rewrite the visual layer**

Keep this a Server Component; use `Reveal` for entry motion and CSS for hover. Import `Megaphone`, `Search`, `Mail`, `BarChart3` from `lucide-react`.

Layout:

- `<section id="services" aria-labelledby="services-heading" className="border-t border-line bg-canvas">`
- `container-page py-20 sm:py-24 lg:py-32`
- Header: `<SectionLabel index="02" label="Services" />`, then `h2#services-heading` “What I do”.
- Grid: `mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-12`.
- Card spans at lg: `[7,5,5,7]`. Put `lg:col-span-7` / `lg:col-span-5` on the `Reveal` wrapper because it is the grid child; use `className={cn("h-full", index % 2 === 0 ? "lg:col-span-7" : "lg:col-span-5")}`.
- Card surfaces by index:
  1. White: `border border-line bg-white`, coral 4px top bar, number `text-coral-deep`, icon tile `bg-coral-soft text-coral-deep`.
  2. Yellow: `border border-yellow bg-yellow text-navy`, icon tile `bg-white text-navy`.
  3. Navy: `border border-navy bg-navy text-white`, icon tile `bg-white/10 text-teal`, body `text-white/75`.
  4. White: `border border-line bg-white`, teal 4px left bar, number `text-coral-deep`, icon tile `bg-teal-soft text-teal-deep`.
- Base card: `relative overflow-hidden rounded-[24px] p-7 transition-[transform,border-color] duration-200 motion-safe:hover:-translate-y-1` and `h-full`.
- Large index number absolute top-right, `aria-hidden="true"`: `font-display text-6xl font-bold`, `text-navy/5` on white/yellow, `text-white/10` on navy. Mark the coral top bar and teal left bar `aria-hidden="true"` too.
- Icon tile: `grid size-11 place-items-center rounded-[14px]`, Lucide icon `size-5`.
- Title as an `h3`: `font-display text-xl font-bold leading-snug`; body description `mt-3 text-[15px] leading-relaxed`, using `text-muted` on white cards, `text-navy` on yellow, and `text-white/75` on navy.
- Do not add `tabIndex` to the articles.
- Wrap each card in `<Reveal delay={index * 0.08} className="h-full">`.

- [ ] **Step 2: Run lint and build**

Run:
```bash
npm run lint
npm run build
```
Expected: both exit 0.

- [ ] **Step 3: Verify Services**

```bash
node scripts/verify-ui.mjs --assert "document.querySelectorAll('#services article').length === 4 && ![...document.querySelectorAll('#services article')].some(el => el.hasAttribute('tabindex'))"
```
Expected: `ok: true`; no overflow.

- [ ] **Step 4: Commit**

```bash
git add src/components/Services.tsx
git commit -m "feat: redesign services with asymmetric brand surfaces"
```

---

## Task 8: Selected Work and metric display

**Files:**
- Create: `src/components/CaseVisual.tsx`
- Modify: `src/components/CaseStudies.tsx`

**Interfaces:**
- Consumes: `siteContent.caseStudies`, `CaseVisual`, `SectionLabel`, `Reveal`, `Badge`.
- Produces: `#work` navy section with three alternating rows; `CaseVisual({ variant })` for `"social" | "seo" | "email"`.

- [ ] **Step 1: Create `CaseVisual.tsx`**

Props: `variant: "social" | "seo" | "email"`, `className?: string`. Server component.

Render `<div aria-hidden="true" className={cn("relative aspect-[5/4] overflow-hidden rounded-[28px] bg-navy-deep", className)}>` with:

- `social`: three concentric rings in coral, teal, and yellow plus a cluster of four white/10 bars.
- `seo`: a teal dot grid, an ascending coral polyline SVG, and a yellow dot at the peak.
- `email`: three stacked rounded rectangles in white/10 with a coral path and two coral dots.

No text, no fake logos, no fake screenshots.

- [ ] **Step 2: Rewrite `CaseStudies.tsx`**

Keep the existing `parseMetric`, `formatMetric`, and `Metric` logic. Update `Metric` to `text-coral` on navy. Keep the `[` guard so placeholders do not animate. Keep `useReducedMotion()`.

Layout:

- `<section id="work" aria-labelledby="work-heading" className="bg-navy text-white">`
- `container-page py-20 sm:py-24 lg:py-32`
- Header: `<SectionLabel index="03" label="Selected Work" tone="dark" />`, `h2#work-heading` in white.
- Rows: `<div className="mt-10 divide-y divide-white/10">`.
- Each row is `<Reveal delay={index * 0.08} className="py-10 first:pt-0 last:pb-0">`. The `article` itself has no `py-*` and no `first:`/`last:` variants, because every article would be the only child of its reveal wrapper and those variants would apply to every row.
- Each `article`: `grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12`.
- Visual wrapper: `mx-auto w-full max-w-[560px] lg:col-span-5 lg:mx-0 lg:max-w-none`, and `lg:order-2` when `index % 2 === 1`.
- Content wrapper: `lg:col-span-7`, and `lg:order-1` when `index % 2 === 1`.
- Visual variant: `["social", "seo", "email"][index % 3]`.
- Content: index `0${index + 1}` in `text-yellow`; channel label rendered as `<Badge variant="teal" className="h-auto rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]">{study.label}</Badge>`; title as an `h3` in white display; description `text-white/75`; metric below. The teal badge is `bg-teal-soft text-teal-deep` (4.54:1) and is safe on the navy section.
- Keep the metric’s `sr-only` “Result: ” label.
- Do not add a “View case study” link; the data has no URL.

- [ ] **Step 3: Run lint and build**

Run:
```bash
npm run lint
npm run build
```
Expected: both exit 0.

- [ ] **Step 4: Verify Work**

```bash
node scripts/verify-ui.mjs --assert "document.querySelectorAll('#work article').length === 3 && document.querySelector('#work').textContent.includes('[+XX% ROAS]') && document.querySelector('#work').textContent.includes('[+XX% traffic]') && document.querySelector('#work').textContent.includes('[XX% open rate]') && !document.querySelector('#work a[href]')"
```
Expected: `ok: true`; placeholders render verbatim, no invented link, no overflow.

- [ ] **Step 5: Commit**

```bash
git add src/components/CaseVisual.tsx src/components/CaseStudies.tsx
git commit -m "feat: rebuild selected work with editorial case-study rows"
```

---

## Task 9: Education and achievements

**Files:**
- Modify: `src/components/EducationAchievements.tsx`

**Interfaces:**
- Consumes: `siteContent.education`, `siteContent.achievements`, `SectionLabel`, `Reveal`, `Card`, Lucide achievement icons, `motion`/`useReducedMotion`.
- Produces: `#education` two-column timeline/achievement section.

- [ ] **Step 1: Rewrite the visual layer**

Keep `"use client"` for the timeline motion and `useReducedMotion()`. Keep the existing `achievementIcons` map.

Layout:

- `<section id="education" aria-labelledby="education-heading" className="border-t border-line bg-white">`
- `container-page py-20 sm:py-24 lg:py-32`
- Header: `<SectionLabel index="04" label="Education & Achievements" />`, `h2#education-heading` from `education.sectionHeading`.
- Grid: `mt-10 grid gap-12 md:grid-cols-2 md:gap-10 lg:gap-16`.
- Left: `h3` “Education”; `<ol className="relative mt-8 border-l-2 border-coral/30">`. Do not put the timeline padding on the `ol`.
- Each timeline item is a `motion.li` with `relative pb-8 pl-7 last:pb-0`, the existing inline `initial`/`whileInView`/`viewport` props, the reduced-motion duration guard, and a delay of `index * 0.08`. The dot is `aria-hidden="true"` with `absolute top-1.5 -left-2 size-4 rounded-full border-4 border-white bg-coral`; `-left-2` centers it on the `ol` border because the `li` has no left padding of its own.
- Qualification `font-display text-[17px] font-bold leading-snug text-navy`; institution `text-[15px] text-muted`; period `text-sm font-medium text-coral-deep`.
- Right: `md:border-l md:border-line md:pl-8 lg:pl-12`; `h3` from `achievements.heading`; grid `mt-6 grid gap-4 sm:grid-cols-2`.
- Achievement card: wrap a `Card` in a plain `<article className="h-full">` so each achievement is an article without putting a `div` between the grid and its article. `Card` classes: `h-full rounded-[20px] border border-line bg-card p-5 ring-0 transition-[transform,border-color] duration-200 motion-safe:hover:-translate-y-1 hover:border-teal-deep`; icon tile `size-10 rounded-[12px]`, colors by index `[coral-soft/coral-deep, teal-soft/teal-deep, yellow/navy, coral-soft/coral-deep]`; title `text-[15px] font-semibold leading-snug text-navy`; year `text-sm text-muted`.
- Wrap each achievement article in `Reveal` with `className="h-full"` and an 80ms stagger. Do not add `tabIndex` to the articles or cards.
- No horizontal overflow from the timeline dot.

- [ ] **Step 2: Run lint and build**

Run:
```bash
npm run lint
npm run build
```
Expected: both exit 0.

- [ ] **Step 3: Verify Education**

```bash
node scripts/verify-ui.mjs --assert "document.querySelectorAll('#education ol li').length === 2 && document.querySelectorAll('#education article').length === 4"
```
Expected: `ok: true`; no overflow at 375.

- [ ] **Step 4: Commit**

```bash
git add src/components/EducationAchievements.tsx
git commit -m "feat: redesign education timeline and achievement cards"
```

---

## Task 10: Tools section

**Files:**
- Create: `src/components/ToolTile.tsx`
- Modify: `src/components/Tools.tsx`

**Interfaces:**
- Consumes: `siteContent.tools`, `SectionLabel`, `Reveal`.
- Produces: `#tools` tool wall; `ToolTile({ name, index })` and `monogram(name): string`.

- [ ] **Step 1: Create `ToolTile.tsx`**

Export:

```ts
export function monogram(name: string): string;
export default function ToolTile({ name, index }: { name: string; index: number }): JSX.Element;
```

Monogram: if the name matches `/^[A-Z0-9]{2,4}$/`, return it (`GA4`); otherwise take the first letter of each word, join, slice to 3, uppercase.

Tile: `group flex items-center gap-3 rounded-[20px] border border-line bg-white p-4 transition-[transform,border-color] duration-200 motion-safe:hover:-translate-y-1 hover:border-teal-deep`. Monogram square: `grid size-11 shrink-0 place-items-center rounded-[14px] text-[13px] font-bold`, `aria-hidden="true"`, colors by `index % 4`:

- `bg-coral-soft text-coral-deep`
- `bg-teal-soft text-teal-deep`
- `bg-yellow text-navy`
- `bg-coral-soft text-coral-deep`

Name: `min-w-0 text-[15px] font-medium leading-snug text-navy`.

- [ ] **Step 2: Rewrite `Tools.tsx`**

Server component. Render:

- `<section id="tools" aria-labelledby="tools-heading" className="relative overflow-hidden border-t border-line bg-canvas">`
- A yellow circle decoration (`aria-hidden`, absolute right, `size-64 rounded-full bg-yellow/70`, clipped).
- `container-page py-20 sm:py-24 lg:py-32`.
- Header: `<SectionLabel index="05" label="Tools I Use" />`, `h2#tools-heading` from `tools.heading`.
- Grid: `<ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">`.
- Each tool is an `<li key={tool}>` containing `<Reveal delay={index * 0.05} className="h-full"><ToolTile name={tool} index={index} /></Reveal>`. Keep the `li` structure so the list remains semantic and the verification count is correct.
- Do not add categories or tools.

- [ ] **Step 3: Run lint and build**

Run:
```bash
npm run lint
npm run build
```
Expected: both exit 0.

- [ ] **Step 4: Verify Tools**

```bash
node scripts/verify-ui.mjs --assert "document.querySelectorAll('#tools li').length === 8 && document.querySelectorAll('#tools li')[2].textContent.includes('GA4')"
```
Expected: `ok: true`; `#tools` exists; no overflow.

- [ ] **Step 5: Commit**

```bash
git add src/components/ToolTile.tsx src/components/Tools.tsx
git commit -m "feat: redesign tools as a monogram tile wall"
```

---

## Task 11: Contact section

**Files:**
- Modify: `src/components/Contact.tsx`

**Interfaces:**
- Consumes: `siteContent.contact`, `SectionLabel`, `Reveal`, `buttonVariants`.
- Produces: `#contact` coral closing section with email CTA and links.

- [ ] **Step 1: Rewrite the visual layer**

Keep this a Server Component. Layout:

- `<section id="contact" aria-labelledby="contact-heading" className="relative overflow-hidden bg-coral text-navy">`
- Decorations: a yellow quarter-circle clipped at the right/bottom, a navy outline ring, all `aria-hidden`.
- `container-page relative z-10 py-24 sm:py-32`.
- `<SectionLabel index="06" label="Contact" tone="coral" />`
- `h2#contact-heading` in `font-display text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-navy`; text from `contact.heading`.
- Body: `mt-5 max-w-[56ch] text-[17px] leading-relaxed text-navy sm:text-[19px]`; keep the `[X]` placeholder.
- Links list: `mt-9 flex flex-wrap items-center gap-x-6 gap-y-4`.
- Primary link (`variant === "primary"`): an anchor with `buttonVariants({ variant: "dark", size: "pill" })` and `ArrowRight`.
- Secondary links: `relative inline-flex min-h-11 items-center gap-1.5 pb-0.5 text-[17px] font-semibold text-navy after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-navy after:transition-transform after:duration-200 hover:after:scale-x-100`; external links get `target="_blank"`, `rel="noopener noreferrer"`, `ArrowUpRight`, and a visually hidden “opens in a new tab.”
- Keep `download` on the CV link.
- Wrap each block in `Reveal` with 100ms stagger.
- Do not add a form.

- [ ] **Step 2: Run lint and build**

Run:
```bash
npm run lint
npm run build
```
Expected: both exit 0.

- [ ] **Step 3: Verify Contact**

```bash
node scripts/verify-ui.mjs --assert "document.querySelector('#contact h2').textContent.includes('Grow Something Together') && document.querySelector('#contact a[href^=\"mailto:\"]') && document.querySelector('#contact a[target=\"_blank\"]')?.rel.includes('noopener') && document.querySelector('#contact a[href=\"/cv.pdf\"]')?.hasAttribute('download')"
```
Expected: `ok: true`; no overflow; focus outline is navy on the coral surface (manual keyboard check).

- [ ] **Step 4: Commit**

```bash
git add src/components/Contact.tsx
git commit -m "feat: redesign contact as a coral closing section"
```

---

## Task 12: Footer, back-to-top, and page assembly

**Files:**
- Create: `src/components/Footer.tsx`
- Create: `src/components/BackToTop.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `siteContent`, `BrandMark`, `BackToTop`, `Button`, `Tooltip`.
- Produces: `<Footer />` after `</main>`; footer nav, social links, copyright, back-to-top.

- [ ] **Step 1: Create `BackToTop.tsx`**

`"use client"`. Use `useReducedMotion()`, `ArrowUp`, `Button`, `TooltipProvider`/`Tooltip`/`TooltipTrigger`/`TooltipContent`.

Render:
```tsx
<TooltipProvider delay={150}>
  <Tooltip>
    <TooltipTrigger
      render={
        <Button
          variant="darkGhost"
          size="iconPill"
          aria-label="Back to top"
          onClick={() =>
            document.querySelector("#top")?.scrollIntoView({
              behavior: shouldReduceMotion ? "auto" : "smooth",
              block: "start",
            })
          }
        />
      }
    >
      <ArrowUp aria-hidden="true" />
    </TooltipTrigger>
    <TooltipContent side="top">Back to top</TooltipContent>
  </Tooltip>
</TooltipProvider>
```

The `render` composition keeps the real shadcn Button while Base UI adds tooltip trigger behavior.

- [ ] **Step 2: Create `Footer.tsx`**

Server component. Use `siteContent`. Render `<footer className="border-t border-white/10 bg-navy-deep text-white">`.

Layout:

- `container-page py-14`.
- Top row: `flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between`. Include `<BrandMark tone="dark" />`, tagline `siteContent.seo.description` in `max-w-[42ch] text-[15px] leading-relaxed text-white/70`, and `<BackToTop />` aligned right.
- Middle: a `nav aria-label="Footer"` with `mt-8 flex flex-wrap gap-x-5 gap-y-1`. The seven `siteContent.nav` links use `inline-flex min-h-11 items-center text-[14px] text-white/70 hover:text-white`.
- Bottom: `mt-8 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-white/10 pt-6`. Render `© {new Date().getFullYear()} {siteContent.name}` in `text-[13px] text-white/50`, plus the `siteContent.contact.links` as `inline-flex min-h-11 items-center text-[13px] text-white/70 hover:text-white`. External links get `target`/`rel`; the CV keeps `download`.
- No fixed positioning. No new copy beyond the existing tagline and labels.
- Keep the footer links keyboard reachable; the global `footer` focus rule makes the outline yellow.

- [ ] **Step 3: Add the footer to the page**

In `src/app/page.tsx`, import `Footer` and render `<Footer />` after `</main>`. Keep `page.tsx` a Server Component.

- [ ] **Step 4: Run lint and build**

Run:
```bash
npm run lint
npm run build
```
Expected: both exit 0.

- [ ] **Step 5: Verify footer and back-to-top**

```bash
node scripts/verify-ui.mjs --assert "document.querySelector('footer') && document.querySelectorAll('footer nav a').length === 7 && document.querySelector('footer').textContent.includes('[YOUR NAME]') && document.querySelector('footer button[aria-label=\"Back to top\"]')"
```
Expected: `ok: true`; no overflow.

Manually confirm the back-to-top button is reachable with Tab, the tooltip appears on focus/hover, and activating it returns to `#top`.

- [ ] **Step 6: Commit**

```bash
git add src/components/Footer.tsx src/components/BackToTop.tsx src/app/page.tsx
git commit -m "feat: add brand footer and accessible back-to-top"
```

---

## Task 13: Cleanup, contrast audit, and full verification

**Files:**
- Modify: `src/app/globals.css`
- Modify: any file still using old palette tokens
- Create: `scripts/check-contrast.mjs`

**Interfaces:**
- Consumes: all prior tasks.
- Produces: a clean token set, passing audits, final screenshots.

- [ ] **Step 1: Remove the old palette**

Search:
```bash
grep -RIn --exclude-dir=node_modules --exclude-dir=.next -E "text-blue|bg-blue|border-blue|text-orange|bg-orange|border-orange|bg-tint|orange-deep|blue-strong" src
```
Expected: no matches. Replace any remaining usage with the new tokens.

Delete `--color-blue`, `--color-blue-strong`, `--color-orange`, `--color-orange-deep`, and `--color-tint` from `@theme inline`.

- [ ] **Step 2: Create the contrast audit**

Create `scripts/check-contrast.mjs` with a WCAG luminance helper and these pairs/minimums:

```js
const pairs = [
  ["#C93634", "#FFFFFF", 4.5],
  ["#C93634", "#F8F9FA", 4.5],
  ["#C93634", "#FFF1F1", 4.5],
  ["#007A8C", "#FFFFFF", 4.5],
  ["#007A8C", "#F8F9FA", 4.5],
  ["#007A8C", "#E6F6F8", 4.5],
  ["#667085", "#FFFFFF", 4.5],
  ["#667085", "#F8F9FA", 4.5],
  ["#667085", "#FFF1F1", 4.5],
  ["#101828", "#F8F9FA", 4.5],
  ["#101828", "#FE4A49", 4.5],
  ["#101828", "#FED766", 4.5],
  ["#FFFFFF", "#101828", 4.5],
  ["#FFFFFF", "#0A0F1A", 4.5],
  ["#FFFFFF", "#C93634", 4.5],
  ["#B7BABF", "#101828", 4.5],
  ["#C3C5C9", "#101828", 4.5],
  ["#85878D", "#0A0F1A", 4.5],
  ["#FE4A49", "#F8F9FA", 3],
  ["#FE4A49", "#101828", 3],
];
```

Print each ratio and exit 1 if any pair is below its minimum.

- [ ] **Step 3: Run the contrast audit**

Run: `node scripts/check-contrast.mjs`
Expected: all pairs pass, exit 0.

- [ ] **Step 4: Run the full responsive audit**

Ensure `npm run start` is running, then:
```bash
node scripts/verify-ui.mjs
```
Expected: 375, 768, 1440 all `ok: true`, no overflow. Review every screenshot.

- [ ] **Step 5: Run the reduced-motion audit**

```bash
node scripts/verify-ui.mjs --reduced
```
Expected: all widths `ok: true`; content visible. Inspect the hero and revealed sections for any element stuck at opacity 0.

- [ ] **Step 6: Check long placeholders at 375**

```bash
node scripts/verify-ui.mjs --widths 375 --assert "Array.from(document.querySelectorAll('p,h1,h2,h3,h4,li')).every(el => el.scrollWidth <= el.clientWidth + 1)"
```
Expected: `ok: true`; no block-level overflow from long bracketed copy.

- [ ] **Step 7: Check sticky-header anchor offset**

```bash
node scripts/verify-ui.mjs --widths 1440 --assert "(async()=>{const a=document.querySelector('nav[aria-label=\"Primary\"] a[href=\"#contact\"]');a.click();await new Promise(r=>setTimeout(r,900));const top=document.querySelector('#contact').getBoundingClientRect().top;const header=document.querySelector('header').getBoundingClientRect().height;return top >= header - 2;})()"
```
Expected: `ok: true`.

- [ ] **Step 8: Run the final lint and build**

```bash
npm run lint
npm run build
```
Expected: both exit 0.

- [ ] **Step 9: Manual keyboard and focus pass**

At 1440 and 375:

- Tab through the skip link, brand, nav links, contact CTA, menu trigger, hero CTAs, About CV, service cards (not focusable), case-study rows (not focusable), achievement cards (not focusable), tool tiles (not focusable), contact links, footer links, back-to-top.
- Confirm every focusable element has a visible outline on the correct surface (teal on light, yellow on navy, navy on coral).
- Confirm the mobile sheet traps focus and returns it to the menu trigger when closed.
- Confirm the back-to-top tooltip appears on keyboard focus.

- [ ] **Step 10: Prepare the final report**

Record:

- the redesign summary;
- modified and created files;
- dependencies installed (none);
- assets the user still needs to provide (`public/cv.pdf`; optional compressed `profile-photo.jpg`; optional Lottie JSON);
- lint/build results;
- any remaining issues.

- [ ] **Step 11: Commit**

```bash
git add src/app/globals.css scripts/check-contrast.mjs src
git commit -m "chore: remove legacy palette and finish accessibility audit"
```

---

## Plan Self-Review

- **Spec coverage:** tokens/type (§7), base/focus (§7.4), navbar (§8.1), hero (§8.2), about (§8.3), services (§8.4), work (§8.5), education (§8.6), tools (§8.7), contact (§8.8), footer (§8.9), motion (§9), architecture (§10), content (§11), accessibility (§12), responsive (§13), verification (§14) all have owning tasks.
- **No invented content:** case-study challenge/strategy fields, project links, form, Lottie JSON, and client names are explicitly excluded; only the approved nav/CTA/heading changes are made.
- **Type consistency:** `SectionLabel` tone union `"light" | "dark" | "coral"` is used consistently; `CaseVisual` variant union is fixed; `ToolTile` and `monogram` signatures are defined once; `Reveal` props match all call sites.
- **Semantics:** the education timeline keeps `motion.li` inside `<ol>`; tools uses `<ul>`/`<li>`; work row padding lives on the `Reveal` wrapper; achievement articles wrap `Card`; no interactive cards get `tabIndex`.
- **Review Focus:** contrast → Task 13; Sheet → Task 4; long placeholders → Task 13; reduced motion → Tasks 5 and 13; sticky anchor → Tasks 4 and 13.
- **Proportion:** the plan defines interfaces, exact tokens, and assertions; it does not transcribe full component bodies.
