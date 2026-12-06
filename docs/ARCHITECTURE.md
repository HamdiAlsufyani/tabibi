# Frontend architecture

## Current foundation

- `routes/web.php` exposes the named `home` route at `/`, returning `pages.home` with no controller or data.
- `resources/views/layouts/app.blade.php` is the global document: `lang="ar"`, `dir="rtl"`, metadata, favicons, the skip link, and the shared navigation.
- `resources/views/sections/navigation.blade.php` holds the header: logo, desktop links, the facility action, the menu toggle, and the mobile disclosure panel.
- `resources/views/pages/home.blade.php` provides the `main` landmark and includes the page sections.
- `resources/views/sections/hero.blade.php` is the hero. It contains the page's only `h1` and the two hero actions, and it shares the header's `max-w-page px-gutter` container so the edges of the text and the logo line up. The other files in `resources/views/sections/` are empty placeholders for later Phase 2 sections.

## Pending in-page anchors

Each anchor below points to a section that does not exist yet. Until that section is built, the link does not move the page.

| Anchor | Used by | Target section |
| --- | --- | --- |
| `#about` | Navigation, hero «اكتشف طبيبي» | About the platform (not built) |
| `#how-it-works` | Navigation | How it works (not built) |
| `#specialties` | Navigation | Specialties (not built) |
| `#faq` | Navigation | FAQ (not built) |
| `#facilities` | Navigation, hero «انضم كمنشأة طبية» | Facilities (not built) |

Neither action starts a booking or a registration flow. If a real destination is confirmed later, the anchor should be replaced with it.
- `resources/css/app.css` is the Tailwind v4 entry point: local `@font-face` rules, `@theme` tokens, base focus and reduced-motion rules, and the small set of navigation component classes.
- `resources/js/app.js` adds the `js` class to `<html>` and drives the mobile menu disclosure.
- `vite.config.js` compiles both entries without any remote font integration.
- `public/assets/` contains public brand media and the self-hosted font files.
- `docs/references/` contains non-production visual references.

## Mobile navigation behavior

- Without JavaScript the toggle stays hidden and the mobile links render as a visible list below the header row, so navigation always works.
- With JavaScript the panel starts hidden. The toggle keeps the stable label `قائمة التنقل` and reports state through `aria-expanded`. Opening moves focus to the first link; Escape closes the panel and returns focus to the toggle; choosing a link closes it.
- The header row and the panel are separate containers so the row keeps its height when the panel opens.

## Intended landing-page structure

Phase 1 should keep the architecture deliberately small:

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
