import { useState } from 'react';
import { FEATURED_BUILDS, TOOLS_AND_PACKS } from './data/portfolio';
import type { FilterCategory } from './types/portfolio';
import { useObfuscatedEmail } from './hooks/useObfuscatedEmail';
import { Navbar } from './components/ui/Navbar';
import { Hero } from './components/ui/Hero';
import { FilterBar } from './components/ui/FilterBar';
import { ProjectCard } from './components/ui/ProjectCard';
import { ArchiveSection } from './components/ui/ArchiveSection';
import { MediaKitModal } from './components/ui/MediaKitModal';
import { Footer } from './components/ui/Footer';

export function App() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [mediaKitOpen, setMediaKitOpen] = useState(false);
  const [mediaKitIndex, setMediaKitIndex] = useState(0);
  const { email, mailto } = useObfuscatedEmail();

  const matchesFilter = (categories: string[]) =>
    activeFilter === 'all' || categories.includes(activeFilter);

  const visibleFeatured = FEATURED_BUILDS.filter((project) =>
    matchesFilter(project.categories)
  );
  const visibleTools = TOOLS_AND_PACKS.filter((project) =>
    matchesFilter(project.categories)
  );

  return (
    <>
      <Navbar mailto={mailto} />
      <Hero email={email} mailto={mailto} />

      <main id="projects" className="max-w-5xl mx-auto px-5 pb-20 w-full flex-1">
        <FilterBar activeFilter={activeFilter} onChange={setActiveFilter} />

        {visibleFeatured.length > 0 && (
          <section id="featured-builds" className="mb-16 scroll-mt-24">
            <div className="mb-6">
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-extrabold tracking-wide bg-gradient-to-r from-emerald-400 to-sky-400 text-slate-950">
                  FEATURED
                </span>
                <h2 className="text-2xl font-bold text-white">Featured builds</h2>
              </div>
              <p className="text-slate-400 text-sm">
                Four live builds covering business portals, 3D game development, local web apps,
                and habit tools.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleFeatured.map((project) => (
                <ProjectCard key={project.id} project={project} variant="featured" />
              ))}
            </div>
          </section>
        )}

        {visibleTools.length > 0 && (
          <section id="tools-and-packs" className="mb-16 scroll-mt-24">
            <div className="mb-6">
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-extrabold tracking-wide bg-gradient-to-r from-cyan-400 to-amber-400 text-slate-950">
                  TOOLS
                </span>
                <h2 className="text-2xl font-bold text-white">Tools, packs &amp; workflows</h2>
              </div>
              <p className="text-slate-400 text-sm">
                The 3D viewer plugin, compressed prop packs, and automated pipelines that power my
                builds and upcoming starter kits.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {visibleTools.map((project) => (
                <ProjectCard key={project.id} project={project} variant="tool" />
              ))}
            </div>
          </section>
        )}

        <ArchiveSection
          onOpenMediaKit={() => {
            setMediaKitIndex(0);
            setMediaKitOpen(true);
          }}
        />
      </main>

      <Footer email={email} mailto={mailto} />

      <MediaKitModal
        isOpen={mediaKitOpen}
        activeIndex={mediaKitIndex}
        onClose={() => setMediaKitOpen(false)}
        onChangeIndex={setMediaKitIndex}
      />
    </>
  );
}
