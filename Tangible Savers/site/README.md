# Tangible Savers — Travel Demo

This is a simple static demo website for a travel business built with plain HTML, CSS, and JavaScript. It is intended as a prototype and contains no backend — contact forms open the user's email client via mailto links.

How to use

- Replace `assets/tangiblesavers-logo.svg` with your preferred logo file (or update `src` in HTML files).
- Edit content directly in the `.html` files.
- Open `index.html` in a browser to preview locally.

Run locally

- Install dependencies: `npm install`
- Create `.env` from `.env.example` and adjust values (do NOT commit secrets).
- Initialize the database: `npm run migrate`
- Start the server: `npm start` (or `npm run dev`)

API additions

- `GET /api/health` — basic health check.
- `POST /api/orders` — create an order (body: `packageId`, optional `customer` object with `name` and `email`).
- `GET /api/admin/orders` — admin-only endpoint (requires Basic auth using `ADMIN_USER`/`ADMIN_PASS`)

Deploy

- GitHub Pages: push repository to GitHub and enable Pages on the `main` branch (or `gh-pages`).
- Netlify: drag-and-drop the `site/` folder on the Netlify dashboard or connect the Git repo.
- To run as an app: a minimal Node/Express backend is provided in `server/`. Create a `.env` from `.env.example`, run `npm install`, then `npm run migrate` and `npm start` (or `npm run dev`).

Pi Integration

- Placeholder endpoints exist in `server/routes/payment.js` for creating payments and receiving webhooks. Replace the placeholder implementations with calls to the Pi Platform API and secure webhook verification following Pi's docs.

Progressive Web App (PWA)

- A `manifest.json` has been added and linked in each page head so users can install the site as an app. A basic Service Worker `sw.js` is included to cache static assets for offline use.
- The `meta[name=theme-color]` tags were removed from individual pages to avoid compatibility lint warnings; the app-wide theme color is sourced from `manifest.json` (`theme_color`) and a `msapplication-TileColor` fallback remains for Windows tiles.
- To provide PNG icons for maximum platform compatibility (recommended for Android & iOS), use the included converter script:

  ```bash
  npm install
  npm run build:icons
  ```

  This uses `sharp` to convert the existing SVGs and will generate `assets/icon-192.png`, `assets/icon-512.png`, `assets/tangiblesavers-badge-512.png`, and `assets/tangiblesavers-logo-240.png`. If you prefer I can generate and add PNGs for you if you give permission to install and run dependencies in the workspace.

Notes

- No backend — the contact form sends a `mailto:` link that opens the user's email client.
- For newsletter or contact form persistence, integrate a form provider (Formspree, Netlify Forms) or a backend API.
