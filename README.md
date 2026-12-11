# vite-spa-boilerplate

A minimal boilerplate for building a **Single Page Application (SPA)** with [Vite](https://vite.dev) and vanilla JavaScript.

## Requirements

- Node.js `20.19+` or `22.12+`
- npm

## Getting started

```bash
git clone https://github.com/YakovBilbil/vite-spa-boilerplate.git
cd vite-spa-boilerplate
npm install
npm run dev
```

The dev server runs at http://localhost:5173 with hot module replacement.

## Scripts

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the Vite dev server                |
| `npm run build`   | Build for production into `dist/`        |
| `npm run preview` | Serve the production build locally       |

## Project structure

```
├── public/              # Static assets copied as-is (favicon, icons)
├── src/
│   ├── main.js          # App entry point: renders the page and wires up behaviour
│   ├── content.js       # All page copy and data
│   ├── illustrations.js # Inline SVG illustrations, looked up by name
│   └── style.css        # Global styles
├── index.html       # HTML entry (single page)
└── package.json
```

## Branches

- `main` – stable
- `dev` – active development

## License

MIT