# Session handoff

## Current phase

Phase 1 (content and page shell) is implemented and verified and is awaiting approval. Phase 2 has not started. The hero and landing-page sections are not implemented.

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
| `npm run build` | Passed: CSS 12.92 kB (3.66 kB gzipped), JS 0.74 kB. Vite reports, for information, that the absolute font URLs are resolved at runtime. |
| `vendor/bin/pint --test` | Passed |
| `npx playwright test` | Passed: 13 of 13 tests (Chromium) |

### Screenshots

All screenshots are in `tests/Browser/screenshots/`:

- Viewport screenshots, written by the Playwright run: `desktop-1440.png`, `laptop-1024.png`, `tablet-768.png`, `mobile-390.png`, `mobile-360.png`, `mobile-320.png`.
- Interaction states, captured manually: `state-mobile-390-menu-open.png`, `state-desktop-1440-link-focus.png`, `state-desktop-1440-skip-link.png`.

## Open items

- CTA destinations are unconfirmed. The links point to in-page anchors (`#about`, `#how-it-works`, `#specialties`, `#faq`, `#facilities`) whose sections do not exist until Phase 2.
- There is no licensed production healthcare photography yet. The hero cannot be built faithfully without it.
- `public/assets/logos/optimized/tabibi-symbol.{png,webp}` and the full-size `tabibi-logo.webp` are no longer referenced. Delete them, or keep them for future use, as you decide.
- Only Chromium has been tested. WebKit is installed locally but is not yet configured; cross-browser coverage is planned for Phase 3.
- Screen-reader and 200% zoom reviews are still manual items for Phase 3.
- Nothing has been committed. All work is in the working tree.

## Next step

Wait for Phase 1 approval. Phase 2 (marketing composition, starting with the hero) needs the confirmed CTA destinations and the licensed photography listed above.
