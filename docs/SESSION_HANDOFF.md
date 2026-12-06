# Session handoff

## Current phase

The compact header dimensions are implemented and verified, and are awaiting approval. The auto-hide behavior was approved. **Nothing from Phase 3, Phase 4, the content refinement, or the header work is committed.** The last commit is `02eaa05` (Phase 2).

## Compact header (work in the working tree)

Only the header and the scroll offset changed. No other section was modified.

| | Before | After (measured) |
| --- | --- | --- |
| Desktop header height | 113px | 80px |
| Mobile header height (below 1024px) | 81px | 64px |
| Desktop logo width | 135px at `lg`, 157px from `xl` | 144px (51px tall) |
| Mobile logo width | 112px | 112px (40px tall) |
| Header CTA height | 48px | 44px |
| Desktop navigation font size | 16px | 15px |
| `scroll-padding-top` | 81px / 113px | 64px / 80px |

Changes:
- `navigation.blade.php`:
  - The row is `min-h-[calc(4rem-1px)] lg:min-h-[calc(5rem-1px)]`, so with the 1px border the header is exactly 64px and 80px.
  - The logo is width-based: `w-28 lg:w-36`, with `sizes` set to `(min-width: 64rem) 144px, 112px`.
  - The header CTA has `min-h-11`.
  - The mobile menu panel and its CTA are unchanged.
- `app.css`:
  - `.nav-link` is `0.9375rem` and keeps its 44px target height.
  - `scroll-padding-top` is `4rem`, and `5rem` from `lg`.

Visual check, measured at 1920, 1440, 1280, 1024, 768, 390, 360, and 320px:
- The logo, navigation, CTA, and toggle share one vertical center: 39.5px on desktop, 31.5px on mobile.
- There is no horizontal overflow at any of these widths.
- At 1024px, the narrowest desktop width, the logo, four links, and CTA fit with comfortable gaps.
- Keyboard focus rings fit inside the bar: a 44px link plus a 3px offset and a 3px outline is 56px of 80px.
- The mobile menu opens below the 64px row as before.

Scroll behavior is unchanged: hiding, revealing, the 250ms settle reveal, the flicker threshold, and the menu and keyboard pinning.

### Verification (2026-12-06)

| Command | Result |
| --- | --- |
| `php artisan test` | Passed: 7 tests, 40 assertions |
| `npm run build` | Passed: CSS 25.28 kB (5.92 kB gzip), JS 1.33 kB |
| `vendor/bin/pint --test` | Passed |
| `npx playwright test` | Passed: all 58 existing tests, unchanged |

The anchor-offset tests read the header's live height, so they checked the new 64px and 80px offsets without edits. The hero alignment test, keyboard-order test, and logo-request test (one 320w logo file) also passed unchanged.

Screenshots are in `tests/Browser/screenshots/header-compact/`:
- the top of the page at all eight widths: `top-<width>.png`
- the header revealed over scrolled content: `scrolled-1440.png`, `scrolled-390.png`
- the mobile menu open: `menu-open-390.png`
- a navigation link with keyboard focus: `nav-focus-1440.png`

## Auto-hiding sticky header (work in the working tree)

### Implemented

- `resources/views/sections/navigation.blade.php`: the header root gained `sticky top-0 z-40 transition-transform duration-220 ease-out data-hidden:-translate-y-full` and `data-site-header`. Nothing else in the header changed: design, colors, logo, spacing, the solid `page` background, and the border are as before.
- `resources/js/app.js` hides the header when the page scrolls down and reveals it when the page scrolls up or has stopped for 250ms:
  - A scroll must move at least 8px before the header hides or reveals, which prevents flicker.
  - The header always shows within one header height of the page top.
  - It stays visible while the mobile menu is open or a header control has keyboard focus. Focus entering the header reveals it.
  - The scroll listener is passive and batched with `requestAnimationFrame`.
  - It adds about 0.6 kB to the JS bundle (1.33 kB total).
- `resources/css/app.css`: `html` has `scroll-padding-top` set to the header height (64px, or 80px from `lg` after the compact pass below), so in-page anchors and focused elements land just below the visible header.
- **Reduced motion:** the existing rule reduces the 220ms transition to 0.01ms, so the header still hides and shows but does not animate.
- **No JavaScript:** the header is sticky and always visible.
- **Skip link:** unchanged. It sits above the header (`z-50`) and still moves focus to `main`.

### Design decisions

- **Sticky, not fixed:** the header stays in the page flow, so hiding it never shifts content and the page needs no top spacer.
- **Keyboard focus only:** the header stays pinned for keyboard focus (`:focus-visible`), not for any focus. In Chromium a mouse click leaves the link focused, which would otherwise keep the header visible permanently after any header click. This matches the brief, which asks for keyboard focus.
- **Focus after Escape:** pressing Escape in the open mobile menu returns keyboard focus to the toggle, so the header stays visible until focus leaves it. This is intended.

### Verification (2026-12-06)

| Command | Result |
| --- | --- |
| `php artisan test` | Passed: 7 tests, 40 assertions |
| `npm run build` | Passed: CSS 25.18 kB (5.87 kB gzip), JS 1.33 kB (0.59 kB gzip) |
| `vendor/bin/pint --test` | Passed |
| `npx playwright test` | Passed: 58 tests in Chromium (47 existing, 11 new) |

The 11 new tests cover:
- the header visible and sticky at the start, then hiding on a downward scroll (1440 and 390px)
- revealing on an upward scroll and after scrolling stops (1440 and 390px)
- ignoring small movements
- the mobile menu
- keyboard focus
- the transition and reduced motion
- layout stability
- anchor positioning (1440 and 390px)

The header block passed six repeated runs (66 of 66). The first reduced-motion test opened a second browser context, which sometimes hung on `load` against the single-worker PHP server. It now uses `page.emulateMedia` instead.

Screenshots of the header shown over scrolled content: `tests/Browser/screenshots/header/header-1440-scrolled-revealed.png` and `header-390-scrolled-revealed.png`.

## Final content refinement (work in the working tree)

All public Arabic copy was reviewed. The page now speaks about Tabibi as a product, without prototype, demonstration, or development language. Layout, visual identity, and sections are unchanged.

### Removed

- The footer disclaimer «نسخة تعريفية أولية لأغراض العرض… ولا تمثل أطباء أو منشآت حقيقية.». The footer now holds only the logo, the brand line, a one-line description, the six links, and the copyright, which takes the place of the former two-column bottom row.
- The specialties note «قائمة توضيحية للتخصصات المتوقعة، ولا تعني توفرها للحجز حاليًا.», and «المتوقعة» from the list's `aria-label`.
- The how-it-works note «توضح هذه الخطوات التجربة المخطط لها…».
- «نسخة تعريفية» and «هذه النسخة» from four FAQ answers and the FAQ intro.

### Rewritten

| Where | Before | After |
| --- | --- | --- |
| Specialties lead | يشمل تصور طبيبي مجموعة من التخصصات الطبية الشائعة، ليصل كل مريض إلى الرعاية الأقرب لحاجته. | يعرض طبيبي الأطباء والمنشآت حسب التخصص، ليصل كل مريض إلى الرعاية الأقرب لحاجته. |
| Doctors lead | يحصل الأطباء المنتسبون إلى المنشآت المشاركة على حضور مهني واضح… | يظهر الأطباء على طبيبي من خلال منشآتهم الطبية، بحضور مهني واضح ودون أن ينشغلوا بتنظيم المواعيد. |
| Facilities lead | تساعد طبيبي… | يساعد طبيبي… (masculine, matching the approved hero «طبيبي يجمع») |
| FAQ intro | إجابات مختصرة عن المنصة وحدود هذه النسخة التعريفية. | إجابات مختصرة عن طبيبي وطريقة عمله. |
| FAQ: what is Tabibi | …تهدف إلى ربط… هذه الصفحة نسخة تعريفية أولية بالمنصة. | …تربط المرضى بالمنشآت الطبية والأطباء المنتسبين إليها، وتجمع التخصصات والمواعيد في مكان واحد. |
| FAQ: how it works | المخطط أن يبحث المريض… | يبحث المريض عن التخصص الذي يحتاجه، ثم يختار الطبيب والمنشأة، ويحدد الموعد المناسب… |
| FAQ: facilities joining | لم تُحدد آلية انضمام المنشآت بعد، ولا يتوفر التسجيل في هذه النسخة التعريفية. | لم يُفتح باب انضمام المنشآت الطبية بعد، وستُعلن آلية التسجيل عند إتاحتها. |
| FAQ: independent doctors | صُممت المنصة لتعرض الأطباء… في هذه النسخة. | لا، يعرض طبيبي الأطباء من خلال المنشآت الطبية التي ينتسبون إليها، ولا يتوفر تسجيل مستقل للأطباء. |
| FAQ: booking | هل الحجز متاح حالياً؟ / لا. هذه الصفحة نسخة تعريفية، والبحث والحجز والتسجيل غير متاحة حاليًا. | هل الحجز متاح حاليًا؟ / لا، الحجز الإلكتروني عبر طبيبي غير متاح حاليًا. |
| Footer description | منصة عربية تربط المرضى بالمنشآت الطبية والأطباء المنتسبين إليها. | منصة عربية تربط المرضى بالمنشآت الطبية وأطبائها. (no longer repeats the about lead word for word) |

Kept as approved: the hero, all headings, the about copy, the steps, the facility capabilities, the doctor benefits, the CTA, and the navigation. Alt text keeps the «صورة توضيحية» prefix. It is now the only on-page signal that the people shown are not real providers.

### Where provenance and limitations now live

`README.md` has a new "Project status and limitations" section: no booking or registration, AI-generated illustrative photographs, and the specialty list as intended scope. `docs/ARCHITECTURE.md` keeps the image details. `docs/CONTENT.md` records the copy decisions.

### Verification (2026-12-06)

| Command | Result |
| --- | --- |
| `php artisan test` | Passed: 7 tests, 40 assertions |
| `npm run build` | Passed: CSS 23.62 kB (5.62 kB gzip) |
| `vendor/bin/pint --test` | Passed |
| `npx playwright test` | Passed: 47 tests in Chromium |

Test changes:
- The footer test now asserts exactly the logo, brand line, description, six links, and copyright (three paragraphs), instead of the removed disclaimer.
- A new test checks that the public text contains none of the removed prototype phrases, and that the booking answer is shown.
- The FAQ booking assertions use the new question and answer.
- The specialty test drops the removed note and keeps the no-controls check.
- The Feature test asserts the booking answer and the alt-text prefix, and that the prototype and AI phrases are absent.

No horizontal overflow at any of the eight widths. Page heights are 5295px at 1920 and 1440, and 6624px at 390. Screenshots are in `tests/Browser/screenshots/content/after-*.png` (Git-ignored).

## Phase 4: UI/UX refinement (work in the working tree)

The brief was to refine the Phase 3 page, not to redesign it. Brand, photography, typography, and overall composition are unchanged.

### Problems found (reviewed at 1440 and 390px)

1. Section padding of `clamp(4rem, 9vw, 7.5rem)` put about 240px between sections on desktop, so the page felt sparse and sections lost their relationship.
2. The header listed «كيف تعمل؟» before «التخصصات», but the page renders specialties first.
3. The about audience panels were muted boxes with radius, which read as generic cards.
4. The specialties directory was a list of names only, with weak hierarchy and nothing to scan.
5. The how-it-works photograph was cropped to the doctor alone, so it did not show a consultation.
6. The doctors photograph sat below the benefits as a large, disconnected panorama.
7. FAQ rows had a small chevron and tight spacing; open and closed states were hard to tell apart.
8. The closing CTA on `muted` and the footer were quiet, with little brand presence at the end of the page.
9. The skip link appeared beside the FAQ in full-page screenshots.

### Root cause of the skip-link issue

The skip link is `position: fixed` and was hidden with `translate: 0 -200%`, which moves it only above the *current viewport*. A full-page capture taken while the page was scrolled (for example `scrollY` 4333 at the FAQ) rendered the fixed element at that scroll offset, about 87px above the viewport top, which is beside the FAQ in the stitched image. The same exposure could happen in any rendering that paints off-viewport content, so it was a real defect, not a capture-only artifact. The fix replaces the translate with the standard visually-hidden pattern: while unfocused the link is clipped to 1×1px with `clip-path: inset(50%)` and `overflow: hidden`; on `:focus` it renders normally at the top inline-start corner. The feature and its behavior (Enter moves focus to `main`) are unchanged.

### Improvements implemented

- **Rhythm:** `--spacing-section` is now `clamp(3.5rem, 2.5rem + 4vw, 6rem)`, 56px on phones and 96px on wide desktops. The 1440px page went from 5520px to 5362px tall even though sections gained content.
- **Navigation:** desktop and mobile links follow page order: about, specialties, how it works, FAQ. Logo and CTA styling are unchanged.
- **About:** two editorial columns opened by a 2px rule (primary for patients, secondary for facilities), with no fill, radius, or shadow; each ends in a link aligned to the column bottom.
- **Specialties:** a custom set of eight inline SVG line icons (24px grid, 1.5px stroke, primary, `aria-hidden`, no package, no icon boxes), each with the name and a short scope line, for example «الإبصار وصحة العين». A ruled note states the list is illustrative and does not mean the specialties can be booked. Nothing in the section is a link or button.
- **How it works:** the photograph is square from `lg` and set to `object-position: 15% 35%`, so the patient in the foreground and the doctor both stay in frame. The steps, numbering, and note are unchanged.
- **Doctors:** the panorama follows the split header, and the three benefits now sit below it as a caption row with hairline rules. The crop keeps all four faces (`50% 22%`). No profiles or credentials were added.
- **FAQ:** 64px minimum rows, a larger question size, a plus that becomes a minus when open, the open question in primary, and a 42rem answer measure. It still uses native `<details>`/`<summary>`.
- **Closing CTA:** now on primary with `.surface-inverse`. The primary action is a white fill with a primary label; the secondary is a white outline. Both still go to in-page anchors only.
- **Footer:** the hero headline repeats under the logo as the brand line. The top border was removed, because the primary CTA already separates it. Links follow page order. No contacts, social links, or policies were invented.
- **Facilities** and **hero**: unchanged.

### Before and after screenshots

All in `tests/Browser/screenshots/phase4/` (Git-ignored, regenerated locally):

- Before: `before-1440.png`, `before-390.png`.
- After, clean full pages (no focus, no open menu, all images decoded): `after-1920.png`, `after-1440.png`, `after-1280.png`, `after-1024.png`, `after-768.png`, `after-390.png`, `after-360.png`, `after-320.png`.
- Accessibility states: `state-1440-skip-link-focus.png`, `state-1440-nav-link-focus.png`, `state-1440-faq-scrolled-no-skip-link.png`, `state-1440-faq-open-focus.png`, `state-1440-cta-focus.png`, `state-390-menu-open.png`.
- 200% zoom: `zoom200-1440w-full.png`, `zoom200-1440w-menu-open.png`, `zoom200-1280w-full.png`, `zoom200-1280w-menu-open.png`.

### Responsive results

No horizontal overflow at any width. Page heights after refinement:

| Width | 1920 | 1440 | 1280 | 1024 | 768 | 390 | 360 | 320 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Height (px) | 5362 | 5362 | 5301 | 5313 | 6893 | 6833 | 6978 | 7072 |

Mobile is about 280px taller than before (6550px at 390), mainly because the specialties gained icons and scope lines.

200% zoom was tested as a 1440×900 and a 1280×800 window at 200% (720×450 and 640×400 CSS pixels at device scale 2). Both use the mobile layout, show no horizontal overflow, and open the menu with all five links reachable.

### Phase 4 verification (2026-12-06)

| Command | Result |
| --- | --- |
| `php artisan test` | Passed: 7 tests, 38 assertions |
| `npm run build` | Passed: CSS 23.89 kB (5.65 kB gzip), JS 0.74 kB |
| `vendor/bin/pint --test` | Passed |
| `npx playwright test` | Passed: 46 tests in Chromium (43 existing, 3 new) |

Test changes:
- The Feature and browser navigation-order assertions follow the new order.
- The doctors layout assertion now expects the benefits below the photograph.
- Scroll helpers use `behavior: 'instant'`.
- New: the skip link stays clipped while scrolled to the FAQ and shows when focused; 200% zoom has no overflow and a working menu; every specialty has one decorative icon and none is interactive.

## Phase 3: complete landing page (work in the working tree)

### Implemented

The sections appear in this order. The full section map, with each section's background and composition, is in `docs/ARCHITECTURE.md`.

1. About (`#about`)
2. Specialties (`#specialties`)
3. How it works (`#how-it-works`)
4. Facilities (`#facilities`)
5. Doctors (`#doctors`)
6. FAQ (`#faq`)
7. Closing CTA
8. Footer (in the layout)

Supporting work:

- New component `<x-ui.photo>` for lazy-loaded section photographs.
- New CSS components: `.text-link`, `.footer-link`, `.surface-inverse` (white focus outlines on the petrol section), and `.faq-item`.
- Removed the empty, unused `sections/patients.blade.php` and `sections/privacy.blade.php` placeholders.
- `main` no longer has a forced minimum height.
- The navigation, the hero, the design tokens, and the JavaScript are unchanged.

### Copy and honesty

- **Specialties:** the list is marked illustrative, with the note «ولا تعني توفرها للحجز حاليًا».
- **How it works:** the steps carry a note that booking is not available in this prototype.
- **FAQ:** the answers state that search, booking, and registration are unavailable, that the facility onboarding process is not yet defined, and that doctors are listed through their facilities.
- **Footer:** discloses the prototype status and that the images are AI-generated and illustrative.
- **Not invented:** no prices, policies, contact details, social accounts, statistics, or testimonials.
- **Actions:** every action is an in-page link; the page contains no `<form>`.

### Images

The three new sources were supplied in `public/assets/images/`. They were moved to `resources/images/source/` so they are not publicly served, matching the hero. They are AI-generated and illustrative, owner-approved for this assessment, and must not be presented as real providers or facilities. The derivatives are in `public/assets/images/optimized/`. Nothing was upscaled.

| Image | Derivatives (WebP) |
| --- | --- |
| `patient-consultation` (1448×1086) | 480w 14.8 KB · 768w 27.7 KB · 1024w 37.4 KB · 1448w 57.9 KB |
| `clinic-reception` (1672×941) | 480w 13.9 KB · 768w 24.7 KB · 1024w 39.7 KB · 1536w 62.5 KB |
| `medical-team` (1672×941) | 480w 18.1 KB · 768w 30.5 KB · 1024w 45.2 KB · 1536w 68.9 KB |

### Visual review findings, fixed during the review

- **About at 1024–1279px:** the audience panels were squeezed to about 255px wide, with four-line paragraphs. The introduction now sits above the panels until `xl`.
- **Specialties:** column gaps broke the row rules into segments while the top rule stayed continuous. The rules are now continuous, with inline padding instead of gaps.
- **Empty team photo in early screenshots:** with `decoding="async"`, the screenshot was taken before the decoded image was painted. This was a capture timing issue, not a page defect; in the browser the image displays once it is scrolled into view. Screenshots now await `decode()`.
- **Skip link shown mid-hero in full-page captures:** this was an artefact of Chrome's full-page capture. In the browser, the link sits off-screen at y = −87 until it receives focus.

### Phase 3 verification (2026-12-06)

| Command | Result |
| --- | --- |
| `php artisan test` | Passed: 7 tests, 38 assertions |
| `npm run build` | Passed: CSS 22.15 kB (5.41 kB gzipped), JS 0.74 kB |
| `vendor/bin/pint --test` | Passed |
| `npx playwright test` | Passed: 43 of 43 tests (Chromium) |

The coverage table is in `docs/TESTING.md`. The Playwright run writes full-page screenshots to `tests/Browser/screenshots/` at these widths: `desktop-1920`, `desktop-1440`, `desktop-1280`, `laptop-1024`, `tablet-768`, `mobile-390`, `mobile-360`, and `mobile-320`. I reviewed all of them manually as one page, along with per-section captures at 390 and 1024px.

Full page height: 5,520px at 1440px, and about 6,550–6,800px on phones.

## Phase 2: hero (committed in `02eaa05`)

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

- **Images:** all four photographs are AI-generated and illustrative, approved for this assessment only. Replace them before any production use.
- **Specialty icons:** the eight icons are hand-drawn for this project. The bone and dermatology icons are the least literal; review them at real size before approval.
- **High-density displays:** the hero image, and the reception image in its full-height crop, are slightly below ideal sharpness on 2× desktop screens, because the sources are limited to 1448–1672px wide.
- **Browser and assistive-technology coverage:** only Chromium has been tested. 200% zoom is now covered. WebKit, Firefox, a screen-reader pass, and Lighthouse remain open.

## Next step

Approve Phases 3 and 4, the content refinement, and the sticky header, and decide how to commit them. The final delivery phase begins only after approval.
