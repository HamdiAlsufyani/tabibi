# Testing strategy

## Test layers

### Framework and route

- Use PHPUnit feature coverage to confirm `/` returns HTTP 200 and renders expected stable page markers.
- Keep assertions focused on public behavior rather than generated Tailwind classes or fragile full-page snapshots.
- Run focused tests during development, then the complete `php artisan test` suite before handoff.

### Browser behavior

Use Playwright for behavior that requires a browser:

- Page title, Arabic `lang`, and RTL `dir`.
- Landmark and heading structure.
- Mobile navigation disclosure, keyboard operation, focus return, and escape behavior if implemented.
- Calls to action and anchor destinations.
- No uncaught page errors or unexpected console errors.
- Baseline behavior with JavaScript disabled.

Browser test configuration and specifications should be added in Phase 1 with no extra packages.

### Responsive and visual review

Verify representative widths at 320, 375, 768, 1024, 1280, and 1536 CSS pixels, plus at least one intermediate width where content pressure appears. Review:

- No horizontal overflow.
- Natural Arabic line wrapping and readable measure.
- Correct RTL ordering and mirrored directional cues.
- Image crop and focal point.
- Navigation transitions and touch-target spacing.
- 200% browser zoom and text-only zoom where supported.

Use stable Playwright screenshots for a small number of high-value viewport states after the visual implementation settles. Review diffs rather than updating baselines automatically.

### Accessibility

- Perform keyboard-only navigation and visible-focus review.
- Inspect the accessibility tree and labels with Playwright.
- Check text, UI component, and focus-indicator contrast against WCAG 2.2 AA.
- Verify meaningful alternatives and decorative empty alternatives for images.
- Verify reduced-motion behavior.
- Test with at least one desktop screen reader and one mobile screen reader when available.
- Automated checks supplement but do not replace manual reading-order, language, and Arabic usability review.

### Performance

- Run a production Vite build and inspect emitted asset sizes.
- Optimize and responsively serve photography; avoid loading the full-resolution logo when a visually equivalent approved derivative exists.
- Prevent layout shift with intrinsic image dimensions.
- Minimize JavaScript and avoid render-blocking third-party resources.
- Use Lighthouse as a diagnostic pass for performance, accessibility, best practices, and SEO; record the environment and do not treat scores alone as acceptance.

## Current browser coverage

`tests/Browser/home.spec.js` has 58 tests (Chromium). They cover:

| Area | What is asserted |
| --- | --- |
| Document | `lang="ar"`, `dir="rtl"`, landmarks, skip link moving focus to `main`, skip link clipped to 1px while unfocused even when scrolled to the FAQ, behavior with JavaScript disabled |
| Sticky header | Visible and sticky at the top; hides during a downward scroll and reveals during an upward one; stays hidden about 100ms after scrolling stops and reappears by the 250ms settle; ignores 4–5px nudges; stays visible with the mobile menu open or a header control keyboard-focused; reveals when focus moves into it; 0.22s transition, and no animation under reduced motion; no change to page height or `main` position; anchor targets land just below the header at 1440 and 390px. The header tests scroll in instant steps inside the page and read the state before the settle timer can fire; they passed six repeated runs. |
| Zoom | At 200% zoom (720×450 CSS viewport at device scale 2): no horizontal overflow, and the mobile menu opens with all links reachable |
| Specialties | Eight items, each with one `aria-hidden` icon; the availability note; no links or buttons |
| Navigation | Mobile menu open, close, and Escape with focus return; desktop links at 1024px; header links scrolling to their sections at 1440 and 390px |
| Headings | Exactly one `h1`; no skipped levels; the approved `h2` order |
| Anchors | Every `href="#…"` resolves to exactly one element; the page contains no `<form>` |
| FAQ | Five closed `<details>`; opened and closed by pointer, Enter, and Space; summaries at least 44px tall |
| Keyboard | The tab order through the navigation to the hero actions; FAQ, CTA, and footer controls reachable, each with a visible focus outline of at least 2px |
| Contrast | Computed WCAG AA ratios for the hero heading, description, and actions |
| Images | Hero: eager loading, `fetchpriority="high"`, dimensions, all four widths, and the face inside the crop. Sections: `loading="lazy"`, dimensions, `srcset`, alt text beginning «صورة توضيحية», and the loaded file at least 90% of the rendered width (1440 and 390px) |
| Responsive layout | Hero and section placement at 1920–320px, including the doctors benefits sitting below the team photograph; section headings aligned with the logo edge |
| Stability | Cumulative layout shift below 0.02 across a full scroll |
| Errors | No console or page errors across a full scroll |
| Overflow and screenshots | No horizontal overflow at 1920, 1440, 1280, 1024, 768, 390, 360, and 320px; full-page screenshots written after all images are decoded |

Full-page screenshots switch images to eager loading and await `decode()` before capture; otherwise lazy images can appear as empty frames. Page scrolling in tests uses `behavior: 'instant'`, because the page sets `scroll-behavior: smooth` and a smooth scroll can still be moving at capture time.

The skip link once appeared beside the FAQ in full-page captures. That was a real defect, not a capture artifact: the link was hidden by translating it above the viewport, so it was only hidden relative to the current scroll position, and a capture taken while scrolled rendered it in the page. It is now clipped to 1×1px until focused, and a test covers the scrolled case.

## Required commands

```bash
php artisan test
npm run build
vendor/bin/pint --test
npx playwright test
```

Playwright starts its own server on `127.0.0.1:8011` and requires a current `npm run build`. Its viewport cases write full-page screenshots to `tests/Browser/screenshots/` for manual review. These are not compared baselines. That folder, `test-results/`, and `playwright-report/` are generated and ignored by Git.

Report actual command output and failures. Never describe a skipped or failing check as successful.
