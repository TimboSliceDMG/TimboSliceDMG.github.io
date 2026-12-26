# TimboMakes portfolio

Live site on GitHub Pages: https://timboslicedmg.github.io/

## Stack and workflow

- Frontend, motion, and 3D: React 19, strict TypeScript (`@total-typescript/ts-reset`), Vite, Tailwind CSS v4, GSAP, Three.js (`@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`), Web Audio API, and Blender/MagicaVoxel Draco `.glb` pipelines.
- State, validation, and backend: Zustand, React Hook Form + Zod, TanStack Query, Supabase (Postgres, Auth, RLS, Edge Functions, `pg_cron`), SQLite, Cloudflare Pages, and GitHub Pages.
- Quality and delivery: Vitest, React Testing Library, Playwright + `@axe-core/playwright`, GitHub Actions CI (short branches, PRs, squash-merge), React `ErrorBoundary`, and automated 3D inspection tooling.

## What is in this repo

- Featured projects (6 cards): CoreSync Logistics (B2B warehouse portal demo), Dragon Trap V3 (60fps 3D WebGL game), Bethlehem Wing Tracker V2 (cloud-synced PWA), Kaizen Garden V2 (3D habit tracker), R3F GLB Studio v1.2 (custom 3D inspector), and Low-Poly Forest Pack V3 (automated Blender Draco asset pack).
- V3 builds: Recent 3D games, custom viewers, and web apps built on React 19, TypeScript, Vite, Tailwind CSS v4, R3F, GSAP, Web Audio, and Draco GLB.
- V2 builds: Early modular React and Three.js projects (Kaizen Garden V2, Dragon Trap V2, Simple Donut 3D, Media Kit Output Viewer) with preview cards and live links.
- V1 prototypes: Early browser games, local web apps, 3D prop viewers, and the 7-track procedural Web Audio OST player.
- Embedded 3D viewer (`/r3f-glb-studio/`): Live deployment of R3F GLB Studio v1.2 with URL pack deep-linking (`?pack=voxel-showcase`, `?pack=low-poly-forest`), local showcase queue, folder drop, HUD toggle, lazy `.zip` packs, custom pedestals, camera presets, and PNG snapshots.
