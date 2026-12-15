# Café Hideout — Coffee & Food website

One-page site for Café Hideout built from the client's printed menu. Static HTML, CSS and vanilla JS, no build step.

## Stack
GSAP + ScrollTrigger, Lenis (smooth scroll), three.js (3D coffee cup), loaded from CDN.

## Structure
```
public/            the deployed site (Vercel output directory)
  index.html
  css/style.css
  js/main.js, animations.js, table.js, responsive.js
  favicon.svg
  images/menu/00-19.webp   the 20 menu pages supplied by the client
vercel.json        Vercel config (outputDirectory: public)
```

## Run locally
`npx serve public` then open the printed URL.

## Deploy on Vercel
Import this repo at vercel.com/new. Framework preset: **Other**. Build command: none. Output directory: `public` (already set in vercel.json). Deploy.

## Notes
The menu data (names, prices, veg/non-veg) is typed from the client's menu pages in `public/js/main.js` (`RAW`). Dish artwork is emoji; replace with real photos in `public/images/` when available.
WhatsApp booking and ordering open a pre-filled chat with +91 89898 05836 (set `NUM` in `public/js/whatsapp.js` to change it).

Menu content and branding belong to Café Hideout.
