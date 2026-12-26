import { EARLY_EXPERIMENTS, MEDIA_KIT_ITEMS } from '../../data/portfolio';

interface ArchiveSectionProps {
  onOpenMediaKit: () => void;
}

export function ArchiveSection({ onOpenMediaKit }: ArchiveSectionProps) {
  return (
    <section id="early-experiments" className="scroll-mt-24">
      <details className="archive-panel rounded-2xl border border-slate-800/90 bg-slate-950/55 overflow-hidden">
        <summary className="flex items-center justify-between gap-4 px-6 py-4 cursor-pointer hover:bg-slate-900/60 transition-colors">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-slate-800 text-slate-300 border border-slate-700">
              Archive
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-100">
                Early experiments &amp; build log (V1 / V2 archive)
              </h2>
              <p className="text-xs text-slate-400">
                Where the current projects started before moving into Featured and Tools.
              </p>
            </div>
          </div>
          <span className="archive-chevron text-slate-400 font-mono text-sm shrink-0">&gt;</span>
        </summary>

        <div className="px-6 pb-6 pt-2 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {EARLY_EXPERIMENTS.map((item) => (
            <div
              key={item.id}
              className="rounded-xl bg-slate-900/75 border border-slate-800 p-4 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-sm font-bold text-white mb-1">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-3">{item.description}</p>
              </div>
              <div className="flex gap-2 text-xs font-semibold">
                {item.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      link.primary
                        ? 'text-amber-300 hover:text-amber-200'
                        : 'text-slate-400 hover:text-slate-200'
                    }
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}

          <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-4 flex flex-col justify-between sm:col-span-2 lg:col-span-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-white mb-1">
                  Media Kit Output Viewer (Kaizen Garden V2)
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Sample promo outputs generated from OBS captures and browser screenshots: YouTube
                  hero, Twitch screen, Instagram post, and 2x Retina 3D stills.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenMediaKit}
                className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 text-xs font-semibold transition-colors cursor-pointer shrink-0"
              >
                Open Gallery ({MEDIA_KIT_ITEMS.length} Assets)
              </button>
            </div>
          </div>
        </div>
      </details>
    </section>
  );
}
