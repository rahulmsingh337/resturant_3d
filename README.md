# Red Lantern — 3D restaurant website

One-page Chinese kitchen & cocktail bar site. Static HTML, CSS and vanilla JS, no build step.

## Stack
GSAP + ScrollTrigger, Lenis (smooth scroll), three.js (3D wok), loaded from CDN.

## Structure
```
index.html        page markup
css/style.css     all styles
js/main.js        data, hero table, order, combos, reel, book, booking
js/animations.js  GSAP, Lenis and three.js layer
js/table.js       "Set your own table" animations
js/responsive.js  phone / iPad fixes, touch equivalents
vercel.json       Vercel config
```

## Run locally
`npx serve .` then open the printed URL.

## Deploy on Vercel
Import this repo at vercel.com/new. Framework preset: **Other**. Build command: none. Output directory: `.` (root). Deploy.

## Notes
Dishes are drawn with CSS and emoji, so there are no image files. Add photos under `public/` or an `images/` folder and reference them from `index.html`.
Concept recreation for a portfolio study. The restaurant is fictional.
