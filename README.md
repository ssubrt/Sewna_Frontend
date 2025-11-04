# swena-frontend

Minimal React + TypeScript + Vite starter tailored for a designer portfolio with an animated loader and Tailwind CSS.

Quick links
- Project manifest: [package.json](package.json)  
- Vite config: [vite.config.ts](vite.config.ts)  
- ESLint config: [eslint.config.js](eslint.config.js)  
- TypeScript configs: [tsconfig.app.json](tsconfig.app.json), [tsconfig.node.json](tsconfig.node.json)  
- App entry: [src/main.tsx](src/main.tsx)  
- Main app component: [src/App.tsx](src/App.tsx) — see [`App`](src/App.tsx)  
- Loader component: [src/components/Loader.tsx](src/components/Loader.tsx) — see [`Loader`](src/components/Loader.tsx)  
- CSS: [src/index.css](src/index.css), [src/App.css](src/App.css)  
- HTML entry: [index.html](index.html)

Project overview
- Purpose: portfolio/landing UI showcasing a designer profile with a polished animated loading screen and responsive gallery.
- Tech stack: React 19 + TypeScript, Vite, Tailwind CSS, lucide-react icons.
- Notable UI pieces:
  - [`Loader`](src/components/Loader.tsx): fullscreen animated loader with progress simulation.
  - [`App`](src/App.tsx): two-column hero + portfolio gallery, theme toggle, and decorative SVG backgrounds.

## Screenshots
- Loader 
<img src="assets/Loader.png" width="380" alt="Hero view" />

- Light Mode
  <img src="assets/Light_Mode.png" width="380" alt="Gallery view" />

- Dark Mode
  <img src="assets/Dark_Mode.png" width="380" alt="Gallery view" />


Getting started

```sh
# Install deps
npm install

# Start dev server (Vite)
npm run dev

# Build for production
npm run build

# Lint codebase
npm run lint
```
