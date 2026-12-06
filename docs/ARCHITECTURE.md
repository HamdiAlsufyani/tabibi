# Frontend architecture

## Current structure

- `routes/web.php` exposes the named `home` route at `/`, returning `pages.home` with no controller or data.
- `resources/views/layouts/app.blade.php` is the global document: `lang="ar"`, `dir="rtl"`, metadata, favicons, the skip link, the shared navigation, and the footer.
- `resources/views/pages/home.blade.php` provides the `main` landmark and includes the sections in this order: hero, about, specialties, how it works, facilities, doctors, FAQ, and the closing CTA.
- `resources/views/sections/` holds one Blade file per section. Short repeated items, such as specialties, steps, capabilities, benefits, and questions, are defined in a `@php` array at the top of their section and rendered with `@foreach`. That keeps the copy in Blade and out of JavaScript.
- `resources/views/components/ui/photo.blade.php` (`<x-ui.photo>`) is the only Blade component. It renders a lazy-loaded section photograph from a name and a list of widths: it builds the `srcset` from `public/assets/images/optimized/{name}-{width}w.webp` and sets `loading="lazy"`, `decoding="async"`, explicit dimensions, and `object-fit: cover`. The hero image is not rendered through it, because the hero image must load eagerly with high priority.
- `resources/css/app.css` is the Tailwind v4 entry point: local `@font-face` rules, `@theme` tokens, base focus and reduced-motion rules, and a small set of component classes (`.primary-action`, `.secondary-action`, `.text-link`, `.footer-link`, `.hero-media`, `.surface-inverse`, `.faq-item`, and the navigation classes).
- `resources/js/app.js` adds the `js` class to `<html>` and drives the mobile menu disclosure. The FAQ uses native `<details>`/`<summary>` and needs no JavaScript.
- `vite.config.js` compiles both entries without any remote font integration.
- `public/assets/` contains public brand media, the optimized photographs, and the self-hosted font files. Source images live outside `public/`, in `resources/images/source/`.
- `docs/references/` contains non-production visual references.

## Section map and in-page anchors

| Section | Anchor | Background | Composition |
| --- | --- | --- | --- |
| Hero | none | page | Text on the right; photograph bleeds to the left edge with a single curve |
| About | `#about` | surface | Introduction, then two ruled editorial columns for patients and facilities (side by side with the introduction from `xl`) |
| Specialties | `#specialties` | page | Heading, lead, and availability note; then a ruled directory (2 columns, 4 from `sm`) of icon, name, and scope |
| How it works | `#how-it-works` | surface | Contained photograph on the right (4:3, square from `lg`); heading and numbered steps on the left |
| Facilities | `#facilities` | primary | Text and capability list on the right; architectural photograph bleeds to the left edge |
| Doctors | `#doctors` | page | Split header, then a panorama photograph with three benefits below it as a caption row |
| FAQ | `#faq` | surface | Heading block, then a native `<details>` list |
| Closing CTA | none | primary | Heading on the right; inverse actions on the left |
| Footer | none | page | Logo, brand line, description, six internal links in page order, and copyright |

Every in-page link resolves to one of these anchors, which the browser tests check. None of the links starts a booking or a registration flow, and the page contains no `<form>`. The header navigation lists `#about`, `#specialties`, `#how-it-works`, and `#faq`, in the order the page renders them.

## Header scroll behavior

- The header is `position: sticky` at the top, so it stays in the document flow: showing or hiding it never moves content. It keeps its solid `page` background and bottom border. There is no blur, transparency, or shadow.
- `resources/js/app.js` hides it, with `data-hidden` → `translate: 0 -100%` over 220ms, when the page scrolls down by at least 8px. It reveals it on any upward scroll of 8px or more, and 250ms after scrolling stops. Movements under 8px are ignored to prevent flicker. It is always shown within one header height of the top of the page.
- It stays visible while the mobile menu is open or while a header control has keyboard focus (`:focus-visible`). Any focus moving into the header reveals it. Mouse focus left on a clicked link does not pin it.
- The scroll listener is passive and batched with `requestAnimationFrame`. With reduced motion, the base rule cuts the transition to 0.01ms, so the header moves without animating.
- `html` has `scroll-padding-top` equal to the header height (64px, 80px from `lg`), so anchor targets and focused elements land below the header. Change both values together if the header height changes.
- Without JavaScript the header is sticky and never hides.

## Mobile navigation behavior

- Without JavaScript the toggle stays hidden and the mobile links render as a visible list below the header row, so navigation always works.
- With JavaScript the panel starts hidden. The toggle keeps the stable label `قائمة التنقل` and reports state through `aria-expanded`. Opening moves focus to the first link; Escape closes the panel and returns focus to the toggle; choosing a link closes it.
- The header row and the panel are separate containers so the row keeps its height when the panel opens.

## Architecture principles

Keep the architecture deliberately small:

- A single semantic Blade page for the home route.
- Page landmarks in source order: header, main content, and footer.
- Individual semantic sections within `main`, composed directly in the page unless a pattern is repeated.
- Blade components only for proven reuse such as a shared button treatment or repeated accessible icon wrapper. Do not create a component for every section.
- A single Tailwind CSS entry containing `@theme` tokens, base document rules, and any small bespoke component styles that utilities cannot express clearly.
- A single vanilla JavaScript entry for progressive behavior such as mobile navigation disclosure. No framework or global state layer.

## Responsibilities

| Area | Responsibility |
| --- | --- |
| Route | Return the public page only; no data or business logic |
| Blade page | Semantic content, landmarks, accessible labels, and server-rendered baseline |
| Blade components | Reusable presentational contracts only |
| CSS entry | Tokens, typography, responsive layout, focus, and reduced-motion behavior |
| JavaScript entry | Minimal enhancement with safe behavior when JavaScript is absent |
| Public assets | Optimized production logo and photography |
| Browser tests | Navigation behavior, page semantics, responsive states, and regressions |

## Boundaries

- Do not introduce controllers, services, models, migrations, API routes, or database reads for this phase.
- Do not add a frontend framework, component library, icon package, animation library, or runtime font package.
- Do not place production copy in JavaScript.
- Do not duplicate design tokens in Blade or JavaScript.
- Keep reference images outside the public production asset path.

## Asset strategy

The supplied `public/assets/logos/tabibi-log.png` (2172×724) stays untouched as the source. The header uses two derivatives in `public/assets/logos/optimized/`: `tabibi-logo-320w` and `tabibi-logo-480w`, each in WebP with a PNG fallback, about 15–25 KB. Each one is the source artwork with its transparent margin trimmed, then resized proportionally; nothing else is changed. They are served through `srcset` and `sizes` with explicit intrinsic dimensions. The full logo is used at every width. The design rules forbid cropping the logo, so there is no symbol-only variant. The homepage concept is reference-only.

### Hero photograph

- **Origin:** `resources/images/source/hero-doctor.png` (1536×1024 PNG, 1.99 MB) is an **AI-generated illustrative image**. The project owner supplied it and approved its use for this recruitment assessment. It does not depict a real or registered physician and must not be presented as one. Its alt text begins «صورة توضيحية», which identifies it as illustrative. Before any production use, replace it with licensed photography of real, consenting people.
- **Derivatives:** these are in `public/assets/images/optimized/`. Each was resized proportionally from the source and encoded as WebP (quality 0.82) with headless Chromium. Nothing was upscaled; the 1536 file is a re-encode at the source's native width. There is no colour or retouching change.

  | File | Dimensions | Size |
  | --- | --- | --- |
  | `hero-doctor-480w.webp` | 480×320 | 16.2 KB |
  | `hero-doctor-768w.webp` | 768×512 | 29.4 KB |
  | `hero-doctor-1024w.webp` | 1024×683 | 41.1 KB |
  | `hero-doctor-1536w.webp` | 1536×1024 | 69.6 KB |

- **Delivery:**
  - The image uses `srcset` with `sizes="(min-width: 64rem) 57rem, 100vw"`. On desktop it is cropped to the hero's height with `object-fit: cover`, so it renders about 840–912px wide, not 44vw; the `57rem` value reflects that.
  - It has explicit `width`/`height` (1536×1024) and `fetchpriority="high"`, and no lazy loading.
  - `object-position: 45% 25%` keeps the face, which sits at about 43% across and 23% down the source, inside every crop.
- The source PNG is kept outside `public/`, in `resources/images/source/`, so it is not publicly served. Nothing references it at runtime; it is only the master for regenerating the derivatives. Only the four WebP files in `public/assets/images/optimized/` are delivered.

### Section photographs

These three images are **AI-generated illustrative images**. The project owner supplied them and approved them for this assessment. They do not depict real or registered healthcare providers, patients, or facilities, and must not be presented as such. Every alt text begins «صورة توضيحية». The page carries no other on-page disclosure since the content refinement removed the footer disclaimer, so the provenance is recorded in `README.md` and here. Replace them with licensed photography of real, consenting people and places before any production use.

The sources are in `resources/images/source/` and are not publicly served. The derivatives are in `public/assets/images/optimized/`. They were made with the same headless-Chromium WebP process as the hero image (quality 0.82). Nothing was upscaled; each set's largest file is the source's native width or 1536px, whichever is smaller.

| Source | Source size | Derivatives (WebP) |
| --- | --- | --- |
| `patient-consultation.png` | 1448×1086, 1.81 MB | 480w 14.8 KB · 768w 27.7 KB · 1024w 37.4 KB · 1448w 57.9 KB |
| `clinic-reception.png` | 1672×941, 1.81 MB | 480w 13.9 KB · 768w 24.7 KB · 1024w 39.7 KB · 1536w 62.5 KB |
| `medical-team.png` | 1672×941, 1.94 MB | 480w 18.1 KB · 768w 30.5 KB · 1024w 45.2 KB · 1536w 68.9 KB |

Delivery: each image is rendered with `<x-ui.photo>`, which sets `loading="lazy"` and explicit dimensions, and sits inside a figure with a fixed aspect ratio, so nothing shifts as the images load. The `sizes` values are set for the actual cover-cropped render width:

- **Consultation:** about 640–770px at its square desktop crop, so `sizes` is `48rem` from `lg`.
- **Reception:** about 1330–1460px, because the image fills the full height of the facilities section, so `sizes` is `82rem` from `lg`.
- **Team:** the container width, so `sizes` is `73rem` from `xl` and `92vw` below that.

`object-position` keeps the subjects in frame: the consultation photo is set to 15%/35% so the patient in the foreground and the doctor both stay in frame, the reception photo to 62%/50% to hold the desk, and the team photo to 50%/22% to hold all four faces.
