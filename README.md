# Red Lantern — 3D restaurant website

One-page Chinese kitchen & cocktail bar site. Static HTML, CSS and vanilla JS, no build step.

## Stack
GSAP + ScrollTrigger, Lenis (smooth scroll), three.js (3D wok), loaded from CDN.

## Structure
```
public/            the deployed site (Vercel output directory)
  index.html
  css/style.css
  js/main.js, animations.js, table.js, responsive.js
  favicon.svg
vercel.json        Vercel config (outputDirectory: public)
```

## Run locally
`npx serve public` then open the printed URL.

## Deploy on Vercel
Import this repo at vercel.com/new. Framework preset: **Other**. Build command: none. Output directory: `public` (already set in vercel.json). Deploy.

## Notes
Dishes are drawn with CSS and emoji, so there are no image files. Add photos in `public/images/` and reference them from `public/index.html`.
Concept recreation for a portfolio study. The restaurant is fictional.
