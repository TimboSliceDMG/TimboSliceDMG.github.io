# TimboMakes portfolio

Live site on GitHub Pages: https://timboslicedmg.github.io/  
Contact: TimboMakes@proton.me

I build web apps, 3D games, and maker tools using AI-accelerated workflows and 3D pipelines. I do not write code by hand. My background is graphic design, IST and business administration (Penn State World Campus), e-commerce, and live media, and I direct the product, UX, visual feel, and systems so ideas ship fast.

## What I do

- AppSheet and Google Sheets to real web apps
- AI-directed rapid prototyping
- Interactive 3D and Blender asset pipelines
- Starter kits, plugins, and maker tools

## Architecture

Built with React 19, strict TypeScript (`@total-typescript/ts-reset`), Vite, Tailwind CSS v4, GSAP (`useGSAP`), and Vitest with React Testing Library.

- `src/data/portfolio.ts` holds all project cards, pillars, archive entries, and media kit metadata.
- `src/components/ui/` holds the modular navigation, hero, filter bar, project cards, archive section, lightbox modal, footer, and `ErrorBoundary`.
- `src/hooks/useObfuscatedEmail.ts` hydrates `TimboMakes@proton.me` on mount so scrapers do not harvest it from static HTML.
- `public/assets/` holds static preview captures and `SimpleDonut.glb`.
- `public/r3f-glb-studio/` holds the deployed R3F GLB Studio v1.2 viewer (`?pack=voxel-showcase`, `?pack=low-poly-forest`).
- `public/donut.html` holds the standalone Blender donut viewer.
- `.github/workflows/ci.yml` runs typecheck, unit tests, and build on every push and PR.
- `.github/workflows/deploy.yml` publishes `dist/` to GitHub Pages.

## Local setup

```bash
npm install
npm run dev
```

Verification:

```bash
npx tsc --noEmit
npm test
npm run build
```

## Site structure

- **Featured builds (4 cards, no duplicates):** CoreSync Logistics (B2B warehouse portal demo replacing Sheets, AppSheet, and Softr), Dragon Trap V3 (3D puzzle-action game heading toward Steam), Kaizen Garden V2 (3D Kyoto Zen courtyard habit tracker), and Bethlehem Wing Tracker V2 (community wing guide PWA).
- **Tools, packs, and workflows (3 cards):** R3F GLB Studio v1.2 (custom 3D inspector and workflow plugin), Low-Poly Forest Pack V3 (6 Draco-compressed Blender props, 391 KB down to 154 KB), and the MagicaVoxel to Blender to R3F Pipeline (6,882 voxels to a 27.4 KB watertight Draco `.glb`).
- **Early experiments archive (collapsed):** Earlier V1 and V2 prototypes including Dragon Trap V1/V2, Kaizen Garden V1, Bethlehem Wing Tracker V1, Simple Donut 3D, Low-Poly Props Pack V1, and the Kaizen Garden media kit gallery.
