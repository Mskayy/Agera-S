# AGERA S — 3D Automotive Experience

Interactive single-page 3D showcase for the Koenigsegg Agera S built with React, TypeScript, Vite, Three.js, React Three Fiber, Drei, GSAP ScrollTrigger, Tailwind CSS, and Lenis.

## Getting Started

```bash
npm install
npm run dev
```

On Windows PowerShell environments where `.ps1` execution is restricted, invoke `npm.cmd` and `npx.cmd`.

## Replacing Assets

### 1. Genuine 3D Model (`public/models/agera-s.glb`)
Place your Koenigsegg Agera S GLB asset at:
```
public/models/agera-s.glb
```
`src/three/AgeraGltfModel.tsx` strictly loads `/models/agera-s.glb` via `useGLTF` with Draco and Meshopt decoders enabled, automatically scales the bounding box (`Box3`) to `4.293 m` length, centers X/Z at origin, and rests the tires flush on `y = 0` while preserving all original PBR materials.

### 2. Official Koenigsegg Ghost Emblem
The header emblem is loaded from `public/images/ghost-logo.png` inside `src/components/Navbar.tsx`, staying pure black on the light Hero theme and smoothly inverting to white (`invert`) as the page transitions into the dark theme.

### 3. Licensed Brand Typeface
The current build uses `Michroma` and `Space Grotesk` via Google Fonts (`index.html`). To swap in a licensed Koenigsegg display font, host the `.woff2` files in `public/fonts/`, declare `@font-face` in `src/index.css`, and update `--font-display`.

### 4. Contact Form Backend
Copy `.env.example` to `.env` and configure:
- `VITE_CONTACT_ENDPOINT` — POST endpoint (JSON `{ name, email, subject, message }`).
- `VITE_CONTACT_EMAIL` — Fallback recipient email used for the `mailto:` and copy-details fallback when no backend endpoint is configured.
