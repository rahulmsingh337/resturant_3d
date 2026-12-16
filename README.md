<div align="center">

# ☕ Café Hideout

### Coffee &amp; Food — a scroll-driven, 3D, animated menu website

**[🌐 Live site](https://resturant3d.vercel.app)** &nbsp;·&nbsp; **[💬 Order on WhatsApp](https://wa.me/918989805836?text=Hi%20Caf%C3%A9%20Hideout!)** &nbsp;·&nbsp; **[📞 +91 89898 05836](tel:+918989805836)**

[![Last commit](https://img.shields.io/github/last-commit/rahulmsingh337/resturant_3d?style=for-the-badge&logo=github&color=f2b33d&labelColor=2a1a12)](https://github.com/rahulmsingh337/resturant_3d/commits/main)
[![Vercel deployment](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Frepos%2Frahulmsingh337%2Fresturant_3d%2Fcommits%2Fmain%2Fstatus&query=%24.state&label=vercel%20deploy&logo=vercel&style=for-the-badge&color=f2b33d&labelColor=2a1a12)](https://resturant3d.vercel.app)
[![Commit activity](https://img.shields.io/github/commit-activity/m/rahulmsingh337/resturant_3d?style=for-the-badge&color=d2492a&labelColor=2a1a12)](https://github.com/rahulmsingh337/resturant_3d/graphs/commit-activity)
[![Repo size](https://img.shields.io/github/repo-size/rahulmsingh337/resturant_3d?style=for-the-badge&color=2f6b45&labelColor=2a1a12)](https://github.com/rahulmsingh337/resturant_3d)
[![Top language](https://img.shields.io/github/languages/top/rahulmsingh337/resturant_3d?style=for-the-badge&color=f2b33d&labelColor=2a1a12)](https://github.com/rahulmsingh337/resturant_3d)

![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?style=flat-square&logo=greensock&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-r128-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Lenis](https://img.shields.io/badge/Lenis-smooth%20scroll-2a1a12?style=flat-square)
![Vanilla JS](https://img.shields.io/badge/Vanilla-JS%20%7C%20CSS%20%7C%20HTML-f2b33d?style=flat-square&logo=javascript&logoColor=black)
![No build step](https://img.shields.io/badge/build-none-2f6b45?style=flat-square)
![WhatsApp](https://img.shields.io/badge/WhatsApp-booking-25D366?style=flat-square&logo=whatsapp&logoColor=white)

<br>

<img src="public/images/cafe/front.webp" width="19%" alt="Café Hideout storefront">
<img src="public/images/cafe/shake.webp" width="19%" alt="Shake">
<img src="public/images/cafe/brownie.webp" width="19%" alt="Brownie sizzler">
<img src="public/images/cafe/inside.webp" width="19%" alt="Inside the café">
<img src="public/images/cafe/table.webp" width="19%" alt="Long table">

</div>

---

## ✨ What's inside

| | |
|---|---|
| 🍽️ **Full real menu** | Every item and price from the printed menu, with veg / non-veg marks, browsable in 10 categories. |
| 🧾 **Set your own table** | Add dishes and watch plates fly onto a round table. Live ticket with totals, ×qty badges and remove buttons. |
| 💬 **WhatsApp booking & ordering** | One tap opens a chat pre-filled with the table booking or the full order and total. No backend needed. |
| 📖 **3D menu book** | Scroll to flip through the client's actual menu pages (swipe gallery on phones). |
| 🎞️ **Scroll storytelling** | Pinned headings, stacking cards, a card arc carousel, a focus-frame slider and a scroll-triggered order demo. |
| 🫘 **three.js background** | A flowing shader gradient with 3D coffee beans that react to scroll speed and mouse. Plus a clickable 3D coffee cup. |
| 🖱️ **Cursor effects** | Labelled cursor (ADD, ORDER, SPIN…), sparkle trail, magnetic buttons, 3D card tilt. |
| 📱 **Responsive** | Laptop, iPad and phone layouts; touch gets tap ripples instead of cursor effects. |

## 🍴 Menu at a glance

> Generated automatically from the menu data in `public/js/main.js` (updates on every push by a GitHub Action).

<!--MENU_STATS_START-->
| Category | Items | From | Up to | Veg / Non-veg |
|---|---:|---:|---:|---:|
| ☕ Coffee & tea | 16 | ₹99 | ₹149 | 16 / 0 |
| 🥤 Cold drinks | 35 | ₹20 | ₹269 | 35 / 0 |
| 🍟 Snacks & bites | 32 | ₹139 | ₹279 | 22 / 10 |
| 🍢 Starters | 28 | ₹199 | ₹425 | 11 / 17 |
| 🥗 Soups & salads | 21 | ₹100 | ₹249 | 16 / 5 |
| 🍛 Main course | 35 | ₹210 | ₹450 | 20 / 15 |
| 🥡 Chinese | 20 | ₹199 | ₹410 | 10 / 10 |
| 🍕 Continental | 29 | ₹199 | ₹399 | 16 / 13 |
| 🍚 Biryani, rice & breads | 21 | ₹40 | ₹390 | 18 / 3 |
| 🍨 Desserts | 7 | ₹120 | ₹240 | 7 / 0 |
| **Total** | **244** | | | **171 / 73** |
<!--MENU_STATS_END-->

## 🗂️ Project structure

```text
public/                  the deployed site (Vercel output directory)
├─ index.html            page markup
├─ css/style.css         theme, layout, responsive rules
├─ js/
│  ├─ main.js            menu data (RAW), order table, book, booking, scroll loop
│  ├─ animations.js      GSAP, Lenis, three.js coffee cup
│  ├─ table.js           "Set your own table" animations
│  ├─ responsive.js      phone / iPad fixes and touch equivalents
│  ├─ background.js      three.js shader + 3D beans (CSS fallback)
│  ├─ fx.js              intro curtain, word-mask headings, scroll skew
│  ├─ fx2.js             cursor labels, parallax layers, line reveals, receipt demo
│  └─ whatsapp.js        WhatsApp booking, order and chat button
├─ images/
│  ├─ menu/00–19.webp    the 20 menu pages supplied by the client
│  └─ cafe/              real café photos
└─ favicon.svg
scripts/readme-stats.js  rebuilds the menu table above
vercel.json              Vercel config (outputDirectory: public)
```

## 🚀 Run locally

```bash
git clone https://github.com/rahulmsingh337/resturant_3d.git
cd resturant_3d
npx serve public        # then open the printed URL
```

No install and no build step. GSAP, Lenis and three.js load from CDNs.

## ☁️ Deploy on Vercel

1. Import the repo at [vercel.com/new](https://vercel.com/new).
2. Framework preset **Other**, no build command. `vercel.json` already sets the output directory to `public`.
3. Deploy. Every push to `main` redeploys automatically.

> 💡 If visitors see a Vercel login screen, turn off *Vercel Authentication* under **Project → Settings → Deployment Protection**.

## 🛠️ Customise

| Want to change | Where |
|---|---|
| Menu items, prices, veg/non-veg | `RAW` block in `public/js/main.js` (format: `Name price v` or `Name price n`) |
| WhatsApp number | `NUM` in `public/js/whatsapp.js` and the `wa.me` link in `public/index.html` |
| Phone / email shown on the site | search `index.html` and `js/main.js` for `8989805836` and the email |
| Colours | `:root` variables at the end of `public/css/style.css` |
| Photos | replace files in `public/images/cafe/` (keep the same names) |

## 🗺️ Roadmap

- [x] Real menu data, menu-page book, WhatsApp booking and ordering
- [x] three.js background, GSAP scroll effects, mobile layouts
- [ ] Address, opening hours and Google Maps link (needs client details)
- [ ] High-resolution photos for the hero and dish tiles
- [ ] Move menu data to `menu.json` so prices can be edited without touching code
- [ ] Custom domain and analytics
- [ ] SEO: share image, structured data, pre-rendered menu text

## 📞 Contact

**Phone / WhatsApp:** [+91 89898 05836](tel:+918989805836) &nbsp;·&nbsp; **Email:** [rs826748@gmail.com](mailto:rs826748@gmail.com)

<div align="center">

<sub>Menu content, photos and branding belong to Café Hideout.</sub>

</div>
