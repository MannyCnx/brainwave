# Brainwave

A responsive landing page for a fictional AI chatbot, with parallax effects and a bento-box layout.

Built with React, Vite, Tailwind CSS and React Router.

## Requirements

- Node.js 20.19 or newer (the version used for builds is in `.nvmrc`)
- npm

## Install and run locally

```bash
git clone <your-fork-url> brainwave
cd brainwave
npm ci
npm run dev
```

The dev server runs on http://localhost:3000.

## Environment variables

None. The site is fully static.

## Build

```bash
npm run build
```

The site is written to `dist/`. Run `npm run preview` to serve that build locally.

## Deploy to your own host

`dist/` is plain static files, so any static host works (GitHub Pages, Netlify, Cloudflare Pages, Vercel, an S3 bucket and so on).

Set the base path first. `vite.config.js` sets `base: "/brainwave/"`, which suits a site served from a `/brainwave/` sub-path. Change it to `"/"` if your host serves the site from the root of a domain.

**GitHub Pages:** `.github/workflows/deploy.yml` builds and deploys the site on every push to `main`. In your fork, set Settings > Pages > Source to "GitHub Actions", and set `base` to your repository's name.

## Security

- `index.html` sets a Content-Security-Policy that only allows this site and Google Fonts. Update it if you add other services.
- Source maps aren't published.
- The deploy workflow runs `npm audit` and stops if it finds a known vulnerability of moderate severity or higher.

(Original tutorial project from: https://www.jsmastery.pro/)
