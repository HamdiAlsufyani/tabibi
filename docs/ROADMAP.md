# Roadmap

## Phase 0 — Foundation

- Audit the repository, toolchain, locale, configuration, and supplied assets.
- Establish project instructions, scope, design system, content rules, architecture, and testing strategy.
- Run baseline framework, build, and formatting checks.
- Do not implement landing-page UI.

Status: approved.

## Phase 1 — Content and page shell

- Confirm CTA destinations, production photography, and font delivery strategy.
- Replace the default welcome page with semantic Arabic RTL document structure.
- Configure approved Tailwind `@theme` tokens and IBM Plex Sans Arabic.
- Implement the page shell and responsive navigation without unrelated functionality.
- Add focused route and Playwright coverage.

Status: approved and complete. CTA destinations and production photography are still unconfirmed and carry into Phase 2.

## Phase 2 — Hero

- Implement the hero with the approved headline, description, and actions.
- Integrate the optimized hero photograph with responsive delivery and LCP priority.

Status: approved and complete (`02eaa05`).

## Phase 3 — Complete landing page

- Implement the about, specialties, how it works, facilities, doctors, FAQ, closing CTA, and footer sections.
- Integrate the three owner-approved, AI-generated illustrative section photographs as lazy-loaded responsive WebP.
- Resolve every in-page anchor, keep the copy honest about the prototype's scope, and extend browser coverage.

Status: implemented and verified, awaiting approval. Not committed.

## Phase 4 — Quality and polish

- UI/UX refinement: tighter section rhythm, navigation in page order, editorial about columns, a custom specialty icon set, recomposed consultation and team photographs, a clearer FAQ, a primary closing CTA, a footer brand line, and the skip-link fix. Implemented and verified, awaiting approval. Not committed.

- Complete cross-browser (WebKit, Firefox), screen-reader, 200% zoom, and reduced-motion review.
- Add stable visual regression coverage for high-value viewports.
- Run a Lighthouse diagnostic pass and address meaningful performance issues.
- Run the complete test, build, and formatter gates and update the session handoff.

## Phase 5 — Review handoff

- Conduct a final requirements and design-rules audit.
- Document known limitations and exact verification results.
- Prepare the assessment for reviewer use without committing, pushing, or deploying unless explicitly approved.
