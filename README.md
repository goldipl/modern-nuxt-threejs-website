# Nuxt Modern Portfolio

A modern developer portfolio with 3D animations, built with **Nuxt 4**, **Three.js** (custom GLSL shaders), **GSAP ScrollTrigger** and **Lenis** (smooth scroll). Crimson‑red palette on near‑black, bold typography, bilingual (PL/EN).

**Live demo:** https://goldipl.github.io/modern-nuxt-threejs-website/

![Hero section with the 3D WebGL blob](docs/screenshots/hero.jpg)

## Screenshots

<table>
  <tr>
    <td><img src="docs/screenshots/work.jpg" alt="Work section with 3D tilt project cards"></td>
    <td><img src="docs/screenshots/about.jpg" alt="About section with the 3D technology sphere"></td>
  </tr>
  <tr>
    <td align="center"><b>Work</b>: project cards with 3D tilt</td>
    <td align="center"><b>About</b>: 3D technology sphere</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/services.jpg" alt="Services section with the spinning 3D text cylinder"></td>
    <td><img src="docs/screenshots/process.jpg" alt="Process section with horizontal scrolling"></td>
  </tr>
  <tr>
    <td align="center"><b>Services</b>: spinning 3D text ring</td>
    <td align="center"><b>Process</b>: pinned horizontal scroll</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/faq.jpg" alt="FAQ accordion"></td>
    <td><img src="docs/screenshots/contact.jpg" alt="Contact section with a second 3D scene"></td>
  </tr>
  <tr>
    <td align="center"><b>FAQ</b>: accessible accordion</td>
    <td align="center"><b>Contact</b>: magnetic button and a second 3D scene</td>
  </tr>
</table>

### Mobile

<p align="center">
  <img src="docs/screenshots/mobile-hero.jpg" alt="Mobile hero" width="250">
  &nbsp;
  <img src="docs/screenshots/mobile-work.jpg" alt="Mobile work section" width="250">
  &nbsp;
  <img src="docs/screenshots/mobile-contact.jpg" alt="Mobile contact section" width="250">
</p>

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build      # Node server (.output/)
npm run preview

npm run generate   # static export (.output/public) — Netlify, Vercel, any static host
```

### GitHub Pages

Every push to `main` deploys the site through [`.github/workflows/nuxtjs.yml`](.github/workflows/nuxtjs.yml). In the repository settings, set **Pages → Source** to **GitHub Actions**.

The site is served from `https://<user>.github.io/<repo>/`, so it is built with the repository name as the base path:

```bash
NUXT_APP_BASE_URL=/<repo>/ npx nuxt build --preset github_pages
```

## Customization

All data lives in a single file: [`app/data/content.ts`](app/data/content.ts)

| What | Where |
| --- | --- |
| First name, last name (the large hero text), email, social links, stats | `profile` |
| Technology list (marquee + 3D sphere) | `techStack` |
| Projects: cover colors, mockup layout (`shop` / `dashboard` / `3d` / `booking`), tags, link | `projects` |
| All copy in Polish and English | `content.pl` / `content.en` |

Colors and fonts: CSS variables in [`app/assets/css/main.css`](app/assets/css/main.css) (`--accent`, `--accent-deep`, `--ink`, `--grad-hero`, …).
3D object appearance (colors, distortion): [`BlobScene.vue`](app/components/three/BlobScene.vue) and [`shaders.ts`](app/utils/shaders.ts).

## What's inside

- **Hero** — an interactive WebGL blob (simplex noise + rim lighting), an orbit with a moon, and particles; it reacts to cursor movement, cursor speed and scrolling. The last name is automatically fitted to the screen width and rendered in two layers (solid below the 3D object, outline above it). Stats sit in a glass capsule as segmented dials, one segment per unit, that light up with the counter; a typewriter effect cycles the tech stack.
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
