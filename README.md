# AURELIS GT — Interactive 3D Electric Grand Tourer Showroom

An interactive 3D automotive showcase, real-time paint configurator, and multi-page brand experience for the fictional **AURELIS GT** all-electric grand tourer. Built with **React 18**, **Vite 6**, **React Router 6**, and **Three.js** (`@react-three/fiber` + `@react-three/drei`).

---

## Table of Contents

- [Project Overview](#project-overview)
- [Key Features & Engineering Highlights](#key-features--engineering-highlights)
- [Pages & Routing](#pages--routing)
- [Architecture & Project Structure](#architecture--project-structure)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Regenerating Studio Renders](#regenerating-studio-renders)
- [Attribution & Disclaimer](#attribution--disclaimer)

---

## Project Overview

**AURELIS GT** is designed as a production-grade 3D web experience that bridges real-time WebGL rendering with editorial web design. Visitors can inspect the vehicle from any angle in a custom-lit virtual studio, switch between six physically based exterior finishes in real time, explore technical specifications, browse studio captures in an accessible lightbox, and submit a reservation or concierge inquiry.

For technical reviewers and interviewers, the codebase demonstrates:
- **Real-time 3D scene composition & PBR materials** in React Three Fiber without external HDRI network dependencies.
- **GPU-conscious rendering** (automatic `IntersectionObserver` loop pausing when off-screen, bounded DPR, and Draco mesh compression).
- **Responsive 3D framing** that adapts camera distance to viewport aspect ratios on mobile and portrait screens.
- **Accessibility-first UI patterns** including focus-trapped dialogs, keyboard-navigable lightboxes, semantic landmarks, and `prefers-reduced-motion` support.

---

## Key Features & Engineering Highlights

### 1. Real-Time 3D Studio (`3d-car-web/src/components/CarShowroom.jsx`)
- **Draco-Compressed GLB & Baked AO**: Loads `/models/aeris-gt.glb` using local WASM/JS Draco decoders (`/draco/`) paired with a baked ambient occlusion floor map (`/models/aeris-gt-ao.png`) using `THREE.MultiplyBlending`.
- **Custom Virtual Light Rig**: Uses `<Environment>` with six `<Lightformer>` panels (overhead softbox, cool/warm side strips, front fill, and low accent reflections) rendered with ACES Filmic tone mapping and sRGB output color space.
- **Physically Based Materials**: Separate `MeshPhysicalMaterial` / `MeshStandardMaterial` instances for clearcoated body paint, transmissive glass, forged rims, center caps, `#d6ff4b` brake calipers, and rubber tires.
- **Smooth Paint Transitions**: Changing finishes smoothly interpolates `materials.paint.color` via exponential damping in `useFrame` while updating `metalness` and `roughness`.
- **Reflective Stage & Animated Rings**: Combines `<MeshReflectorMaterial>` with a custom `StageRings` component featuring 72 rotating radial tick marks.

### 2. Performance & Camera Engineering
- **Off-Screen Render Loop Pausing**: An `IntersectionObserver` (`rootMargin: '140px 0px'`) toggles `<Canvas frameloop={inView ? 'always' : 'never'}>`, halting WebGL frame ticks when the 3D stage is scrolled out of view.
- **Aspect-Aware Camera Framing**: `fitFactor(aspect)` dynamically pulls the camera back on narrow/portrait viewports so the car stays cleanly framed on mobile devices.
- **Damped Camera Presets & OrbitControls**: Smoothly tweens between preset camera rigs (`hero`, `front`, `profile`, `rear`, `heritage`, `card`) and immediately yields control when the user drags or zooms (`onStart`).

### 3. Theme-Aware Navigation & Micro-Interactions
- **Dynamic Header Theme (`Header.jsx`)**: Probes `[data-nav-theme]` sections on `requestAnimationFrame`-throttled scroll events to transition the fixed glass header between dark and light sections, alongside a fullscreen mobile menu.
- **Custom Motion & SVG Artwork**: Includes `Reveal` (scroll-triggered entrance animations), `CountUp` (eased numeric counters), `Ticker` (infinite marquee), and animated SVG aerodynamic/tail-light illustrations.
- **Reduced Motion Support**: Respects `prefers-reduced-motion: reduce` across `CountUp` and `ScrollManager` hash navigation.

### 4. Accessible Forms, Lightbox & Local Persistence
- **Reservation Modal (`ReserveModal.jsx`)**: Rendered via React Portal with focus trapping, `Escape` / backdrop close, validation, paint selection synced with `AppContext`, and `localStorage` persistence under `aurelis-reservations` (generating `AG-26-XXXX` reference codes).
- **Gallery Lightbox (`Gallery.jsx`)**: Supports `ArrowLeft` / `ArrowRight` navigation, `Escape` close, focus trapping, focus restoration to the triggering card, and a one-click **"Preview in 3D"** hand-off that updates `AppContext` and navigates to `/`.
- **Contact & Legal**: Validated contact form persisted to `localStorage` (`aurelis-messages` with `MSG-26-XXXX` references), native `<details>` FAQ accordion, and data-driven legal pages with sticky table-of-contents links.

---

## Pages & Routing

| Route | Component | Description |
| --- | --- | --- |
| `/` | `Home.jsx` | Live 3D studio hero with paint & camera configurator, brand manifesto, animated aerodynamics artwork, performance counters, 6-paint collection, and CTA. |
| `/about` | `About.jsx` | Live 3D heritage stage (`heritage` camera view), brand story, 2012–2026 milestone timeline, core principles, and atelier statistics. |
| `/specifications` | `Specifications.jsx` | Headline performance stats and a 5-chapter technical sheet (Performance, Battery & charging, Chassis & dynamics, Dimensions & weight, Cabin & ownership). |
| `/gallery` | `Gallery.jsx` | Featured studio hero banner and 6 finish captures with a keyboard-accessible lightbox and 3D studio hand-off. |
| `/contact` | `Contact.jsx` | Concierge contact details, validated inquiry form (`localStorage` backed), and FAQ accordion. |
| `/privacy` | `Legal.jsx` | Privacy policy with sticky TOC and hash deep-linking (e.g. `/privacy#cookies`). |
| `/terms` | `Legal.jsx` | Terms of use covering reservations, pricing, delivery, cancellation, and liability. |
| `/imprint` | `Legal.jsx` | Corporate disclosure and fictional-project notice. |
| `/render` | `RenderStudio.jsx` | Unlinked internal utility route (`?paint=<id>&view=<view>`) for capturing static studio stills from the live 3D scene. |

---

## Architecture & Project Structure

The repository root wraps the Vite application inside `3d-car-web/`:

```text
AURELIS-3d-car-web/
├── README.md                          # Root project documentation
└── 3d-car-web/                        # Vite + React application root
    ├── index.html                     # Entry HTML & metadata
    ├── package.json                   # Dependencies and npm scripts
    ├── vite.config.js                 # Vite server (port 5173) & preview (port 4173) config
    ├── public/
    │   ├── draco/                     # Self-hosted Draco WASM & JS decoders
    │   ├── models/                    # aeris-gt.glb (Draco) & aeris-gt-ao.png
    │   ├── renders/                   # Static studio stills (bianco..titan, cta)
    │   └── favicon.svg
    └── src/
        ├── App.jsx                    # Router setup, SiteLayout & ScrollManager
        ├── main.jsx                   # Entry point & self-hosted Fontsource fonts
        ├── context/
        │   └── AppContext.jsx         # Global paintId & reserveModal state
        ├── data/
        │   ├── content.js             # Paints, camera views, specs, timeline, copy
        │   └── legal.js               # Privacy, Terms, and Imprint content
        ├── components/
        │   ├── CarShowroom.jsx        # Three.js Canvas, lights, floor, model & CameraRig
        │   ├── Header.jsx             # Theme-aware fixed header & mobile drawer
        │   ├── Footer.jsx             # Site footer & navigation links
        │   ├── ReserveModal.jsx       # Focus-trapped reservation dialog
        │   ├── CtaSection.jsx         # Reusable reservation call-to-action
        │   ├── Ticker.jsx             # Infinite horizontal spec marquee
        │   ├── Reveal.jsx             # IntersectionObserver scroll reveal wrapper
        │   ├── CountUp.jsx            # Eased numeric counter
        │   └── Icons.jsx              # Custom inline SVG icon set
        ├── pages/
        │   ├── Home.jsx
        │   ├── About.jsx
        │   ├── Specifications.jsx
        │   ├── Gallery.jsx
        │   ├── Contact.jsx
        │   ├── Legal.jsx
        │   └── RenderStudio.jsx
        └── styles/
            └── global.css             # Design tokens, layout & component styles
```

---

## Tech Stack

- **Core**: React 18, Vite 6, React Router 6
- **3D / WebGL**: Three.js (`0.170.0`), `@react-three/fiber`, `@react-three/drei`, Draco compression
- **Typography**: Self-hosted variable fonts (`@fontsource-variable/sora`, `@fontsource-variable/manrope`)
- **Tooling**: `playwright-core` (devDependency for headless render capture)

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**

### Installation & Development

```bash
cd 3d-car-web
npm install
npm run dev
```

The development server starts on `http://localhost:5173` (bound to `0.0.0.0`).

### Production Build & Preview

```bash
cd 3d-car-web
npm run build     # Outputs optimized bundle to 3d-car-web/dist/
npm run preview   # Serves production build at http://localhost:4173
```

---

## Regenerating Studio Renders

Static images in `3d-car-web/public/renders/` (used in the collection cards, specifications hero, gallery, and CTA) are captured directly from the live 3D `/render` utility route.

With the dev server running, open or script (e.g., via Playwright) the following URLs:

- **Paint Collection Cards** (`1000×700`): `/render?paint=<id>&view=hero`
  - Outputs: `bianco.jpg`, `rosso.jpg`, `volt.jpg`, `obsidian.jpg`, `abisso.jpg`, `titan.jpg`
- **CTA / Featured Banner** (`1600×900`): `/render?paint=titan&view=card`
  - Output: `cta.jpg`

**Available Paint IDs**: `bianco`, `rosso`, `volt`, `obsidian`, `abisso`, `titan`  
**Available Camera Views**: `hero`, `front`, `profile`, `rear`, `heritage`, `card`

---

## Attribution & Disclaimer

- The 3D vehicle asset (`aeris-gt.glb`) is based on the open-source `ferrari.glb` sample from the Three.js examples, rebranded and styled here for the fictional **AURELIS GT**.
- All brand copy, performance figures, atelier history, contact details, and reservation/message workflows are fictional and implemented purely for demonstration purposes (using browser `localStorage` rather than a backend API).
