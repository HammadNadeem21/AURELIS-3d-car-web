# AURELIS GT — 3D Showroom

A modern, interactive marketing site for the fictional **AURELIS GT** all-electric grand tourer.
Built with Vite, React and Three.js (React Three Fiber + Drei).

## Pages

| Route             | Description                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------------- |
| `/`               | Home — live 3D studio hero with paint + camera configurator, philosophy, design, performance, paint collection and reservation CTA. |
| `/about`          | About — 3D heritage stage, brand story, milestones timeline, principles and atelier section. |
| `/specifications` | Specifications — hero with headline figures followed by the full technical sheet in five chapters. |
| `/gallery`        | Gallery — studio captures of all six paint finishes with a keyboard-accessible lightbox and "preview in 3D" hand-off. |
| `/contact`        | Contact — concierge details, validated contact form (saved to `localStorage` under `aurelis-messages`) and an FAQ accordion. |
| `/privacy`        | Privacy policy — including the cookies & local-storage section (`#cookies`).                |
| `/terms`          | Terms of use — reservations, pricing, delivery, cancellation, liability.                    |
| `/imprint`        | Imprint — company disclosure and fictional-content notice.                                   |
| `/render`         | Internal utility route (`?paint=<id>&view=<view>`) used to capture the static studio images. Not linked from the site. |

## Features

- **Live 3D studio** — a Draco-compressed GLB grand tourer rendered with a custom HDR-style light rig, reflective studio floor, animated stage rings and a baked contact shadow.
- **Configurator** — six exterior paints (smoothly tweened on the body material), Front / Profile / Rear camera presets, auto-rotate toggle, and free drag-to-orbit / scroll-to-zoom.
- **Paused off-screen rendering** — the WebGL loop automatically pauses when the stage scrolls out of view.
- **Adaptive camera framing** — camera distance scales with the stage aspect ratio so the car stays in frame on mobile.
- **Reserve modal** — validated form (name, email, exterior paint), focus trapping, `Escape` / backdrop close, success state with reference code, persisted to `localStorage` (`aurelis-reservations`).
- **Theme-aware header** — fixed glass header that switches between dark and light as it passes over sections; fullscreen mobile menu.
- **Specifications** — headline figures in the hero, then the full technical sheet in five chapters (performance, energy, chassis, dimensions, cabin), cross-linked to the gallery and reservation flow.
- **Gallery lightbox** — six studio captures in a responsive grid plus a featured banner; the lightbox supports `←` / `→` key navigation, `Escape` / backdrop close, focus trapping and focus restore, and can hand the selected paint straight to the live 3D studio.
- **Contact** — concierge channels, an accessible contact form (validated, persisted to `localStorage` under `aurelis-messages`, with reference code) and a native `<details>` FAQ accordion.
- **Legal pages** — Privacy, Terms and Imprint share one data-driven template (`src/data/legal.js`) with a sticky table of contents and hash deep links such as `/privacy#cookies`.
- **Micro-interactions** — scroll reveals, count-up statistics, marquee ticker, animated aerodynamic + tail-light artwork, and reduced-motion support (including instant hash scrolling).

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build → http://localhost:4173
```

## Project structure

```
public/
  models/        aeris-gt.glb (Draco), aeris-gt-ao.png
  draco/         Draco decoder (wasm + js)
  renders/       Static studio captures used by the collection, gallery, specification & CTA sections
src/
  components/    CarShowroom (3D scene), Header, Footer, ReserveModal, CtaSection, Ticker, Reveal, CountUp, Icons
  context/       AppContext (paint selection + reserve modal state)
  data/          content.js (paints, camera views, copy, stats, specs), legal.js (privacy, terms, imprint)
  pages/         Home, About, Specifications, Gallery, Contact, Legal, RenderStudio
  styles/        global.css
```

## Regenerating the studio images

The collection cards and CTA use stills captured from the live 3D route. With the dev server
running, open `/render?paint=bianco&view=hero` etc. in a browser and save screenshots, or script it
with Playwright:

```
/renders/bianco.jpg … /renders/titan.jpg   1000×700, /render?paint=<id>&view=hero
/renders/cta.jpg                           1600×900, /render?paint=titan&view=card
```

Paint ids: `bianco`, `rosso`, `volt`, `obsidian`, `abisso`, `titan`. Camera views: `hero`, `front`,
`profile`, `rear`, `heritage`, `card`.

## Tech stack

- Vite 6 · React 18 · React Router 6
- three.js · @react-three/fiber · @react-three/drei
- Self-hosted variable fonts (Sora + Manrope via Fontsource)

> The 3D model is the open-source `ferrari.glb` sample from the three.js examples, rebranded here
> as the fictional AURELIS GT for demonstration purposes. All copy, statistics, branding and
> imagery context are fictional.
