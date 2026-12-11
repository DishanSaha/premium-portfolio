# Premium Digital Marketer Portfolio — Redesign Design

**Date:** 2026-12-12
**Status:** Awaiting approval
**Chosen approach:** A — evolve the existing implementation in place

## 1. Intent

The current site is a clean, competent navy/blue/orange portfolio. It reads as a good template. This redesign should make it read as a **specific person's creative practice**: editorial, confident, warm, and conversion-focused.

The audience is a prospective client or hiring manager who lands on the page with no context. Within the first screen they should understand:

- this is a digital marketer, not a generalist developer;
- the work is strategic and measurable;
- the person has a distinct visual point of view.

The redesign is a visual and interaction-layer change. The content model, section order, accessibility work, and working behavior stay. The existing structure is sound; the identity is not yet distinctive.

## 2. Goals

1. Replace the navy/blue/orange identity with a coral/yellow/teal editorial system.
2. Make the hero unmistakably a digital-marketer portfolio.
3. Give every section a different composition instead of repeating one card grid.
4. Add a premium footer and complete the navigation (Home and Tools included).
5. Add purposeful motion: staggered hero, section reveals, card hovers, active-nav indicator, metric count-up.
6. Keep every existing piece of copy and every `[bracketed]` placeholder exactly as written.
7. Preserve server/client boundaries: `page.tsx` stays a Server Component.
8. Keep the site accessible, keyboard-friendly, reduced-motion safe, and free of horizontal overflow at 375/768/1440.
9. Finish with `npm run lint` and `npm run build` passing.

## 3. Non-goals

- No new pages, routes, CMS, backend, or contact form.
- No invented clients, campaign results, certifications, tools, job titles, years, or locations.
- No fabricated case-study challenge/strategy/result fields. The existing `description` is the overview; that is all the content supports.
- No Lottie JSON authoring. The CSS/SVG analytics visual is the approved fallback.
- No continuous looping animation, bounce, parallax, or scroll-jacking.
- No dependency additions. `motion`, shadcn/Base UI, `lucide-react`, and `lottie-react` are already installed.

## 4. Anti-goals

These would make the redesign a failure even if it builds:

- Looking like default shadcn: identical rounded cards, default rings, default button sizes.
- Gradient soup, glassmorphism everywhere, or heavy drop shadows.
- Repeating the same three-column card grid in every section.
- White text on coral or teal at body size (contrast failure).
- Yellow used as text on white (contrast failure).
- Fake metrics, fake logos, fake client names, or invented experience.
- Motion that fights reading, loops forever, or ignores reduced motion.
- Horizontal scrolling or clipped content at 375px.

## 5. Constraints

### Stack

- Next.js 16.5.1 App Router, React 19, TypeScript.
- Tailwind CSS v4 with `@theme inline` tokens in `src/app/globals.css`.
- `motion` 15, imported from `motion/react`.
- shadcn `base-nova` style on Base UI primitives (`@base-ui/react`).
- `lucide-react` for icons.
- `lottie-react` remains installed; no JSON asset is supplied, so it is not rendered.
- `next/image` for the local profile photo.

### Existing content

`src/data/content.ts` is the single source of truth. Every bracketed placeholder stays verbatim. The following copy changes are approved as part of this redesign:

- `hero.primaryCta` → `{ label: "View My Work", href: "#work" }`
- `hero.secondaryCta` → `{ label: "Let's Talk", href: "#contact" }`
- `about.heading` → `"A Little About Me"`
- `contact.heading` → `"Let's Grow Something Together."`
- `nav` → Home, About, Services, Work, Education, Tools, Contact.

No other copy is added to `content.ts`. Section overlines such as “01 / About” are UI chrome, not claims.

### Base UI constraint

Base UI's `Button` must not render an `<a>` (its documentation is explicit). Link CTAs use `buttonVariants` on an `<a>`; real buttons (mobile menu trigger, back-to-top) use shadcn `Button`.

### Assets

- `public/profile-photo.jpg` exists at 1173×1341, 1.85 MB.
- `public/cv.pdf` is a placeholder and must be replaced by the user.
- No case-study images exist. Case-study visuals are CSS/SVG compositions, not fake screenshots.

### Contrast matrix

Measured with the WCAG relative-luminance formula:

| Pair | Ratio | Use |
|---|---:|---|
| Navy `#101828` / canvas `#F8F9FA` | 16.84 | Body/headings |
| Navy / white | 17.75 | Body/headings |
| Muted `#667085` / white | 4.97 | Body copy |
| Muted / canvas | 4.72 | Body copy |
| Coral-deep `#C93634` / white | 5.17 | Small coral text |
| Coral-deep / canvas | 4.91 | Small coral text on canvas |
| Coral-deep / coral-soft | 4.70 | Small coral text on coral tint |
| White / coral-deep | 5.17 | Button text on hover |
| Teal-deep `#007A8C` / white | 5.05 | Links/small teal text |
| Navy / coral `#FE4A49` | 5.32 | Text on coral buttons/sections |
| Navy / yellow `#FED766` | 12.78 | Text on yellow highlights |
| White / navy | 17.75 | Text on dark sections |
| Coral / navy | 5.32 | Accents on dark sections |
| Teal / navy | 5.61 | Accents on dark sections |
| Yellow / navy | 12.78 | Accents on dark sections |
| White / coral | 3.34 | **Large display only, never body text** |
| White / teal | 3.16 | **Large display only, never body text** |
| Yellow / white | 1.39 | **Never text on white** |
| Teal / coral | ~1.03 | **Never** |

Rules derived from this:

- Coral buttons carry **navy** text on the coral base (5.32:1).
- On hover, coral buttons darken to `coral-deep` and switch to **white** text (5.17:1). Never navy text on `coral-deep` (3.43:1).
- Coral links/labels at body size use `coral-deep`; this is safe on white (5.17:1), canvas (4.91:1), and coral-soft (4.70:1). Plain `coral` on light is large-display only.
- Teal links at body size use `teal-deep`; `teal` is for icons, rules, and dark backgrounds.
- Yellow is a surface/marker behind navy, never a text color on light.
- The coral Contact section uses navy text and yellow/navy decoration only.

## 6. Approaches Considered

### A. Evolve in place — chosen

Keep section IDs, data types, and the existing accessibility/motion foundation. Rewrite the visual layer section by section; recompose Hero, Work, Contact, and add the Footer.

**Trade-off:** less freedom than a greenfield build, but preserves working behavior and keeps the change reviewable. This is the best fit for “do not unnecessarily rebuild.”

### B. Rebuild the page shell

New component architecture around the same data.

**Trade-off:** more visual freedom, but discards working motion/accessibility details, increases regression risk, and adds no value the content model needs. Rejected.

### C. Hybrid

Rebuild Hero, Work, Contact, Footer; evolve the rest.

**Trade-off:** middle ground, but creates two component languages on one page. Rejected in favor of a consistent evolved system.

## 7. Design System

### 7.1 Colour tokens

Add to `@theme inline`:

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
```

Remove the old `blue`, `blue-strong`, `orange`, `orange-deep`, `tint` tokens and every usage. Keep the shadcn semantic variables but align `--primary`/`--ring` with navy/teal so primitive defaults are not blue.

`body` becomes `bg-canvas text-navy`. Selection becomes coral with navy text.

### 7.2 Typography

- **Display:** Space Grotesk 500/700. Tight tracking (`-0.03em`), line-height 1.0–1.08.
- **Body:** Inter 400/500/600. 17–18px, line-height 1.65.
- **Accent:** Instrument Serif italic 400, used for one or two words per composition (hero highlight, occasional section word). This is the signature editorial detail.
- **Eyebrow:** Inter 600, 12px, uppercase, tracking `0.16em`.

Font wiring in `layout.tsx`:

- `--font-sans: var(--font-inter)` — fixes the current bug where Geist is mapped to `--font-sans` while Inter is loaded but unused.
- `--font-display: var(--font-space-grotesk)`.
- `--font-accent: var(--font-instrument-serif)`.
- Remove Geist from the layout.

Hero headline scale: `clamp(2.75rem, 7vw, 5.5rem)`. Section headings: `clamp(2rem, 4.5vw, 3.5rem)`. Contact heading: `clamp(2.25rem, 6vw, 4.5rem)`.

### 7.3 Shape and surface language

- Large panels: 28–32px radius.
- Cards: 20–24px radius, varied by role.
- Buttons/badges: pill or 12–14px radius.
- Borders: 1px `line` on light, `white/12` on navy.
- Shadows: at most one soft shadow on the hero photo/analytics card; no shadow stacks.
- Decorative vocabulary: coral circles/rings, yellow quarter-circles and marker blocks, teal dot grids, thin navy rules. All `aria-hidden`.
- No gradients.

### 7.4 Focus and interaction

- Global focus: 2px `teal-deep` outline, 3px offset on light.
- On navy: `yellow` outline.
- On coral: `navy` outline.
- Hover lift only under `motion-safe`; press settles back. Links use animated underlines (`background-size` or a pseudo-element), not color-only changes.
- Coral button hover changes both surface and text: `bg-coral` + navy text → `bg-coral-deep` + white text. Lift is additive, not a substitute for the state change.
- Buttons keep a minimum 44px target.

## 8. Page Structure

Order stays: Hero → About → Services → Work → Education & Achievements → Tools → Contact → Footer.

Background rhythm:

1. Hero — canvas
2. About — white
3. Services — canvas
4. Work — navy
5. Education — white
6. Tools — canvas
7. Contact — coral
8. Footer — navy-deep

Every section uses `id`, `aria-labelledby`, and the shared container (`max-width: 1200px`).

### 8.1 Navbar

```
[✦ mark] [YOUR NAME]        Home  About  Services  Work  Education  Tools  Contact   [Let's Talk]
```

- Sticky, `top-0`, z-50.
- At top: canvas/transparent. After 32px: `bg-white/85`, backdrop blur, bottom border `line`, subtle shadow.
- Desktop links are 15px medium, navy. Active link gets a coral dot/underline animated with `layoutId`; `aria-current="true"`.
- Logo: coral rounded square with a navy Lucide asterisk/sparkle mark plus `siteContent.name` in display type. The name is a placeholder; do not derive a monogram from `[`.
- Contact CTA: coral pill with navy text.
- Mobile: menu button (shadcn `Button`, `aria-expanded`) opens the shadcn `Sheet` from the right. Sheet is canvas/white, large links, coral active marker, contact CTA at the bottom, close button. Closing on link click; focus returns to the trigger; Escape works via the primitive.
- Active section via `IntersectionObserver` with `rootMargin: "-40% 0px -55% 0px"`.
- `scroll-padding-top` updated so anchors clear the sticky bar.

### 8.2 Hero

Desktop sketch:

```
[ ● DIGITAL MARKETER ]                         ┌──────────────────┐
                                               │                  │
I turn attention                               │   profile photo  │
into measurable                                │   arch frame     │
growth.                                        │  ▢ coral offset  │
                                               │  ◯ yellow        │
[ View My Work → ]  [ Let's Talk ]             │  [analytics]     │
                                               └──────────────────┘
Paid media · SEO · Content strategy
```

- 12-column grid: 7 columns copy, 5 columns visual, gap 48–64px.
- Left: eyebrow pill (teal dot, white bg, line border), oversized headline, subtext (existing copy, including its placeholder), two CTAs.
- Highlight treatment: `measurable` in coral Instrument Serif italic; `growth` in navy on a yellow marker block, also serif italic. The yellow marker scales in from the left once.
- Primary CTA: coral pill, navy text, arrow icon; hover deepens to coral-deep with white text. Secondary: outline navy pill, teal-deep hover.
- Right: 4:5 photo, arch top (`rounded-t-[999px]`), 28px bottom radius, white border. Coral offset block behind bottom-right; yellow circle behind top-left; teal dot grid. An overlapping white analytics card (CSS bars + sparkline + `BarChart3`) sits at the bottom-left. No numbers/labels that imply real results; mark decorative art `aria-hidden`.
- The hero photo is the only visual using a soft shadow.
- Mobile: copy first, then the visual at max 320px centered. Decorations stay inside `overflow-hidden`; analytics card may overlap only the photo.
- 768: stacked, visual max 400px, right-aligned.
- 1440: side-by-side as sketched.

### 8.3 About

```
┌────────────────┐       01 / ABOUT
│                │       A Little About Me
│  profile photo │       [paragraph 1]
│  ▢ yellow      │       [paragraph 2]
│  ◯ coral       │       ─────────────────────────────
└────────────────┘       [Based in City] [X years] [X+ campaigns]
                         [ Download CV ]
```

- Two columns: 5/7 at lg, stacked below.
- Left: photo in a 28px-radius frame, yellow offset square behind top-right, coral ring/dot accent, one soft border.
- Right: overline, heading with “About” optionally in Instrument Serif italic, paragraphs, a `Separator`, then three facts as a stat strip. Each fact gets a 4px colored rule/dot (coral, teal, yellow) and wraps safely. Facts are placeholders; display verbatim, no count-up.
- CV button: outline navy/teal-deep, download attribute preserved.
- Mobile: photo first, then text; no fixed width.

### 8.4 Services — What I Do

Desktop sketch:

```
02 / SERVICES        What I do
┌──────────────────────────────┐  ┌─────────────────────┐
│ 01  Paid Social & Search  ◉  │  │ 02  SEO & Content   │
│     description              │  │     description     │  (yellow)
└──────────────────────────────┘  └─────────────────────┘
┌─────────────────────┐  ┌──────────────────────────────┐
│ 03  Email & Autom.  │  │ 04  Analytics & Reporting    │
│     (navy)          │  │     description              │  (teal edge)
└─────────────────────┘  └──────────────────────────────┘
```

- 12-column asymmetric grid: 7/5 then 5/7. Two equal columns at md; one at mobile.
- Four distinct surfaces:
  1. White card, coral 4px top rule, coral number, `Megaphone` icon.
  2. Yellow card, navy text, navy icon in a white tile, `Search`.
  3. Navy card, white text, teal icon in a white/10 tile, `Mail`.
  4. White card, teal 4px left rule, coral number, `BarChart3`.
- Large faint index (`01`–`04`) in display type; service title; existing description only.
- Hover: 4px lift, border/edge emphasis, icon tile color shift. No `tabIndex` on non-interactive articles.
- Reveal stagger 80ms.

### 8.5 Selected Work

This is the showpiece.

Desktop sketch (row 1):

```
03 / SELECTED WORK        Selected work
┌────────────────────────────────────────────────────────────┐
│ ┌─────────────────────┐  [Client] · Paid social            │
│ │  CSS/SVG visual 01  │  [Campaign name]                   │
│ │  bars + rings       │  [description overview]            │
│ │                     │  [+XX% ROAS]   ← placeholder       │
│ └─────────────────────┘                                    │
└────────────────────────────────────────────────────────────┘
row 2 reversed → row 3 normal
```

- Navy section, white text, top border `white/10` between rows.
- Each case study is a 12-column editorial row, not a repeated card: visual 5 columns, content 7. Alternate visual left/right at lg (`lg:order-*`).
- Visual panels are unique CSS/SVG compositions per index:
  - Paid social: concentric rings + bar cluster.
  - SEO: ascending line + dot grid.
  - Email: stacked envelope-ish rectangles + path.
  Colors: coral, yellow, teal, white/10, on a navy-deep panel.
- Content: index (`01`, `02`, `03`) in yellow, channel label in teal, title in white display, description at `white/75`, metric in coral display type.
- Metrics: keep the existing parser/count-up for real numbers. Placeholders containing `[` render verbatim with no animation. No invented results.
- No “View case study” link because `content.ts` has no project URL. Adding one would be fake functionality.
- Mobile: stack visual then content; metric below; no horizontal overflow. 768: still stacked, visual max 560px.

### 8.6 Education & Achievements

```
04 / EDUCATION & ACHIEVEMENTS
Education                       Certifications & Achievements
│● [Degree name]                ┌────────────┐ ┌────────────┐
│  [University name]            │ Award      │ │ BadgeCheck │
│  [Year] – [Year]              └────────────┘ └────────────┘
│● [Course or diploma]          ┌────────────┐ ┌────────────┐
│  [Institution] [Year]         │ Trophy     │ │ Star       │
```

- Two columns at md+, separated by a vertical `line` or `Separator`.
- Left: timeline with a 2px coral/30 line and coral nodes; qualification, institution, period (period in coral-deep).
- Right: 2×2 achievement cards. Icon tiles alternate coral-soft/teal-soft/yellow-soft/coral-soft; icon colors coral-deep, teal-deep, navy, coral-deep. Cards use `Card` with custom padding/radius, no default ring.
- Keep the existing Lucide mapping (`Award`, `BadgeCheck`, `Trophy`, `Star`).
- Stagger reveals; mobile single column (achievements 2-up at sm).

### 8.7 Tools I Use

```
05 / TOOLS I USE        Tools I use
┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐
│  G     │ │  M     │ │  GA4   │ │  GSC   │
│Google  │ │Meta Ads│ │        │ │        │
└────────┘ └────────┘ └────────┘ └────────┘
...
```

- Canvas section with a large yellow circle decoration partially clipped at the right edge.
- 8 tiles in `2 / 3 / 4` columns (375 / 768 / 1440).
- Each tile: white surface, 1px line, 20px radius, a colored monogram square, tool name in navy. Monograms are derived from the tool name (initials; `GA4` stays `GA4`), not official logos.
- Hover: 4px lift, teal-deep border, monogram shifts to coral. No new categories or tools.
- Reveal stagger 50ms.

### 8.8 Contact

```
06 / CONTACT
Let's Grow Something Together.
[Tell me about your brand and I'll reply within [X] days.]

[ Email → ]    LinkedIn ↗    Download CV
                                      ◯ yellow
```

- Full-bleed coral section, navy text. This is the bold close before the footer.
- Oversized heading (existing `contact.heading` updated to the approved line), body copy with the `[X]` placeholder intact.
- Primary email CTA: navy pill, white text, arrow icon. Secondary links: navy text with a thick navy underline that animates on hover, plus `ArrowUpRight` for external.
- Decorative: large yellow quarter-circle clipped at the right/bottom, navy outline ring. No teal on coral.
- No contact form: there are no form fields or endpoint in the data, and adding one would invent functionality. Email/social links remain the conversion path.
- Mobile: stacked links, 44px targets.

### 8.9 Footer

```
[✦] [YOUR NAME]        Home About Services Work Education Tools Contact
Paid media, SEO and content strategy...          [↑ Back to top]
© 2026 [YOUR NAME]     Email · LinkedIn
```

- Navy-deep background, white text, top border `white/10`.
- Brand mark + name, short tagline (reuse `siteContent.seo.description`, no new claims), nav shortcuts from `siteContent.nav`, social links from `siteContent.contact.links`.
- Copyright: `© {current year} {siteContent.name}`. Name placeholder stays.
- Back-to-top: shadcn `Button` + `Tooltip`, arrow-up icon, scrolls to `#top`; `behavior: "smooth"` unless reduced motion, then `"auto"`.
- Mobile: stacked brand, nav wraps, back-to-top stays reachable; no fixed positioning.

## 9. Motion

Create `src/lib/motion.ts`:

- `EASE = [0.22, 1, 0.36, 1]`.
- `fadeUp`, `fadeIn`, `staggerParent`, `staggerChild`.
- Durations 0.45–0.65s; stagger 0.06–0.1s.

Implement:

- **Hero:** staggered eyebrow → headline lines → subtext → CTAs → visual. Yellow marker scaleX 0→1 after the headline. One-time.
- **Section reveals:** shared `Reveal` with `once: true`, amount ~0.2, optional delay.
- **Cards:** staggered reveals; hover lift/press via `motion-safe` CSS or Motion `whileHover`/`whileTap`.
- **Photo:** subtle scale 1.04→1 + fade on entry (one-time), reduced-motion fade only.
- **Nav:** active dot/underline `layoutId`; no animation when reduced motion.
- **Metric:** existing count-up only for numeric values; placeholders static.
- **Mobile Sheet:** primitive CSS transitions; optional small link stagger inside.
- **Back-to-top:** smooth scroll unless reduced.
- **Decorative shapes:** entry reveal only. No float loop, no parallax.

Every component using motion calls `useReducedMotion()`; CSS hover lifts use `motion-safe:`. No infinite animation.

## 10. Component Architecture

### New / rewritten

- `src/components/Footer.tsx` — server footer shell.
- `src/components/BackToTop.tsx` — client button + tooltip.
- `src/components/SectionLabel.tsx` — overline number/label + optional rule.
- `src/components/BrandMark.tsx` — logo mark used by Navbar/Footer.
- `src/components/HeroVisual.tsx` — photo composition + CSS analytics card (server-safe; no hooks).
- `src/components/CaseVisual.tsx` — CSS/SVG case-study art by index.
- `src/components/ToolTile.tsx` — monogram tile.
- `src/lib/motion.ts` — shared variants/easing.

### Rewritten visually

- `Navbar.tsx` (client: scroll state, active section, Sheet)
- `Hero.tsx` (client: stagger)
- `About.tsx` (client: image fallback + reveal)
- `Services.tsx` (client: reveal/hover)
- `CaseStudies.tsx` (client: metric count-up + reveal)
- `EducationAchievements.tsx` (client: reveal)
- `Tools.tsx` (mostly server; reveal wrappers may require client — keep it server and use CSS-only hover, or wrap in `Reveal` which is client)
- `Contact.tsx` (client: reveal)
- `Reveal.tsx` (extend props, keep behavior)
- `src/app/page.tsx` (add Footer)
- `src/app/layout.tsx` (fonts)
- `src/app/globals.css` (tokens/base/focus/utilities)
- `src/data/content.ts` (approved copy/nav changes only)

### shadcn customization

- `ui/button.tsx`: add `brand` (coral/navy), `brandOutline`, `dark` variants; sizes `sm/default/lg/pill`; keep Base UI semantics.
- `ui/badge.tsx`: add `coral`, `yellow`, `teal`, `outline` variants.
- `ui/card.tsx`: soften default ring; allow `rounded-[24px]` overrides.
- `ui/sheet.tsx`: brand background, larger width, remove default generic look.
- `ui/tooltip.tsx`: navy tooltip, white text.
- `ui/separator.tsx`: line color token.
- `ui/dialog.tsx`: available but unused unless needed.

Link CTAs: `<a className={buttonVariants({ variant: "brand", size: "pill" })}>`. Real buttons: shadcn `Button`.

## 11. Content and Data Changes

Only these changes in `src/data/content.ts`:

1. `nav` → `Home, About, Services, Work, Education, Tools, Contact` with hrefs `#top`, `#about`, `#services`, `#work`, `#education`, `#tools`, `#contact`.
2. `hero.primaryCta` → `View My Work` / `#work`.
3. `hero.secondaryCta` → `Let's Talk` / `#contact`.
4. `about.heading` → `A Little About Me`.
5. `contact.heading` → `Let's Grow Something Together.`

Everything else — every paragraph, fact, case study, education entry, achievement, tool, contact link, and every bracketed placeholder — stays byte-for-byte.

Add `id="tools"` to the Tools section. The Hero already has `id="top"`.

## 12. Accessibility

- Semantic landmarks: `header`, `nav aria-label`, `main`, `footer`.
- One `h1`; each section has an `h2`; card titles are `h3`/`h4` in order.
- Skip link remains, restyled for the new palette.
- Visible focus on every interactive element; focus ring colors per surface.
- Mobile Sheet: trigger has `aria-expanded`; primitive handles focus trap/restore/Escape.
- Active nav link: `aria-current="true"`.
- Decorative shapes/art: `aria-hidden="true"`.
- Non-interactive cards: no `tabIndex`.
- External links: `target="_blank"`, `rel="noopener noreferrer"`, and a visually hidden “opens in a new tab.”
- Download CV keeps `download`.
- Body text contrast ≥ 4.5:1; large display text ≥ 3:1.
- `prefers-reduced-motion`: no transforms, no count-up, no smooth scroll; content visible immediately.
- Touch targets ≥ 44×44px.

## 13. Responsive

- **375:** single column; nav collapses to Sheet; hero visual max 320px; no fixed-width cards; decorations clipped by `overflow-hidden`; body text 17px; section padding 80px.
- **768:** About/Education two columns; Services two columns; Work stacked with visual max 560px; Tools 3 columns; section padding 96–112px.
- **1440:** 1200px container; Hero 7/5; Services 7/5 then 5/7; Work alternating 5/7; About 5/7; Tools 4 columns; section padding 128px.
- Test `document.documentElement.scrollWidth === window.innerWidth` at all three widths.

## 14. Verification

1. `npm run lint` — zero errors.
2. `npm run build` — zero errors.
3. Headless Chrome at 375/768/1440:
   - no horizontal overflow;
   - photo loads (`currentSrc` populated, fallback hidden);
   - all nav hrefs resolve to existing ids;
   - active nav indicator updates on scroll;
   - mobile Sheet opens, closes on link click, Escape works, focus returns;
   - keyboard tab order is logical and focus rings are visible;
   - reduced-motion emulation shows content without transforms/count-up;
   - screenshot review of every section.
4. Contrast spot-check from the token pairs in §5.
5. Check console for hydration/errors.

## 15. Builder Latitude

Settle these without asking, as long as the design intent holds:

- exact decorative shape placement/sizes;
- exact icon choice among suitable Lucide icons;
- whether a section uses `motion.article` vs a CSS hover wrapper;
- exact animation durations within 0.45–0.65s;
- monogram algorithm details;
- whether Tools uses `Reveal` (client) or pure CSS entry (it may stay server if no motion is needed);
- exact breakpoint where a layout becomes two columns, as long as 375/768/1440 match the intent.

Do not change: palette, section order, content/placeholders, three-color roles, reduced-motion behavior, or add claims/metrics/links that are not in `content.ts`.

## 16. Assets and Remaining Inputs

- **Required from user:** the real `public/cv.pdf` (current file is a placeholder).
- **Optional:** a compressed `profile-photo.jpg` (current is 1.85 MB; Next/Image handles delivery, but a smaller source improves local/dev performance).
- **Optional:** a Lottie JSON if they want a real Lottie hero animation instead of the CSS/SVG fallback.
- No case-study images required; visuals are generated compositions.
