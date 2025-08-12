# ICCouncil Prototype (Vite + React + Tailwind)

This repository contains the redesigned **ICCouncil** Homepage + Dashboard with dummy SVG images and the official ICCouncil logo.

## Tech
- Vite + React 18
- TailwindCSS 3
- framer-motion + lucide-react
- Dummy assets under `public/assets/dummy/` (SVG placeholders)
- ICCouncil logo under `public/assets/logo.png`

## Run locally
```bash
npm install
npm run dev
# open http://localhost:5173
```

## Build
```bash
npm run build
npm run preview
```

## Deploy to Netlify
- **Site settings → Build command**: `npm run build`
- **Publish directory**: `dist`
- We include a `netlify.toml` that sets this and pins Node 18 for compatibility.

## Notes
- All brand colors, type, icons are tokenized via CSS variables in `src/index.css`—replace with live ICCouncil values.
- Dummy images can be replaced by dropping files with the same names in `public/assets/dummy/`.
- Features match Aman Sir’s feedback: 3-slide hero, category-diverse featured courses, visible filters + keyword search in Explorer, role selection (Learner/Admin), trust section with security/payment badges, combo slider, testimonials, clear support & refund links, cleaned nav, tidy footer; Dashboard with 4 cards, progress/status indicators, and certificate download on completion.
