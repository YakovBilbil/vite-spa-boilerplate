# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm install`: install dependencies (Node.js `20.19+` or `22.12+`)
- `npm run dev`: Vite dev server with HMR at http://localhost:5173
- `npm run build`: production build into `dist/`
- `npm run preview`: serve the production build locally

There is no test runner, linter, formatter or TypeScript setup. Vite is the only dev dependency; the fonts are self-hosted from `@fontsource/heebo` and `@fontsource/frank-ruhl-libre` (imported in `main.js`), so the site makes no third-party requests. Don't add Google Fonts, analytics or other external services without updating the privacy policy.

## Architecture

This is a single-page marketing site for the architect and interior designer Avraham Bilbil, written in vanilla JS with no framework. It is bilingual: Hebrew (RTL) by default, with a nav button that switches to English.
The page is built from three files:

- **`src/content.js`** holds all copy and data. `content.he` and `content.en` have the same shape (meta, studio, UI strings, form, nav, banner, kickers, heroes, services intro and tiles, project slides, about, process steps, footnotes, footer, legal `docs`); `defaultLang` is `'he'`. Change text here, not in markup, and change it in both languages. Voice: Avraham speaks in the first person singular ("I", never "we"); in Hebrew, address the visitor with neutral phrasing (infinitives such as `לתיאום פגישה`) rather than plural imperatives. Keep copy free of seasons, dates and "free" offers, and make no claims that aren't true (numbers, awards, press, energy savings): false advertising is a legal risk. Don't say or imply that Avraham's work starts with a hand sketch or pencil; he often works directly on the computer. Every project starts with listening. The pencil-sketch look is only the site's visual style. Contact details, the projects and the office-accessibility paragraph of the accessibility statement are still placeholders. Shared values (contact details, slide art and palettes, nav hrefs) are defined once at the top.
- **`src/illustrations.js`** holds every image as inline SVG, drawn as an architect's pencil sketch with watercolour washes. Each one is a function in a private `art` map, and `illustration(name)` returns its SVG string, or `''` for an unknown name. Helpers build the look: `pencil()` (lines in `currentColor` through the `#pencil` filter, so a drawing takes its section's text colour), `wash()`, `hatch()`, `ln()`/`box()` (lines that overshoot their corners), `dim()` (sepia dimension lines), `person()` and `tree()`. The shared filters and patterns come from `sketchDefs`, which `main.js` renders once at the top of the page. Content entries refer to artwork by key (for example `art: 'house'`), so a new illustration needs both an `art` entry here and a matching key in `content.js`.
- **`src/main.js`** renders the whole page in one step: `render(lang)` sets `<html lang dir>` and the title, assigns `template(content[lang])` to `#app.innerHTML`, then calls `mount()`, which attaches all behaviour with plain DOM queries (language switch, mobile menu, the contact and legal-document `<dialog>`s, the carousel, fade-ins, parallax). Switching language re-renders everything, so `mount()` returns a cleanup function: register window/document listeners through its `on()` helper (an AbortController signal), or they will leak across switches. The chosen language is stored in `localStorage` under `lang`.

Conventions that span files:

- **Button descriptors** in content are `{ label, href }` for links or `{ label, action: 'contact' }` to open the contact dialog. `button()` in `main.js` turns the second kind into an element with `data-open-contact`. A single delegated click listener on `document` opens the dialog for any `[data-open-contact]` element, so new triggers need only that attribute.
- **`tone`** on heroes and tiles becomes a `tone-<name>` CSS class (`warm`, `clay`, `dark`), and each tone is styled in `style.css`.
- **Text arrays** (for example `text: ['…', '…']`) are rendered as `<span class="line">` segments by `lines()` to control line breaks.
- **Carousel slides** set the CSS custom properties `--a` and `--b` from their `palette` values.
- **Page order**: banner, architecture, interiors, services, projects, about, process, contact (`#studio`). Each section's `id` matches a nav `href` and a `kickers` key (numbered `01`–`07`). The menu marks the section in view with `aria-current="location"` (an IntersectionObserver in `mount()`), so a new section needs a matching nav entry and kicker.
- **Service tiles** carry no buttons. The single call to action sits under the grid (`services.cta`). Heroes have one action each.
- **Contact options** in `#studio` (phone, WhatsApp, email, map) are all built from `studio.phone`, `studio.email` and `studio.address`. WhatsApp uses `wa.me/<digits of phone>`, so the phone should be a mobile number. **Footer and legal links** are `{ label, href }` for a page section or `{ label, doc }` for a legal document; every link must go somewhere real.
- **Legal documents** (`docs.accessibility`, `docs.privacy`) render in a `<dialog>` opened by any `[data-open-doc="key"]` link, and are addressable as `#accessibility` / `#privacy`. Update the `reviewed` date in `content.js` whenever they change.
- The site has no server. The contact form composes a `mailto:` message in the visitor's email app (nothing is sent or stored by the site) and says so in the form and the privacy policy. If a real form backend is added, update the form text and the privacy policy to match.

`src/style.css` is a single global stylesheet that uses BEM-style class names (`globalnav__links`, `btn--primary`) and design tokens in `:root`. Animations respect `prefers-reduced-motion`, in both CSS and the carousel's autoplay.

Accessibility is a legal requirement (Israeli Service Accessibility Regulations 2013, standard SI 5568, level AA); keep the site at WCAG 2.1 AA. In particular: keep the skip link and one `h1` with no skipped heading levels; text contrast ≥ 4.5:1 (3:1 for large text and for focus rings, input borders and other UI parts); `:focus-visible` uses `--focus`, which dark sections override to a light colour; no animation runs longer than 5 seconds without a way to stop it; anything that moves must respect `prefers-reduced-motion`; decorative SVGs stay `aria-hidden`; new form fields need a visible `<label>`. The accessibility statement lists what was done, so keep it in step with the site.

The **accessibility panel** (`a11yPanel()` in `main.js`, strings in `content.*.a11y`) is built in, not a third-party plugin. Its settings (`contrast`, `size`, `underline`, `still`, `font`) are saved in `localStorage` under `a11y` and applied by `applyA11y()` as `a11y-*` classes and the `--fs` variable on `<html>`, so they survive language switches; changing one fires an `a11ychange` event that `mount()` listens to. Consequences for new code:
- Every `font-size` must be written as `calc(<size> * var(--fs))`, or `var(--fs-h)` for big `clamp()` display headings, so the text-size option works.
- New sections or components with their own colours need a rule in the `html.a11y-contrast` block (black background, white text, yellow `#ffe14d` links and actions).
- New animations must stop under `html.a11y-still`. JS motion must check `motionOff()`, not only `prefers-reduced-motion`.
- Windows contrast themes: the `@media (forced-colors: active)` block removes background images and recolours SVG fills. Anything drawn only with a background (dots, icons) needs `forced-color-adjust: none` with system colours there.

**Light/dark theme**: light is the default. The sun/moon button in the header (`.globalnav__theme`, label `ui.darkMode`) toggles `theme-dark` on `<html>` and stores `theme` (`light`/`dark`) in `localStorage`; a small inline script in `index.html` applies a stored dark theme before first paint, and `<meta name="color-scheme">` is `only light` or `dark` so browsers don't force-darken the light page. Dark mode is the `html.theme-dark` block in `style.css`: it redefines the tokens (and `--grain`/`--grid`) and overrides the few hard-coded light colours. It sits before the high-contrast block, which must keep winning. Consequences for new code:
- Use the tokens rather than fixed light colours; where a fixed colour is unavoidable (washes, `rgba(251,249,245,…)` backgrounds), add an `html.theme-dark` override, or mix with `var(--paper)` via `color-mix()`.
- Text on the fixed light `#f3eee6` buttons of dark/clay sections uses `#2a2724`, not `var(--ink)` (which is light in dark mode).
- Fixed colours inside drawings (`#fffdf8` paper sheets, the `#hatch` pattern, sepia `#8c4a2f`) are recoloured by attribute selectors in both the dark and the high-contrast blocks; keep those values if you reuse them.
- Check new text at 4.5:1 in both themes: the accessibility statement says dark mode meets the contrast requirements.

RTL: prefer logical properties (`margin-inline-start`, `inset-inline-end`); direction-specific overrides live in the `[dir="rtl"]` block of `style.css`. Phone numbers and emails get `dir="ltr"`.

Design: classic yet modern and architectural (pencil sketches, drafting grids, warm paper), never a tech or code look. Tokens are graphite `--ink`, `--paper`, `--panel`, sepia `--accent` and `--charcoal`; `--grain` (paper texture) and `--grid` (drafting grid) are layered into section backgrounds. Headings use `--serif` (Frank Ruhl Libre) and body text uses `--sans` (Heebo); both fonts cover Hebrew and Latin.

## Branches

- `main`: stable
- `dev`: active development

## Workflow

After each code change, commit it and push it right away without asking. Work on `dev` (or a feature branch). Never commit directly to `main`.
