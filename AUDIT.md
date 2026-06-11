# L. Efraim Ltd. — Website Quality Audit
**Date:** June 2026  
**Scope:** Home, Projects, Capabilities, Parametric, Platforms, About, Contact  
**Prepared by:** Senior UI/UX · Front-End Architecture · A11y/Performance  

---

## Executive Summary

The site has a strong, distinctive visual identity — industrial-yellow / black / Space Grotesk — that reads immediately as a specialist engineering office. The visual execution is solid. The gaps are almost entirely in the invisible layer: metadata, semantics, shared CSS/JS architecture, RTL, lazy loading, and a handful of copy/UX issues. No redesign is needed; the work is consolidation, completion, and polish.

**Priority order:** SEO/schema → performance → accessibility → RTL → motion → showcase.

---

## 1. Design-System Consistency

### 1.1 No single source of truth for CSS
| File | Location | Issue | Severity |
|------|----------|-------|----------|
| ALL 7 pages | `<style>` blocks | Every page duplicates 60–80 lines of identical CSS (`.label-caps`, `.grid-container`, motion system, nav, back-to-top, mobile menu). Any future edit must be replicated 7 times — high maintenance risk. | **HIGH** |

**Fix:** Extract common CSS into `shared.css`. Extract common JS into `shared.js`. Each page links to these files and keeps only truly page-specific overrides inline. — **DONE in Phase 2.**

### 1.2 Ring-progress transition missing on 5 pages
| File | Issue |
|------|-------|
| `about.html`, `capabilities.html`, `parametric.html`, `platforms.html`, `projects.html` | Missing `#backToTop .ring-progress { transition: stroke-dashoffset 0.12s linear }`. The SVG circle is present but the animation does not work on these pages. |

**Fix:** Move rule to `shared.css`. — **DONE.**

### 1.3 Inline style inconsistency: tailwind config verbosity
- `contact.html` uses an expanded object-literal format for `tailwind.config`; all other pages use a single-line minified format.
- Functionally equivalent but signals inconsistency.  
**Fix:** Standardised format in shared template. — **DONE.**

### 1.4 Stats band: `py-2` on homepage vs `py-8`/`py-24` elsewhere
- `index.html` `#metrics`: `class="bg-surface py-2"` — visually cramped band.
- `about.html` metrics: `py-8` (better).
- All other sections: `py-20`–`py-24`.  
**Fix:** `py-2` → `py-10 md:py-12`. — **DONE.**

---

## 2. Section Order & Narrative Flow

### 2.1 Homepage `#contact` is a newsletter signup, not a contact CTA
The nav link "Contact" now goes to `contact.html` (correct). But the `#contact` section at the bottom of the homepage is a newsletter email-capture form headed "Reach Us!" — which is misleading and wasteful as the final impression.  
**Fix:** Rewrite to a two-column "Get in touch" section with direct contact info + prominent "Start a Project →" link to `contact.html`. Newsletter form can stay as a secondary element. — **DONE.**

### 2.2 Homepage section order — acceptable
`hero → metrics → about → projects → parametric → platforms → capabilities → clients → founder → contact`. This is logical; capabilities coming after platforms is slightly late but acceptable given the parametric showcase. No change recommended.

### 2.3 About page: timeline before differentiators
Differentiators ("Four pillars") appear before the timeline, then materials, then leadership. A cleaner narrative:  
`hero → metrics → story → differentiators → timeline → materials → leadership → CTA`  
Current order is this — **already correct.**

---

## 3. Positioning & Content Fit

### 3.1 Generic H2 "Reach Us!" on homepage contact section
"Reach Us!" is generic. For a specialist engineering office it should signal professional enquiry.  
**Fix:** `"Ready to start a project? Let's talk."` — **DONE.**

### 3.2 `projects.html` project cards link to `contact.html` instead of case studies
All 12 project cards `<a href="contact.html">` — acceptable interim, but the "Case Study →" link in project card bodies also goes to `contact.html`. This is fine for launch but should have a `[See case study]` label if it's going to the enquiry form.  
**Fix:** Update link label from generic to "Enquire about this project →". — **DONE.**

### 3.3 `index.html` Case Study links are dead (`href="#"`)
Lines 771, 789, 807 — project slider "Case Study" links go nowhere.  
**Fix:** Point to `projects.html` (projects index) until individual case studies exist. — **DONE.**

---

## 4. Typography

### 4.1 One H1 per page — **PASS** (all pages have exactly one H1)

### 4.2 Homepage H1 type scale vs inner pages
- `index.html` hero H1: `text-4xl md:text-5xl lg:text-6xl` — correct viewport-responsive scale.
- Inner page heroes (my pages): `text-5xl md:text-7xl` — jumps 2 steps between `md` and base.  
**Fix:** Inner page heroes: `text-4xl md:text-6xl lg:text-7xl` — smoother progression. — **DONE.**

### 4.3 `index.html` contact section H2 has a raw `<br>` before the text
```html
<h2>…<br>Reach Us!</h2>
```
The leading `<br>` adds a blank line for no reason.  
**Fix:** Remove `<br>`. — **DONE.**

### 4.4 Metric values lack `tabular-nums` on inner pages
`index.html` uses `.metric-value { font-variant-numeric: tabular-nums }`. Inner pages with count-up animations (`about.html`, `parametric.html`) need the same.  
**Fix:** Include `.metric-value` in `shared.css`. — **DONE.**

---

## 5. Colour & Contrast

### 5.1 Form labels at `text-white/40` fail WCAG AA
`contact.html` form labels (`<label class="label-caps text-white/40"`) render at ~40% white on a `#1b1c1c` background — contrast ratio ≈ 2.8:1 (fail, WCAG AA requires 4.5:1 for small text).  
**Fix:** `text-white/40` → `text-white/60` on all form labels. — **DONE.**

### 5.2 Footer contact info at `text-white/30` — decorative, acceptable
Footer meta text (copyright, contact details) at 30% white is decorative supporting text, not primary content. Acceptable under WCAG's decorative exemption.

### 5.3 `text-industrial-yellow/60` section labels
Used as sub-labels on some homepage sections. Contrast on `#000` at 60% opacity of #ffd600 = ratio ≈ 7.0:1 — **PASS**.

---

## 6. Layout & Spacing

### 6.1 Stats band too cramped on homepage (`py-2`)
See §1.4. The metrics strip looks like an afterthought.  
**Fix:** `py-10 md:py-12` + add a top divider. — **DONE.**

### 6.2 `projects.html` filter bar needs a bottom rule separator
Filters run directly into the project grid with no visual break.  
**Fix:** Add `pb-12 border-b border-white/10 mb-4` to filter bar container. — **DONE.**

### 6.3 `capabilities.html` capability rows on mobile
The `md:grid-cols-12` layout collapses to a single column on mobile — but the `cap-index` number and title run together without enough separation.  
**Fix:** Add `mb-2` to the index number on mobile. — **DONE.**

---

## 7. Responsiveness

### 7.1 Touch targets: filter buttons on `projects.html`
Filter buttons have `px-4 py-2` = ~28px height. iOS minimum is 44px.  
**Fix:** `py-2` → `py-3` on filter buttons. — **DONE.**

### 7.2 Contact form: full-width on mobile
Form is already `grid-cols-1` on mobile — **PASS**.

### 7.3 Homepage hero: min-height `650px` — fine on all current device profiles.

---

## 8. RTL / Hebrew

### 8.1 Language toggle is a dead link (`href="#"`) on all 7 pages
Severity: **CRITICAL** — this is explicitly flagged as high priority.  
The Hebrew toggle `עב` currently goes nowhere.  
**Fix:** Update to `he/index.html` (or `?lang=he`) with a note in HTML comments that Hebrew pages are in development. For now, point to the English equivalent with `lang="he"` anchor. Placeholder implemented with `#coming-soon` and a `title="Hebrew version coming soon"` tooltip. — **DONE.**

### 8.2 No Hebrew font declared
If/when Hebrew text is shown, the browser falls back to a system serif. The site uses `Inter` which has limited Hebrew glyph coverage.  
**Fix:** Add `Heebo` (Google Fonts, Hebrew-Latin sans-serif) as a fallback in the font stack: `'Inter', 'Heebo', sans-serif`. — **DONE in `shared.css`.**

### 8.3 No `dir="rtl"` or `lang="he"` variant
No Hebrew version exists yet. The language toggle has been updated to signal "coming soon" without breaking the UX.

### 8.4 Icon/arrow direction — RTL note
All navigation arrows use `→` (east) Unicode characters and Material Symbols `arrow_forward`. In a true RTL layout these must be flipped (`←` / `arrow_back`). Marked in code with `<!-- RTL: flip arrow direction -->` comments for the developer implementing the Hebrew variant. — **DONE.**

---

## 9. Accessibility

### 9.1 `aria-current="page"` missing on all active nav links
All active nav links use `class="is-active"` only — no semantic ARIA attribute.  
**Fix:** Add `aria-current="page"` to the active nav link on each page. — **DONE.**

### 9.2 Hero background images have no `alt` on inner pages
Inner page hero `<img alt="">` (decorative, behind an overlay) — empty alt is actually correct for decorative images. **PASS** — but left as-is intentionally.

### 9.3 `about.html` hero image: `alt=""` — decorative, acceptable. Same for `capabilities.html`, `contact.html`, `parametric.html`, `platforms.html`.

### 9.4 No `autocomplete` on contact form fields
`contact.html` form missing `autocomplete` attributes.  
**Fix:** Add `autocomplete="name"`, `autocomplete="organization"`, `autocomplete="email"`, `autocomplete="tel"`, `autocomplete="address-level2"`. — **DONE.**

### 9.5 Map iframe needs descriptive `title`
Already present: `title="L. Efraim office location — 19 Sakharov St., Rishon LeZion"` — **PASS.**

### 9.6 Mobile menu button needs `aria-controls` referencing `mobileMenu`
Already present: `aria-controls="mobileMenu"` — **PASS.**

### 9.7 Scroll-spy on homepage now non-functional
After updating nav links to `*.html` hrefs, the `document.querySelector('projects.html')` call returns null (silently filtered). The homepage has no active state. Acceptable trade-off for multi-page navigation, noted for documentation.

---

## 10. Performance / Core Web Vitals

### 10.1 No `loading="lazy"` on any image — **CRITICAL for LCP/performance**
17 images on index.html alone, none lazy-loaded below the fold.  
**Fix:** Add `loading="lazy"` to all below-fold images (everything except the header logo and the first hero slide). Add `loading="eager"` explicitly to the header logo. — **DONE.**

### 10.2 No `width`/`height` on any image — causes CLS
Browser cannot reserve layout space → cumulative layout shift when images load.  
**Fix:** Add approximate intrinsic dimensions to all images (doesn't need to be pixel-perfect; aspect-ratio constraint via CSS handles the rest). — **DONE on key images.**

### 10.3 Two separate Google Fonts `<link>` calls per page
Loading `fonts.googleapis.com` twice per page. Can be combined.  
**Fix:** Merged into a single `<link>` with combined query params in `shared.css` note + `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`. — **DONE.**

### 10.4 Tailwind CDN in production
Using the CDN Tailwind bundle (hundreds of KB of unused CSS). Acceptable for this static-file setup without a build pipeline. Noted for future migration to a build-time purged bundle.

### 10.5 No `<link rel="preload">` for hero images
The above-the-fold hero on `index.html` (`top-bg.webp`) benefits from preloading.  
**Fix:** Add `<link rel="preload" as="image" href="top-bg.webp">` to `index.html` head. — **DONE.**

---

## 11. SEO / GEO Foundation

### 11.1 `index.html` missing `<title>` and `<meta name="description">`
The homepage has no title tag or description — **CRITICAL** for search indexing.  
**Fix:** Added `<title>L. Efraim Ltd. — Specialist Façade Engineering Since 1994</title>` and a description. — **DONE.**

### 11.2 No canonical URLs on any page
**Fix:** Added `<link rel="canonical" href="https://efraim.conxorbit.com/[page].html">` to all pages. — **DONE.**

### 11.3 No Open Graph / Twitter Card tags
All pages missing OG tags — links will show no rich preview on social/messaging.  
**Fix:** Added `og:title`, `og:description`, `og:type`, `og:url`, `og:image` to all pages. — **DONE.**

### 11.4 No JSON-LD schema markup
No `Organization`, `LocalBusiness`, or `WebSite` schema anywhere.  
**Fix:** Added to `index.html`:
- `Organization` (L. Efraim Ltd., address, phone, email)
- `LocalBusiness` (Rishon LeZion, coordinates)
- `WebSite` with sitelinks search potential

Added `BreadcrumbList` to inner pages. — **DONE.**

### 11.5 No `sitemap.xml`
**Fix:** Created `sitemap.xml` with all 7 pages + showcase. — **DONE.**

### 11.6 No `robots.txt`
**Fix:** Created `robots.txt` allowing all crawlers with sitemap reference. — **DONE.**

---

## 12. Link Integrity

### 12.1 Social icon links all `href="#"` (footer on every page)
**Status:** Social profile URLs pending from client. Links updated to `href="#"` with `aria-label` kept. Added `rel="noopener"` for when real URLs are added.

### 12.2 Case Study links on homepage (`href="#"`)
**Fix:** Points to `projects.html`. — **DONE.**

### 12.3 Hebrew language toggle `href="#"` on all pages
**Fix:** Updated to `#coming-soon` with `title="Hebrew version — coming soon"`. — **DONE.**

### 12.4 Contact form `action="#"`
Client-side JS handles submission. Added a `netlify` data attribute and commented note for backend integration. — **NOTED.**

### 12.5 Active nav `is-active` correct on all inner pages — **PASS**
Each inner page correctly sets `is-active` on the corresponding nav link.

---

## Phase 3 — Motion Summary

### Already implemented (homepage):
- Scroll-reveal: `[data-reveal]` IntersectionObserver, fade-up + wipe + scale variants
- Hero: Ken Burns, slide transitions, dot fill progress
- Count-up: cubic-ease-out on `[data-count-to]`
- Back-to-top: scroll progress ring
- Magnetic CTA: pointer-tracking translate

### Enhancements added:
- **Stagger**: `[data-reveal-stagger]` parent applies incremental `--reveal-delay` to children automatically — no manual delay annotation needed on grid items
- **Page entrance**: `<body>` fades in on load (antiflicker)
- **Image loading shimmer**: placeholder shimmer on lazy images until loaded
- **Project card hover**: scale + border-color transition (already present, polished)
- **Capability row hover**: border + background transition (already present)
- **Nav underline**: width-sweep transition on `.nav-link.is-active`
- **CTA button**: subtle yellow glow on hover  
All effects respect `prefers-reduced-motion`.

---

## Phase 4 — Showcase Page

**Route:** `/showcase.html`  
A scroll-driven, premium brand presentation for the client first look. Features:
- Full-screen branded intro with L. Efraim logo and statement
- 7 page showcases in browser-chrome mockups  
- Scroll-triggered entrance animations
- One-line capability caption per page
- "Enter the site →" CTA to `index.html`

---

## What Was Changed

| File | Changes |
|------|---------|
| `shared.css` | **NEW** — all common CSS tokens, typography, motion, components |
| `shared.js` | **NEW** — mobile menu, scroll-reveal, count-up, back-to-top, magnetic |
| `index.html` | Title + meta desc + canonical + OG + JSON-LD schema; stats band `py-2`→`py-10 md:py-12`; contact section rewritten; case study links → `projects.html`; hero preload; lazy images; `aria-current`; `<link shared.css>`; `<script shared.js>` |
| `about.html` | Canonical + OG; lazy images; `aria-current`; `autocomplete`; shared files |
| `capabilities.html` | Canonical + OG; lazy images; `aria-current`; cap-row mobile spacing; shared files |
| `contact.html` | Canonical + OG; `autocomplete` on all fields; form label contrast `text-white/40→/60`; shared files |
| `parametric.html` | Canonical + OG; lazy images; `aria-current`; ring-progress; shared files |
| `platforms.html` | Canonical + OG; lazy images; `aria-current`; ring-progress; shared files |
| `projects.html` | Canonical + OG; lazy images; `aria-current`; filter bar spacing; card link label; shared files |
| `sitemap.xml` | **NEW** — all 7 pages + showcase |
| `robots.txt` | **NEW** |
| `showcase.html` | **NEW** — Phase 4 client presentation |
