# Tabibi | طبيبي

Tabibi is an Arabic-first healthcare appointment platform concept connecting patients, healthcare facilities, and affiliated doctors. This repository currently covers the public-facing marketing landing page only.

The implementation uses Laravel 13, Blade, Tailwind CSS v4, Vite, vanilla JavaScript, Playwright, and Laravel Pint. Product scope and acceptance criteria live in [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md).

## Project status and limitations

- This is a marketing landing page only. Search, booking, registration, and facility onboarding are not implemented; the page has no forms and no backend logic. The FAQ tells visitors that online booking is not currently available.
- The four photographs (`hero-doctor`, `patient-consultation`, `clinic-reception`, `medical-team`) are AI-generated illustrative images, supplied and approved by the project owner for this assessment. They do not depict real or registered doctors, patients, or healthcare facilities. Their alt text begins «صورة توضيحية». Replace them with licensed photography of real, consenting people and places before any production use. Sources are in `resources/images/source/`; details are in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md#asset-strategy).
- The specialty list describes the intended scope. It does not mean those specialties are available or bookable.
- The public page no longer carries a prototype or AI-imagery disclaimer in the footer. That decision was made in the content refinement; this README and the docs are where the limitations are recorded.

## Requirements

- PHP 8.4 or newer
- Composer 2
- Node.js 20 or newer
- npm 10 or newer

## Local installation

```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
npm run build
php artisan serve
```

For active frontend development, run `npm run dev` in a separate terminal instead of the production build command.

### Local AI tooling configuration

`.mcp.json` is machine-specific: it contains absolute paths to PHP and to this project's `artisan`. Git ignores it. To generate your own copy for Laravel Boost's MCP server, run:

```bash
php artisan boost:install --mcp
```

Run `php artisan boost:update` to refresh the committed guidelines and skills without touching MCP configuration.

The current landing page does not require application data. The default Laravel database configuration may still be used by framework tooling and tests.

## Verification

```bash
php artisan test
npm run build
vendor/bin/pint --test
npx playwright test
```

Browser specifications live in `tests/Browser/`. Run `npm run build` before `npx playwright test`; the Playwright configuration starts its own `php artisan serve` instance.

## Documentation

- [Requirements](docs/REQUIREMENTS.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Design rules](docs/DESIGN_RULES.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Content strategy](docs/CONTENT.md)
- [Testing strategy](docs/TESTING.md)
- [Roadmap](docs/ROADMAP.md)
- [Session handoff](docs/SESSION_HANDOFF.md)

Brand assets are under `public/assets/`; visual references are under `docs/references/`. Do not commit or publish secrets, and do not commit or push project changes without approval.
