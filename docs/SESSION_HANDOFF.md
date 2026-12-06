# Session handoff

## Current phase

The Phase 2 hero is approved and closed. It was committed as `feat: implement responsive healthcare hero with optimized photography`. No other Phase 2 sections have been started, and Phase 3 has not started.

## Phase 2: hero (work in the working tree)

### Repository cleanup

- `.mcp.json` is now listed in `.gitignore` and has been removed from the index with `git rm --cached`. The local file is kept. The README explains how to regenerate it: `php artisan boost:install --mcp`. History was not rewritten.

### Implemented

- `resources/views/sections/hero.blade.php`, included from `pages/home.blade.php`, contains:
  - The approved headline as the page's only `h1`.
  - The approved description.
  - The primary action «اكتشف طبيبي», which links to `#about`.
  - The secondary action «انضم كمنشأة طبية», which links to `#facilities`.
  - The CTA anchors point to sections that are not built yet; they are listed in `docs/ARCHITECTURE.md` under "Pending in-page anchors".
- Desktop (`lg` and up):
  - The text occupies the right-hand 6 of the 12 grid columns, inside the header's container, so the headline lines up with the logo.
  - The photograph bleeds to the left viewport edge at 44% of the viewport width and fills the hero's height (about 560–608px). The hero does not fill the viewport.
- Mobile: the text comes first, then the actions, stacked with the primary first. The photograph follows at full width, at 4:3 (3:2 from `sm`).
- The photograph has a single curve, on the edge facing the text (`.hero-media`). There are no overlays, gradients, shadows, cards, or icons.
- New tokens: `--text-display` and `--text-lead`. New components: `.secondary-action` and `.hero-media`. See `docs/DESIGN_SYSTEM.md`.

### Hero photograph

**Origin:** `resources/images/source/hero-doctor.png` is an **AI-generated illustrative image**. The project owner approved it for this assessment. It does not depict a real or registered physician. Its alt text begins «صورة توضيحية». Replace it with licensed photography of real, consenting people before any production use. The full record is in `docs/ARCHITECTURE.md` under "Hero photograph".

The WebP derivatives are in `public/assets/images/optimized/`. Nothing was upscaled.

| File | Dimensions | Size |
| --- | --- | --- |
| `hero-doctor-480w.webp` | 480×320 | 16.2 KB |
| `hero-doctor-768w.webp` | 768×512 | 29.4 KB |
| `hero-doctor-1024w.webp` | 1024×683 | 41.1 KB |
| `hero-doctor-1536w.webp` | 1536×1024 | 69.6 KB |

The source PNG (1.99 MB) was moved out of `public/` to `resources/images/source/` when Phase 2 closed, so it is no longer publicly reachable. The page uses only the four WebP files.

### Visual review findings, fixed during the review

- **Wrong file chosen on desktop.** `sizes="44vw"` underestimated the desktop render width. Because the image is cropped to the hero's height, it renders about 840–912px wide, so at 1024px the browser chose the 480w file and enlarged it about 1.75×. The value is now `57rem`.
- **Single-word last line.** At 1024px the description ended with «سهولة.» alone on its line. `text-wrap: pretty` fixes this.

### Phase 2 verification (2026-12-06)

| Command | Result |
| --- | --- |
| `php artisan test` | Passed: 6 tests, 29 assertions |
| `npm run build` | Passed: CSS 16.13 kB (4.39 kB gzipped), JS 0.74 kB |
| `vendor/bin/pint --test` | Passed |
| `npx playwright test` | Passed: 30 of 30 tests (Chromium) |

The hero tests check:

- **Content:** exactly one `h1`; the hero's content and anchors; the keyboard tab order; AA contrast; alignment with the navigation; actions at least 44px tall.
- **Image loading:** `fetchpriority="high"`, no lazy loading, explicit dimensions, Arabic alt text, all four `srcset` widths present, and the image decoded.
- **Responsive placement and the face, at 1920, 1440, 1024, 768, 390, and 320px:**
  - On desktop, the image is flush with the left edge, sits beside the text, and is as tall as the hero.
  - On stacked layouts, the image is full width and below the actions.
  - The face, computed through the `object-fit` crop, stays inside a safe area.
  - The file the browser selects is at least 90% of the rendered width.
- **Layout stability:** cumulative layout shift is below 0.02 while the image and fonts load.
- **Overflow:** no horizontal overflow at all eight widths.

Screenshots: the Playwright run writes full-page screenshots to `tests/Browser/screenshots/` at these widths: `desktop-1920`, `desktop-1440`, `desktop-1280`, `laptop-1024`, `tablet-768`, `mobile-390`, `mobile-360`, and `mobile-320`. I reviewed all of them manually.

## Phase 1 history

Codex began Phase 1 and ran out of usage partway through. Claude Code then reviewed that work, fixed the defects it found, and verified the result.

### Completed by Codex

- Set the Arabic locale (`ar` and `ar_SA`) in `config/app.php` and `.env.example`, and set `APP_NAME` to Tabibi.
- Built the global layout with `lang="ar"`, `dir="rtl"`, metadata, favicons, and a skip link.
- Built the header: desktop links, the facility action, the menu toggle, and the mobile disclosure panel.
- Self-hosted IBM Plex Sans Arabic (400, 500, 600) and removed the Bunny Instrument Sans integration.
- Added the Tailwind v4 `@theme` tokens, focus styles, and reduced-motion rules.
- Wrote the progressive mobile menu script.
- Trimmed the transparent margin from the logo and made a cropped symbol derivative.
- Added a PHPUnit feature test, the Playwright configuration, and the browser specification.
- Codex's final Playwright run had two failing tests, which are listed under the defects below.

### Defects found and fixed by Claude Code

1. **The container token collided with the spacing scale.** `--spacing-page` made `max-w-page` compile to `max-width: var(--spacing-page)`, which is at most 56px. As a result, the desktop header was squeezed into one side, the link labels wrapped, and the page overflowed horizontally at 1024px. The spacing token is now `--spacing-gutter` (`px-gutter`).
2. **The menu toggle changed its accessible name on every click.** Its state is now carried only by `aria-expanded`, and its label stays `قائمة التنقل`. Codex's menu test had failed because it looked the button up by the old label after it changed.
3. **The header row collapsed when the mobile menu opened.** Because the row's `min-h-20` was shared across wrapped flex lines, the logo and toggle were pushed against the top edge. The header row and the disclosure panel are now separate containers.
4. **The logo payload was too heavy, and mobile used a cropped mark.** Each page load fetched two large images (about 163 KB and 84 KB). The header now uses the full logo at every width, through resized derivatives (`tabibi-logo-320w` and `tabibi-logo-480w`, about 15–25 KB in WebP) with `srcset` and `sizes`. Only one logo request is made.
5. **Labels could wrap.** Desktop links and the primary action now use `white-space: nowrap`, and the mobile primary action is now a flex container, so its label is centered.
6. **The CSS bundle was bloated** (43.6 KB). The default pagination `@source` and stale compiled views had been pulling in unused utilities. The bundle is now 12.9 KB (3.7 KB gzipped).
7. The default `resources/views/welcome.blade.php` was deleted. Nothing referenced it.

### Test coverage added

The browser tests now cover:

- Showing the menu panel, focus moving to the first link when the menu opens, Escape closing the menu and returning focus to the toggle, and choosing a link closing the menu.
- The desktop navigation at 1024px.
- Navigation with JavaScript disabled.
- The skip link.
- Console and page errors.
- A single logo request.
- Horizontal overflow at 320px.

## Verification (2026-12-06)

| Command | Result |
| --- | --- |
| `php artisan test` | Passed: 5 tests, 17 assertions |
| `npm run build` | Passed: CSS 13.47 kB (3.75 kB gzipped), JS 0.74 kB. Vite reports, for information, that the absolute font URLs are resolved at runtime. |
| `vendor/bin/pint --test` | Passed |
| `npx playwright test` | Passed: 13 of 13 tests (Chromium) |

### Screenshots

All screenshots are in `tests/Browser/screenshots/`:

- Viewport screenshots, written by the Playwright run: `desktop-1440.png`, `laptop-1024.png`, `tablet-768.png`, `mobile-390.png`, `mobile-360.png`, `mobile-320.png`.
- Interaction states, captured manually: `state-mobile-390-menu-open.png`, `state-desktop-1440-link-focus.png`, `state-desktop-1440-skip-link.png`.

## Phase 1 closing cleanup

- Removed the unreferenced logo variants: `optimized/tabibi-symbol.{png,webp}` and the full-size `optimized/tabibi-logo.{png,webp}`. Before removing them, I checked the code, tests, and docs for references. The supplied `tabibi-log.png`, `docs/references/homepage-concept.png`, and the `tabibi-logo-{320w,480w}` derivatives used by the header are kept.
- Added `/test-results`, `/playwright-report`, and `/tests/Browser/screenshots` to `.gitignore`. All three are regenerated on every Playwright run.
- Confirmed that `laravel/boost` is in `require-dev` only.
- Stopped tracking the generated Playwright artifacts that `66687a3` had committed: `test-results/.last-run.json` and `tests/Browser/screenshots/*.png`. The files remain on disk for local review.
- `.mcp.json` was committed in `66687a3` and untracked during Phase 2. See the Phase 2 cleanup above.

## Open items

- The hero photograph is AI-generated and illustrative. It is approved for this assessment only. Replace it before any production use.
- CTA destinations are in-page anchors to sections that do not exist yet.
- On high-density desktop screens, the largest file (1536w) is slightly below the roughly 1680–1820 device pixels needed. The source is only 1536px wide, so this cannot be improved without a larger original.
- Only Chromium has been tested. WebKit is installed locally but is not yet configured; cross-browser coverage is planned for Phase 3.
- Screen-reader and 200% zoom reviews are still manual items for Phase 3.

## Next step

The remaining Phase 2 sections, starting with the sections the CTA anchors point to, begin only after approval. Phase 3 has not started.
