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

Layout tokens: `--container-page` (`max-w-page`, 80rem) and `--spacing-gutter` (`px-gutter`, fluid inline padding). Do not give a spacing token and a container token the same name. Tailwind v4 resolves `max-w-<name>` against `--spacing-<name>` first, which is how a `--spacing-page` token once collapsed the header to 56px.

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

Use Tailwind's 4px base spacing scale. Preferred recurring intervals are 8, 12, 16, 24, 32, 48, 64, 80, and 96px. Section spacing should be fluid and increase at larger breakpoints. Text measure should remain approximately 45–70 characters where practical.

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
