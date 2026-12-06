# Product requirements

## Objective

Deliver a premium, Arabic-first public landing page for Tabibi (طبيبي) that demonstrates strong design judgment, frontend quality, accessibility, responsiveness, and attention to detail.

The page communicates a future platform connecting patients with healthcare facilities and affiliated doctors. It is a recruitment assessment, not a production appointment service.

## In scope

- One public marketing route at `/`.
- Arabic RTL interface and natural Arabic copy.
- Responsive layouts from small mobile screens through large desktop screens.
- Brand-led page composition informed by the supplied concept and logo.
- Informational calls to action that do not claim to complete a booking or registration flow.
- Semantic, accessible, progressively enhanced frontend behavior.
- Browser, responsive, accessibility, build, and formatting verification.

## Out of scope

- Authentication or user accounts.
- Databases, models, migrations, seeders, or dynamic content management.
- Patient, facility, doctor, or administrator dashboards.
- Appointment search, booking, scheduling, availability, or cancellation engines.
- APIs, payments, notifications, maps, live chat, or third-party integrations.
- Fabricated statistics, reviews, testimonials, accreditations, partnerships, facilities, or clinicians.

## Functional acceptance criteria

- `/` returns the landing page without an application error.
- The page declares Arabic language and RTL direction at document level.
- Navigation and any disclosure controls work with pointer, keyboard, and touch input.
- Links and calls to action have honest destinations or are presented as non-transactional controls; no dead or misleading booking flow is implied.
- The page remains understandable when JavaScript is unavailable.
- No console errors are produced during normal use.

## Design acceptance criteria

- Uses the supplied logo without redesigning it.
- Follows the approved color palette and IBM Plex Sans Arabic typography direction.
- Reflects Clinical Elegance through whitespace, editorial hierarchy, restrained surfaces, and authentic healthcare imagery.
- Contains no gradients, glassmorphism, glow, decorative blobs, floating decorative cards, generic AI illustration, repetitive card grids, or needless visual effects.
- Uses responsive composition rather than shrinking a desktop canvas.

## Accessibility acceptance criteria

- Targets WCAG 2.2 AA.
- Uses landmarks and a logical heading hierarchy.
- All interactive elements are keyboard operable with a visible focus state.
- Text and meaningful non-text elements meet applicable contrast requirements.
- Images have purposeful alternative text or empty alternatives when decorative.
- Touch targets are at least 24×24 CSS pixels and preferably 44×44.
- Motion is restrained and reduced or removed when `prefers-reduced-motion: reduce` is active.
- Content remains usable at 200% zoom and at 320 CSS pixels wide without two-dimensional scrolling.

## Engineering acceptance criteria

- Uses Laravel 13, Blade, Tailwind CSS v4, Vite, and vanilla JavaScript only.
- Defines project design tokens through Tailwind v4 `@theme`.
- Uses semantic HTML5, logical CSS properties where relevant, and mobile-first utilities.
- Introduces Blade components only where reuse justifies them.
- Avoids inline JavaScript, unnecessary inline styles, secrets, and unrelated application changes.
- `php artisan test`, `npm run build`, and `vendor/bin/pint --test` complete successfully before final implementation handoff.
