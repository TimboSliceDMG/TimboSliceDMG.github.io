import type {
  ArchiveItem,
  FilterCategory,
  MediaKitItem,
  PillarItem,
  ProjectItem,
} from '../types/portfolio';

export const GITHUB_PROFILE_URL = 'https://github.com/TimboSliceDMG';

export const FILTER_OPTIONS: { value: FilterCategory; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'webapp', label: 'Web Apps' },
  { value: '3dgame', label: '3D & Games' },
  { value: 'tools', label: 'Tools & Packs' },
];

export const WHAT_I_DO_PILLARS: PillarItem[] = [
  {
    label: 'AppSheet & Sheets to Web Apps',
    className: 'text-sky-200',
  },
  {
    label: 'AI-Directed Rapid Prototyping',
    className: 'text-emerald-200',
  },
  {
    label: 'Interactive 3D & Blender Pipelines',
    className: 'text-amber-200',
  },
  {
    label: 'Starter Kits & Maker Tools',
    className: 'text-cyan-200',
  },
];

export const FEATURED_BUILDS: ProjectItem[] = [
  {
    id: 'coresync-logistics',
    monogram: 'CS',
    monogramClassName:
      'from-sky-500/25 to-indigo-500/25 border-sky-400/40 text-sky-200',
    title: 'CoreSync Logistics - Inventory & Client Portal',
    description:
      'Replaced a messy Google Sheets, AppSheet, and Softr warehouse setup with one working web portal. Switch between Admin and Client roles to test the shipment ledger, QR scanner, and lazy-loaded 6-tab Excel and PDF exports. Moving those heavy exports to lazy loading cut the initial JS bundle from 425 kB to 214 kB gzipped.',
    categories: ['webapp'],
    badges: [
      {
        label: 'No Login Demo',
        className: 'bg-emerald-400/20 text-emerald-300 border-emerald-400/40 font-bold',
      },
      {
        label: 'B2B Portal',
        className: 'bg-sky-500/15 text-sky-300 border-sky-500/30 font-semibold',
      },
    ],
    imageSrc: './assets/media-kit/coresync-portal-preview.png',
    imageAlt: 'CoreSync Logistics Inventory and Client Portal live preview',
    imageClassName: 'object-top',
    imageBadge: 'Interactive B2B Portal',
    imageBadgeClassName: 'text-sky-200',
    tags: [
      { label: 'AppSheet Conversion', className: 'text-sky-200' },
      { label: 'Role Switching', className: 'text-emerald-200' },
      { label: 'Excel + PDF Exports', className: 'text-slate-200' },
      { label: 'QR Scanner', className: 'text-slate-200' },
    ],
    primaryLink: {
      label: 'Launch Live Demo',
      href: 'https://timboslicedmg.github.io/inventory-portal-demo/',
      external: true,
    },
    secondaryLink: {
      label: 'Code',
      href: 'https://github.com/TimboSliceDMG/inventory-portal-demo',
      external: true,
    },
  },
  {
    id: 'dragon-trap-v3',
    monogram: 'DT',
    monogramClassName:
      'from-emerald-500/25 to-amber-500/25 border-amber-400/40 text-amber-200',
    title: 'Dragon Trap V3',
    description:
      'Push blocks to corner dragons using real-time BFS territory checks, unlock relics in the 4-Relic Armory, and inspect your champion in 360 degrees. Built with custom Blender .glb models, bloom post-processing, and a 7-track synthwave soundtrack made in Web Audio. This is my main active game project, heading toward a full Steam release.',
    categories: ['3dgame'],
    badges: [
      {
        label: 'Road to Steam',
        className: 'bg-amber-400/20 text-amber-300 border-amber-400/45 font-bold',
      },
      {
        label: '3D Game',
        className: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 font-semibold',
      },
    ],
    imageSrc: './assets/media-kit/dragon-trap-v3-preview.png',
    imageAlt: 'Dragon Trap V3 3D isometric dungeon gameplay preview',
    imageClassName: 'object-center',
    imageBadge: '60fps 3D Gameplay',
    imageBadgeClassName: 'text-emerald-200',
    tags: [
      { label: 'Isometric 3D', className: 'text-amber-200' },
      { label: 'Blender GLB', className: 'text-slate-200' },
      { label: 'Web Audio OST', className: 'text-slate-200' },
      { label: 'Steam Track', className: 'text-emerald-200' },
    ],
    primaryLink: {
      label: 'Play 3D Game',
      href: 'https://timboslicedmg.github.io/dragon-trap-v3/',
      external: true,
    },
    secondaryLink: {
      label: 'Code',
      href: 'https://github.com/TimboSliceDMG/dragon-trap-v3',
      external: true,
    },
  },
  {
    id: 'kaizen-garden-v2',
    monogram: 'KG',
    monogramClassName:
      'from-emerald-500/25 to-amber-500/25 border-amber-400/40 text-emerald-200',
    title: 'Kaizen Garden V2',
    description:
      'Completing daily habits grows a 7-stage procedural Bonsai inside a Kyoto Zen courtyard, rakes the sand, and unlocks 8 relics. Camera moves run on GSAP, and every chime and ambient tone is generated directly by the Web Audio API.',
    categories: ['3dgame', 'webapp'],
    badges: [
      {
        label: 'Live 3D App',
        className: 'bg-sky-400/15 text-sky-300 border-sky-400/35 font-bold',
      },
      {
        label: 'Habit Tracker',
        className: 'bg-violet-500/15 text-violet-300 border-violet-500/30 font-semibold',
      },
    ],
    imageSrc: './assets/media-kit/kaizen-night-clean.png',
    imageAlt: 'Kaizen Garden V2 3D Kyoto Zen Courtyard preview',
    imageClassName: 'object-center',
    imageBadge: '3D Courtyard Preview',
    imageBadgeClassName: 'text-amber-200',
    tags: [
      { label: '3D Courtyard', className: 'text-amber-200' },
      { label: 'Procedural Bonsai', className: 'text-slate-200' },
      { label: 'Web Audio', className: 'text-slate-200' },
    ],
    primaryLink: {
      label: 'Launch 3D App',
      href: 'https://timboslicedmg.github.io/kaizen-garden-v2/',
      external: true,
    },
    secondaryLink: {
      label: 'Code',
      href: 'https://github.com/TimboSliceDMG/kaizen-garden-v2',
      external: true,
    },
  },
  {
    id: 'bethlehem-wing-tracker-v2',
    monogram: 'BW',
    monogramClassName:
      'from-orange-500/25 to-rose-500/25 border-orange-400/40 text-orange-200',
    title: 'Bethlehem Wing Tracker V2',
    description:
      'Built for tracking wing spots around Bethlehem, PA without juggling group chats and notes. Users rate places across three weighted categories, browse a dark-mode Leaflet map, and stamp a Wing Passport backed by Supabase Postgres and Row-Level Security.',
    categories: ['webapp'],
    badges: [
      {
        label: 'Live PWA',
        className: 'bg-sky-400/15 text-sky-300 border-sky-400/35 font-bold',
      },
      {
        label: 'Community App',
        className: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 font-semibold',
      },
    ],
    imageSrc: './assets/media-kit/wing-tracker-v2-preview.png',
    imageAlt: 'Bethlehem Wing Tracker V2 community PWA preview',
    imageClassName: 'object-top',
    imageBadge: 'Live PWA Preview',
    imageBadgeClassName: 'text-amber-200',
    tags: [
      { label: 'Supabase RLS', className: 'text-amber-200' },
      { label: 'Leaflet Map', className: 'text-slate-200' },
      { label: 'Weighted Rankings', className: 'text-slate-200' },
    ],
    primaryLink: {
      label: 'Launch Live PWA',
      href: 'https://timboslicedmg.github.io/bethlehem-wing-tracker-v2/',
      external: true,
    },
    secondaryLink: {
      label: 'Code',
      href: 'https://github.com/TimboSliceDMG/bethlehem-wing-tracker-v2',
      external: true,
    },
  },
];

export const TOOLS_AND_PACKS: ProjectItem[] = [
  {
    id: 'r3f-glb-studio',
    monogram: '3D',
    monogramClassName:
      'from-cyan-500/25 to-sky-500/25 border-cyan-400/40 text-cyan-200',
    title: 'R3F GLB Studio (v1.2)',
    description:
      'Drag and drop a single .glb model or an entire folder to inspect triangle counts, materials, lighting pedestals, and HDR bloom, then save PNG snapshots. Ties directly into my creator workflow plugin and upcoming starter kit.',
    categories: ['tools', '3dgame'],
    badges: [
      {
        label: 'Plugin & Starter Kit',
        className: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30 font-semibold',
      },
    ],
    imageSrc: './assets/media-kit/r3f-glb-studio-preview.png',
    imageAlt: 'R3F GLB Studio custom 3D and voxel asset inspector preview',
    imageClassName: 'object-center',
    imageBadge: 'v1.2 Live Inspector',
    imageBadgeClassName: 'text-cyan-200',
    primaryLink: {
      label: 'Launch 3D Viewer',
      href: './r3f-glb-studio/',
      external: true,
    },
  },
  {
    id: 'low-poly-forest-v3',
    monogram: 'FP',
    monogramClassName:
      'from-emerald-500/25 to-teal-500/25 border-emerald-400/40 text-emerald-200',
    title: 'Low-Poly Forest Pack V3',
    description:
      'Six props modeled in Blender 5.1 (tree, pine, rock, bush, fallen log, mushrooms). A headless CLI script Draco-compresses the pack from 391 KB down to 154 KB total so it loads fast inside R3F GLB Studio.',
    categories: ['tools', '3dgame'],
    badges: [
      {
        label: '154 KB Pack',
        className: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 font-semibold',
      },
    ],
    imageSrc: './assets/media-kit/low-poly-forest-v3-preview.png',
    imageAlt: 'Low-Poly Forest Pack V3 inside R3F GLB Studio',
    imageClassName: 'object-center',
    imageBadge: '6 Draco GLBs',
    imageBadgeClassName: 'text-emerald-200',
    primaryLink: {
      label: 'Inspect 6-Prop Pack',
      href: './r3f-glb-studio/?pack=low-poly-forest',
      external: true,
    },
  },
  {
    id: 'voxel-pipeline',
    monogram: 'VX',
    monogramClassName:
      'from-rose-500/25 to-cyan-500/25 border-rose-400/40 text-rose-200',
    title: 'MagicaVoxel to Blender to R3F Pipeline',
    description:
      'An automated headless workflow that turns 6,882 voxels into a watertight 27.4 KB Draco GLB (14,612 tris, 1 draw call, zero holes) with a 256x1 palette texture and selective emissive bloom.',
    categories: ['tools', '3dgame'],
    badges: [
      {
        label: '1 Draw Call',
        className: 'bg-rose-500/15 text-rose-300 border-rose-500/30 font-semibold',
      },
    ],
    imageSrc: './assets/media-kit/voxel-mushroom-v3-preview.png',
    imageAlt: 'Voxel Mushroom Showcase inside R3F GLB Studio',
    imageClassName: 'object-center',
    imageBadge: '27.4 KB Watertight GLB',
    imageBadgeClassName: 'text-cyan-200',
    primaryLink: {
      label: 'Inspect in 3D Viewer',
      href: './r3f-glb-studio/?pack=voxel-showcase',
      external: true,
    },
  },
];

export const EARLY_EXPERIMENTS: ArchiveItem[] = [
  {
    id: 'dragon-trap-v2',
    title: 'Dragon Trap V2',
    description:
      'First 3D isometric build with Blender GLB models, 3-block pushing, and 10 achievements.',
    links: [
      { label: 'Play', href: 'https://timboslicedmg.github.io/dragon-trap-v2/', primary: true },
      { label: 'Code', href: 'https://github.com/TimboSliceDMG/dragon-trap-v2' },
    ],
  },
  {
    id: 'dragon-trap-v1',
    title: 'Dragon Trap V1',
    description:
      'Original 2D HTML5 Canvas block-pushing game with 5 chambers and live BFS tracking.',
    links: [
      { label: 'Play', href: 'https://timboslicedmg.github.io/dragon-trap/', primary: true },
      { label: 'Code', href: 'https://github.com/TimboSliceDMG/dragon-trap' },
    ],
  },
  {
    id: 'kaizen-garden-v1',
    title: 'Kaizen Garden V1',
    description:
      'First habit tracker using inline SVG, a 7-stage Bonsai, and LocalStorage persistence.',
    links: [
      { label: 'Open', href: 'https://timboslicedmg.github.io/kaizen-garden/', primary: true },
      { label: 'Code', href: 'https://github.com/TimboSliceDMG/kaizen-garden' },
    ],
  },
  {
    id: 'wing-tracker-v1',
    title: 'Bethlehem Wing Tracker V1',
    description:
      'Early local guide prototype before the Supabase Postgres and Leaflet rebuild.',
    links: [
      { label: 'V2 Code', href: 'https://github.com/TimboSliceDMG/bethlehem-wing-tracker-v2' },
    ],
  },
  {
    id: 'simple-donut-3d',
    title: 'Simple Donut 3D',
    description:
      'Early Blender donut export running in a standalone browser viewer.',
    links: [
      { label: 'Open Viewer', href: './donut.html', primary: true },
      {
        label: 'Code',
        href: 'https://github.com/TimboSliceDMG/TimboSliceDMG.github.io/blob/main/public/donut.html',
      },
    ],
  },
  {
    id: 'low-poly-props-v1',
    title: 'Low-Poly Props Pack V1',
    description:
      'First batch of Blender low-poly props before moving to headless Draco compression.',
    links: [
      { label: 'Open Viewer', href: 'https://timboslicedmg.github.io/low-poly-props-pack/', primary: true },
      { label: 'Code', href: 'https://github.com/TimboSliceDMG/low-poly-props-pack' },
    ],
  },
];

export const MEDIA_KIT_ITEMS: MediaKitItem[] = [
  {
    title: 'YouTube Thumbnail & Hero Graphic',
    meta: 'Kaizen Garden V2 Media Kit (16:9 Landscape)',
    src: './assets/media-kit/kaizen-youtube-hero.png',
  },
  {
    title: 'Twitch "Starting Soon" Stream Screen',
    meta: 'Kaizen Garden V2 Media Kit (1920x1080 Widescreen)',
    src: './assets/media-kit/kaizen-twitch-starting-soon.png',
  },
  {
    title: 'Instagram Launch Post (Day + Night)',
    meta: 'Kaizen Garden V2 Media Kit (4:5 Portrait)',
    src: './assets/media-kit/kaizen-instagram-launch.png',
  },
  {
    title: '3D Kyoto Courtyard (Night Mode, Stage 7)',
    meta: '2560x1440 2x Retina Browser Capture',
    src: './assets/media-kit/kaizen-night-clean.png',
  },
  {
    title: '3D Kyoto Courtyard (Day Mode, Stage 7)',
    meta: '2560x1440 2x Retina Browser Capture',
    src: './assets/media-kit/kaizen-day-clean.png',
  },
];
