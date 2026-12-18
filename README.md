# Vedanta Events

A responsive event-planning website built with React, Vite, Tailwind CSS, Framer Motion, and Lucide icons.
It is a single-page progressive web app with an offline flower-collecting mini-game.

## Local development

```sh
npm install
npm run dev
```

## Build and preview

```sh
npm run lint
npm run build
npm run preview
```

Vite writes the production site to `dist/`. The included `vercel.json` rewrites routes to the single-page app entry point for Vercel deployments.
The production service worker caches the app shell and same-origin assets after the first online visit. The offline garden appears when connectivity is lost; external images and web fonts fall back to local styling while offline.

## Before launch

- Confirm the official phone, email, studio location, Facebook page, and WhatsApp number with Vedanta Events. The current Facebook link opens search results, WhatsApp opens a prefilled share action, the email action opens a draft without a preset recipient, and the phone action links to the inquiry form because those business details were not provided.
- The inquiry form validates details in the browser and prepares a WhatsApp message; it does not store or transmit submissions until the visitor chooses the WhatsApp action.
- Portfolio and hero photographs load from Unsplash. A designed local-in-page fallback is shown if an image cannot load.
- Service-worker installation requires a secure context (HTTPS, or localhost) and the site must be opened online once before it can launch offline.
