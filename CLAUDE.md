# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm install`: install dependencies (Node.js `20.19+` or `22.12+`)
- `npm run dev`: Vite dev server with HMR at http://localhost:5173
- `npm run build`: production build into `dist/`
- `npm run preview`: serve the production build locally

There is no test runner, linter, formatter or TypeScript setup. Vite is the only dependency.

## Architecture

This is a single-page landing site for a fictional architecture/interior design studio ("Atelier Noa"), written in vanilla JS with no framework.
The page is built from three files:

- **`src/content.js`** holds all copy and data as exported plain objects and arrays (nav, banner, heroes, tiles, project slides, cards, process steps, footnotes, footer). Change text here, not in markup.
- **`src/illustrations.js`** holds every image as inline SVG. Each one is a function in a private `art` map, and `illustration(name)` returns its SVG string, or `''` for an unknown name. Content entries refer to artwork by key (for example `art: 'house'`), so a new illustration needs both an `art` entry here and a matching key in `content.js`.
- **`src/main.js`** renders the whole page in one step: a single template string assigned to `#app.innerHTML` and built from the content data. It then attaches all behaviour with plain DOM queries: notice dismissal, mobile menu, the contact `<dialog>`, the carousel and IntersectionObserver fade-ins. Behaviour code runs after rendering and assumes the elements exist.

Conventions that span files:

- **Button descriptors** in content are `{ label, href }` for links or `{ label, action: 'contact' }` to open the contact dialog. `button()` in `main.js` turns the second kind into an element with `data-open-contact`. A single delegated click listener on `document` opens the dialog for any `[data-open-contact]` element, so new triggers need only that attribute.
- **`tone`** on heroes and tiles becomes a `tone-<name>` CSS class (`warm`, `clay`, `dark`), and each tone is styled in `style.css`.
- **Text arrays** (for example `text: ['…', '…']`) are rendered as `<span class="line">` segments by `lines()` to control line breaks.
- **Carousel slides** set the CSS custom properties `--a` and `--b` from their `palette` values.
- The contact form does not submit anywhere. Submitting it shows a thank-you message and closes the dialog.

`src/style.css` is a single global stylesheet that uses BEM-style class names (`globalnav__links`, `btn--primary`) and design tokens in `:root`. Animations respect `prefers-reduced-motion`, in both CSS and the carousel's autoplay.

## Branches

- `main`: stable
- `dev`: active development

## Workflow

After each code change, commit it and push it right away without asking. Work on `dev` (or a feature branch). Never commit directly to `main`.
