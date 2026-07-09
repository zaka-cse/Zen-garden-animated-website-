# 🌿 Zen Garden by DeshaTarc

A premium, single-page website for **Zen Garden** — a rooftop dining experience on the top floor of Desha Tower, Kushtia, Bangladesh. *Where nature meets fine dining.*

Built as a fast, dependency-light static site with a cinematic video hero, an interactive signature-menu carousel, an auto-playing gallery, and a reservation form.

---

## ✨ Features

- **Cinematic video hero** — H.264 background video with a poster fallback, autoplay/loop/muted, and **two separate fits** (desktop vs. mobile) so the frame never crops awkwardly. Pauses when off-screen or the tab is hidden to stay lag-free; respects reduced-motion and data-saver.
- **Signature Menu — vertical center-focus carousel** — square-thumbnail cards run top→bottom; the centered card is sharp while the others blur, fade, and shrink as they pass. Category tabs (Appetizers, Main Course, BBQ, Sea Food, Desserts, Beverages). Smooth, `requestAnimationFrame`-throttled, GPU-friendly.
- **Auto-advancing gallery** slideshow with lightbox.
- **Reservation form** with inline validation and success feedback.
- **Reviews** section with Google-style rating card and animated counters.
- **Fully responsive** — desktop nav, mobile drawer, and a mobile bottom action bar.
- **Framer-motion-style reveals** on scroll, with `prefers-reduced-motion` support throughout.

---

## 📁 Project Structure

```
zen-garden/
├── index.html          # Home page (hero, about, signature menu, gallery, reviews, reserve)
├── menu.html           # Full menu page
├── css/
│   └── styles.css      # All styles (design tokens, components, responsive, motion)
├── js/
│   ├── app.js          # Interactions: nav, hero video, menu carousel, gallery, forms, counters
│   └── data.js         # Menu items & content data (window.ZG)
├── assets/
│   ├── img/            # Photos, logo, and per-dish images (assets/img/menu/)
│   └── video/          # hero.mp4 + hero-poster.jpg
├── server.cjs          # Tiny static dev server (http://localhost:4173)
├── shot.cjs            # Puppeteer screenshot helper (desktop + mobile)
└── package.json
```

---

## 🚀 Getting Started

No build step — it's plain HTML, CSS, and JavaScript.

### Option 1 — Open directly
Open `index.html` in a modern browser (Chrome, Edge, Firefox, Safari).

> ℹ️ For the hero **video** to play reliably, serve the files over HTTP (Option 2) rather than opening from the file system.

### Option 2 — Run the local dev server
Requires [Node.js](https://nodejs.org/).

```bash
node server.cjs
```

Then visit **http://localhost:4173**.

---

## 🖼️ Screenshots (optional)

The repo includes a Puppeteer helper that captures desktop and mobile shots into `.shots/`:

```bash
# 1) Start the server in one terminal
node server.cjs

# 2) In another terminal, install the dev dependency and run the helper
npm install
node shot.cjs
```

> `shot.cjs` uses your local Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe` — adjust the path inside the file if your Chrome lives elsewhere.

---

## 🛠️ Tech Stack

- **HTML5**, **CSS3** (custom properties, grid/flexbox, container-free responsive design)
- **Vanilla JavaScript** (no framework)
- **Google Fonts** — Cinzel, Playfair Display, Great Vibes, Poppins
- **Node.js** dev tooling — a minimal static server + `puppeteer-core` for screenshots

---

## 🎨 Customization

- **Colors & fonts** — edit the CSS variables in the `:root` block at the top of `css/styles.css`.
- **Menu items** — edit `js/data.js` (`window.ZG`).
- **Hero video** — replace `assets/video/hero.mp4` (and the `assets/video/hero-poster.jpg` first-frame poster). Keep it **H.264** for broad browser support.
- **Hero framing** — tune `object-position` for desktop vs. mobile in the `.hero__video` rules in `css/styles.css`.

---

## 📍 About

**Zen Garden by DeshaTarc**
Top Floor (Lift-8), Desha Tower, Upazilla More, Kushtia – Jhenaidah Rd, Kushtia 7000, Bangladesh
📞 Reservations: 01720-510330 · 🕙 Open daily 10:00 AM – 11:00 PM

---

## 👨‍💻 Developer

**Authcoder Bangladesh**
📧 [zascse.bd@gmail.com](mailto:zascse.bd@gmail.com)

---

© 2024 Zen Garden by DeshaTarc. All Rights Reserved.
