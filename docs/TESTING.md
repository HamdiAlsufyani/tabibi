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

## Required commands

```bash
php artisan test
npm run build
vendor/bin/pint --test
npx playwright test
```

Playwright starts its own server on `127.0.0.1:8011` and requires a current `npm run build`. Its viewport cases write full-page screenshots to `tests/Browser/screenshots/` for manual review. These are not compared baselines. That folder, `test-results/`, and `playwright-report/` are generated and ignored by Git.

Report actual command output and failures. Never describe a skipped or failing check as successful.
