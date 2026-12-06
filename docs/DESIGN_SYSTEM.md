# Design system

## Principles

Tabibi uses a Clinical Elegance direction: calm, credible, human, and precise. The system favors editorial composition, generous whitespace, authentic photography, and a small set of reusable decisions over ornamental UI.

## Color tokens

These values are canonical and should be registered in Tailwind CSS v4 `@theme` with semantic names.

| Token | Value | Intended use |
| --- | --- | --- |
| `primary` | `#244B58` | Primary actions, headings, strong brand moments |
| `secondary` | `#62848B` | Supporting text and secondary accents |
| `background` | `#F7F6F2` | Main page background |
| `muted` | `#E4E9E5` | Quiet section surfaces and dividers |
| `text` | `#253337` | Default body text |
| `surface` | `#FFFFFF` | Content surfaces and high-contrast fields |

Do not introduce gradients or arbitrary near-duplicate brand colors. Opacity variants must retain accessible contrast.

### Implemented Tailwind names

The tokens live in the `@theme` block of `resources/css/app.css`:

| Design token | Theme variable | Example utility |
| --- | --- | --- |
| `primary` | `--color-brand-primary` | `bg-brand-primary` |
| `secondary` | `--color-brand-secondary` | `text-brand-secondary` |
| `background` | `--color-page` | `bg-page` |
| `muted` | `--color-surface-muted` | `bg-surface-muted` |
| `text` | `--color-ink` | `text-ink` |
| `surface` | `--color-surface` | `bg-surface` |

Supporting tokens, used only where the palette cannot meet a contrast or structure need:

- `--color-ink-muted` (`#52666B`): supporting text. `secondary` measures about 3.7:1 on `background`, which is below the 4.5:1 needed for body-size text.
- `--color-line` (`#CCD5D2`): hairline dividers such as the header border.
- `--color-focus`: aliases `primary` for focus outlines.

Type tokens: `--text-display` (`text-display`, 36–72px, line height 1.35 to leave room for Arabic diacritics) for the single hero heading, and `--text-lead` (`text-lead`, 17–20px, line height 1.9) for its introductory paragraph. The hero heading uses `text-balance`, which keeps the break after «الصحية،» without forcing it.

Actions: `.primary-action` (filled primary) and `.secondary-action` (primary border and label on a transparent fill, with a `muted` fill on hover). The hero enlarges both to a 56px height. Below `sm` they stack full-width, with the primary action first.

Hero media (`.hero-media`): this is the single permitted asymmetric curve.
- On desktop, the photograph bleeds to the left viewport edge, takes 44% of the viewport width, and fills the hero's height. Only the edge facing the text is curved: a large elliptical top corner and a small bottom corner, both drawn with logical properties.
- Below `lg`, the photograph sits full-width after the text, at 4:3 (3:2 from `sm`), with a smaller version of the same top curve.
- There are no overlays, shadows, or borders.

Section components:
- `.text-link`: a primary-colored label with a permanent underline, which thickens on hover, so the affordance does not rely on color alone. It is at least 44px tall.
- `.footer-link`: an `ink`-colored label, underlined on hover. It is at least 44px tall.
- `.surface-inverse`: applied to the `primary` facilities and closing CTA sections. It switches focus outlines and text links to `surface` (white), so both stay visible on the dark background. Inside it, `.primary-action` becomes a white fill with a primary label (muted fill on hover), and `.secondary-action` becomes a white outline and label (white fill on hover).
- Skip link (`.skip-link`): fixed to the top inline-start corner. While unfocused it is clipped to 1×1px with `clip-path: inset(50%)`, so it never appears anywhere on the page, whatever the scroll position. It shows only on `:focus`.
- Photographs outside the hero use `rounded-surface` (12px) or bleed to the viewport edge with straight corners. The hero curve is the page's only asymmetric curve.
- About panels: two editorial columns, each opened by a 2px rule (`primary` for patients, `secondary` for facilities), with no fill, radius, or shadow. Each ends in a `.text-link` aligned to the bottom of the column.
- FAQ indicator: a 24px plus that becomes a minus when the item is open (the vertical stroke hides with `group-open:hidden`). The open question turns `primary`; answers keep a 42rem measure.
- Footer brand line: the hero headline «رعايتك الصحية، على بُعد موعد.» in `primary` under the logo, as the only repeated brand statement.

### Specialty icons

The eight specialties use a custom inline SVG line-icon set, defined with the specialty data in `resources/views/sections/specialties.blade.php`. There is no icon package. Rules for any icon added to the set:

- 24×24 grid, 1.5px stroke, round caps and joins, no fill, `currentColor` in `primary`.
- Rendered at 32px (`size-8`), with `aria-hidden="true"`, because the specialty name beside it carries the meaning.
- No boxes, circles, or tinted backgrounds behind icons, and no color per specialty.
- Draw a recognizable, literal subject (stethoscope, tooth, eye); avoid abstract or decorative marks.
- Check legibility at 28px and at 120px before adding an icon.
- Section rhythm: backgrounds alternate between page, surface, and primary, with the closing CTA in primary and the footer in page. Lists and the FAQ use 1px `line` rules instead of cards; the about panels are the only bounded surfaces.

Layout tokens: `--container-page` (`max-w-page`, 80rem) and `--spacing-gutter` (`px-gutter`, fluid inline padding). Do not give a spacing token and a container token the same name. Tailwind v4 resolves `max-w-<name>` against `--spacing-<name>` first, which is how a `--spacing-page` token once collapsed the header to 56px.

### Header dimensions

| | Mobile and tablet (below `lg`) | Desktop (`lg` and up) |
| --- | --- | --- |
| Header height, including the 1px border | 64px | 80px |
| Logo width | 112px (`w-28`) | 144px (`w-36`) |
| Header CTA height | none (the CTA is in the menu panel) | 44px (`min-h-11`) |
| Navigation links | 16px in the menu panel | 15px (`.nav-link`), 44px tall targets |
| Menu toggle | 44px | none |

The logo, links, CTA, and toggle share one vertical center. The row height is `calc(4rem - 1px)` and `calc(5rem - 1px)`, so the border brings the header to exactly 64px and 80px. The logo's `sizes` is `144px` from `lg` and `112px` below it. At 1× density both widths load the 320w file.

## Typography

- Primary family: IBM Plex Sans Arabic.
- Fallbacks: a suitable Arabic system sans-serif, then `sans-serif`.
- Recommended weights: 400 for body, 500 for controls, and 600–700 for headings.
- Body copy: 1rem minimum, approximately 1.75 line height for comfortable Arabic reading.
- Small supporting copy: 0.875rem minimum and never used for essential actions.
- Headings: responsive type using a restrained modular scale; avoid forced line breaks on mobile.
- Do not add letter spacing to Arabic text. Use natural punctuation and Arabic typographic conventions.

IBM Plex Sans Arabic is self-hosted from `public/assets/fonts/ibm-plex-sans-arabic/` in weights 400, 500, and 600 (WOFF2, SIL Open Font License; see `LICENSE.txt` there), with `font-display: swap`. No remote font service is used.

## Spacing

Use Tailwind's 4px base spacing scale. Preferred recurring intervals are 8, 12, 16, 24, 32, 48, 64, 80, and 96px. Section spacing should be fluid and increase at larger breakpoints.

Section padding uses `--spacing-section` (`py-section`): `clamp(3.5rem, 2.5rem + 4vw, 6rem)`, which is 56px on phones and 96px from about 1400px. It was `clamp(4rem, 9vw, 7.5rem)` until Phase 4, which put about 240px between sections on desktop. Text measure should remain approximately 45–70 characters where practical.

## Buttons and links

- Primary button: primary background, white label, clear hover/focus/disabled states.
- Secondary button: transparent or surface background with primary border and label.
- Text link: descriptive label with a visible non-color affordance on hover and focus.
- Minimum control height: 44px; use concise Arabic labels.
- Use moderate corner radii only. Buttons should not become pills unless content or behavior specifically requires it.
- Focus rings must be clearly visible against every surface.

## Borders, radii, and elevation

- Borders: generally 1px, using primary or a contrast-safe muted tone.
- Radius: small to medium (approximately 6–12px) for controls and bounded surfaces.
- Large image framing may use one intentional asymmetric curve when it supports the supplied concept.
- Shadows are optional, subtle, and functional. Do not use glow or layered decorative elevation.

## Layout

- Mobile-first, RTL-native, and based on a centered content container.
- Recommended content maximum: 1200–1280px with fluid inline padding.
- Use CSS Grid for major editorial compositions and Flexbox for one-dimensional alignment.
- Prefer logical properties (`margin-inline`, `padding-inline`, `inset-inline`) and RTL-safe icons.
- Preserve ample negative space; avoid cardizing every content group.

## Responsive breakpoints

Use Tailwind's defaults unless implementation evidence requires a documented adjustment.

| Name | Minimum width | Intent |
| --- | ---: | --- |
| Base | 0 | Single-column mobile layout |
| `sm` | 640px | Larger phones and compact controls |
| `md` | 768px | Tablets and selected two-column groups |
| `lg` | 1024px | Desktop navigation and editorial split layouts |
| `xl` | 1280px | Full desktop composition |
| `2xl` | 1536px | Controlled whitespace, not unlimited scaling |

Breakpoints respond to content failure, not named devices. Verify at widths between breakpoints.
