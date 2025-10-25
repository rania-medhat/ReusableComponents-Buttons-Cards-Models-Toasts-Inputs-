# Reusable Components — Demo

Project made by Rania Medhat — Phase 3, DevWave Internship

This repository contains a small, focused UI kit of reusable React components built with Vite and Tailwind CSS. The goal is to provide flexible components you can reuse across pages and projects.

What you'll find
- Button: supports variants (primary, secondary, ghost), sizes (sm, md, lg), icons and disabled state.
- Input: labeled input with error, success, required and disabled states.
- Card: flexible card for product/article/profile use cases (supports image, title, subtitle, footer and children).
- Modal: toggleable overlay modal that accepts children.
- Toast: small stacked alerts with auto-close support.

How to use these components

1. Install dependencies:

```bash
npm install
```

2. Run the dev server (local development on fixed port 1234):

```bash
npm run dev
```

Open http://localhost:1234 (Vite is configured to use port 1234 and open the browser).

Project structure (high level)
- `src/components/` — all reusable components (Button, Input, Card, Modal, Toast, Navbar)
- `src/pages/` — simple demo pages for each component (ButtonsPage, InputsPage, CardsPage, ModalPage, ToastsPage)
- `src/App.jsx` — router + example pages
- `src/styles/tailwind.css` — Tailwind entry

Packages, libraries and languages used
- Runtime / framework:
	- React (JSX) — UI framework
	- Vite — dev server & build tool
- Styling:
	- Tailwind CSS — utility-first CSS
	- PostCSS + Autoprefixer
- Utilities / UI helpers:
	- react-icons — icon set used in examples
	- clsx — conditional className helper
	- react-router-dom — routing for the demo pages
- Languages:
	- JavaScript / JSX
	- CSS (via Tailwind)

Contact / author
Project made by Rania Medhat — Phase 3, DevWave Internship

Deployment notes (GitHub + Vercel)

This project is configured so you can deploy either to GitHub Pages (existing scripts) or to Vercel (recommended for a production URL). Key points added for Vercel:

- `vite.config.js` now detects the `VERCEL` environment variable and uses a root base (`/`) when present so asset paths work on Vercel.
- `vercel.json` is included to instruct Vercel to run the static build and serve `dist`.
- `.vercelignore` prevents node_modules and other large files from being uploaded.

Quick deploy to Vercel (recommended):

1. Push your repository to GitHub (example):

```bash
git add .
git commit -m "Prepare project for Vercel deployment"
git push origin main
```

2. In Vercel:
	- Import project from GitHub.
	- For most repos Vercel auto-detects Vite. If not, set the build command to `npm run build` and output directory to `dist`.
	- Deploy. After the build completes Vercel will give you a domain like `https://your-project.vercel.app`.

3. If you want a custom domain, configure it in Vercel settings.

If you prefer GitHub Pages, `package.json` already contains a `deploy` script using `gh-pages` which publishes `dist` to the repo's `gh-pages` branch — keep the `homepage` value if you want that.
