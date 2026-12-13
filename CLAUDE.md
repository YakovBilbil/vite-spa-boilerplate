# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm install`: install dependencies (Node.js `20.19+` or `22.12+`)
- `npm run dev`: Vite dev server with HMR at http://localhost:5173
- `npm run build`: production build into `dist/`
- `npm run preview`: serve the production build locally

There is no test runner, linter, formatter or TypeScript setup. Vite is the only dependency.

## Architecture

This is a single-page marketing site for the architect and interior designer Avraham Bilbil, written in vanilla JS with no framework. It is bilingual: Hebrew (RTL) by default, with a nav button that switches to English.
The page is built from three files:

- **`src/content.js`** holds all copy and data. `content.he` and `content.en` have the same shape (meta, studio, UI strings, form, nav, banner, kickers, heroes, tiles, project slides, cards, process steps, footnotes, footer); `defaultLang` is `'he'`. Change text here, not in markup, and change it in both languages. Voice: Avraham speaks in the first person singular ("I", never "we"); in Hebrew, address the visitor with neutral phrasing (infinitives such as `לתיאום פגישה`) rather than plural imperatives. Keep copy free of seasons, dates and "free" offers. Shared values (contact details, slide art and palettes, nav hrefs) are defined once at the top.
- **`src/illustrations.js`** holds every image as inline SVG, drawn as an architect's pencil sketch with watercolour washes. Each one is a function in a private `art` map, and `illustration(name)` returns its SVG string, or `''` for an unknown name. Helpers build the look: `pencil()` (lines in `currentColor` through the `#pencil` filter, so a drawing takes its section's text colour), `wash()`, `hatch()`, `ln()`/`box()` (lines that overshoot their corners), `dim()` (sepia dimension lines), `person()` and `tree()`. The shared filters and patterns come from `sketchDefs`, which `main.js` renders once at the top of the page. Content entries refer to artwork by key (for example `art: 'house'`), so a new illustration needs both an `art` entry here and a matching key in `content.js`.
- **`src/main.js`** renders the whole page in one step: `render(lang)` sets `<html lang dir>` and the title, assigns `template(content[lang])` to `#app.innerHTML`, then calls `mount()`, which attaches all behaviour with plain DOM queries (notice dismissal, language switch, mobile menu, the contact `<dialog>`, the carousel, fade-ins, parallax). Switching language re-renders everything, so `mount()` returns a cleanup function: register window/document listeners through its `on()` helper (an AbortController signal) and timeouts through `later()`, or they will leak across switches. The chosen language is stored in `localStorage` under `lang`.

Conventions that span files:

- **Button descriptors** in content are `{ label, href }` for links or `{ label, action: 'contact' }` to open the contact dialog. `button()` in `main.js` turns the second kind into an element with `data-open-contact`. A single delegated click listener on `document` opens the dialog for any `[data-open-contact]` element, so new triggers need only that attribute.
- **`tone`** on heroes and tiles becomes a `tone-<name>` CSS class (`warm`, `clay`, `dark`), and each tone is styled in `style.css`.
- **Text arrays** (for example `text: ['…', '…']`) are rendered as `<span class="line">` segments by `lines()` to control line breaks.
- **Carousel slides** set the CSS custom properties `--a` and `--b` from their `palette` values.
- The contact form does not submit anywhere. Submitting it shows a thank-you message and closes the dialog.

`src/style.css` is a single global stylesheet that uses BEM-style class names (`globalnav__links`, `btn--primary`) and design tokens in `:root`. Animations respect `prefers-reduced-motion`, in both CSS and the carousel's autoplay.

RTL: prefer logical properties (`margin-inline-start`, `inset-inline-end`); direction-specific overrides live in the `[dir="rtl"]` block of `style.css`. Phone numbers and emails get `dir="ltr"`.

Design: classic yet modern and architectural (pencil sketches, drafting grids, warm paper), never a tech or code look. Tokens are graphite `--ink`, `--paper`, `--panel`, sepia `--accent` and `--charcoal`; `--grain` (paper texture) and `--grid` (drafting grid) are layered into section backgrounds. Headings use `--serif` (Frank Ruhl Libre) and body text uses `--sans` (Heebo); both fonts cover Hebrew and Latin.

## Branches

- `main`: stable
- `dev`: active development

## Workflow

After each code change, commit it and push it right away without asking. Work on `dev` (or a feature branch). Never commit directly to `main`.
