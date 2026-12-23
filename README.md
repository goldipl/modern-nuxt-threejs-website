# Nuxt Modern Portfolio

A modern developer portfolio with 3D animations, built with **Nuxt 4**, **Three.js** (custom GLSL shaders), **GSAP ScrollTrigger** and **Lenis** (smooth scroll). Orange‑to‑red color palette, bold typography, bilingual (PL/EN).

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build      # Node server (.output/)
npm run preview

npm run generate   # static export (.output/public) — Netlify, Vercel, GitHub Pages
```

## Customization

All data lives in a single file: [`app/data/content.ts`](app/data/content.ts)

| What | Where |
| --- | --- |
| First name, last name (the large hero text), email, social links, stats | `profile` |
| Technology list (marquee + 3D sphere) | `techStack` |
| Projects: cover colors, mockup layout (`shop` / `dashboard` / `3d` / `booking`), tags, link | `projects` |
| All copy in Polish and English | `content.pl` / `content.en` |

Colors and fonts: CSS variables in [`app/assets/css/main.css`](app/assets/css/main.css) (`--orange`, `--red`, `--grad-hero`, …).
3D object appearance (colors, distortion): [`BlobScene.vue`](app/components/three/BlobScene.vue) and [`shaders.ts`](app/utils/shaders.ts).

## What's inside

- **Hero** — an interactive WebGL blob (simplex noise + rim lighting), an orbit with a moon, and particles; it reacts to cursor movement, cursor speed and scrolling. The last name is automatically fitted to the screen width and rendered in two layers (solid below the 3D object, outline above it). Animated stat counters and a typewriter effect.
- **Preloader** with a counter and a two‑layer wipe.
- **Marquee** — two crossing strips whose speed and direction follow the scroll.
- **Work** — project cards with 3D tilt, glare and layers at different depths (`translateZ`), plus cover parallax.
- **About** — text that lights up word by word as you scroll, and a cursor‑controlled 3D technology sphere.
- **Services** — rows with a hover fill, and text on a spinning 3D cylinder (CSS 3D).
- **Process** — a pinned section with horizontal scrolling; cards rotate in 3D as they enter.
- **FAQ** — an accessible accordion.
- **Contact** — a magnetic button, a second 3D scene and the local time.
- Custom cursor, film grain, smooth scrolling, mobile menu, PL/EN switcher (remembered in a cookie).

## Accessibility and performance

- `prefers-reduced-motion` — disables heavy animations and scroll‑scrubbing.
- WebGL scenes are lazy‑loaded (separate chunk), render only while visible, and use a lower resolution on mobile.
- Text split into letters keeps a full version for screen readers.

## Tech stack

- [Nuxt 4](https://nuxt.com/) / Vue 3 / TypeScript
- [Three.js](https://threejs.org/) — WebGL scenes and GLSL shaders
- [GSAP](https://gsap.com/) + ScrollTrigger — animations and scroll effects
- [Lenis](https://lenis.darkroom.engineering/) — smooth scrolling
- [Fontsource](https://fontsource.org/) — self‑hosted Inter Tight and JetBrains Mono
