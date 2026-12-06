# Frontend architecture

## Current foundation

- `routes/web.php` exposes the named `home` route at `/`, returning `pages.home` with no controller or data.
- `resources/views/layouts/app.blade.php` is the global document: `lang="ar"`, `dir="rtl"`, metadata, favicons, the skip link, and the shared navigation.
- `resources/views/sections/navigation.blade.php` holds the header: logo, desktop links, the facility action, the menu toggle, and the mobile disclosure panel.
- `resources/views/pages/home.blade.php` provides the `main` landmark and the page `h1`. Landing-page sections start in Phase 2; the other files in `resources/views/sections/` are empty placeholders.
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

The supplied `public/assets/logos/tabibi-log.png` (2172×724) stays untouched as the source. The header uses two derivatives in `public/assets/logos/optimized/`: `tabibi-logo-320w` and `tabibi-logo-480w`, each in WebP with a PNG fallback, about 15–25 KB. Each one is the source artwork with its transparent margin trimmed, then resized proportionally; nothing else is changed. They are served through `srcset` and `sizes` with explicit intrinsic dimensions. The full logo is used at every width. The design rules forbid cropping the logo, so there is no symbol-only variant. The homepage concept is reference-only. Authentic production photography is still required before final visual implementation.
