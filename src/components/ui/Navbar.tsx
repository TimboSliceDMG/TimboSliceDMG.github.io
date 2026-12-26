import { GITHUB_PROFILE_URL } from '../../data/portfolio';

interface NavbarProps {
  mailto: string;
}

export function Navbar({ mailto }: NavbarProps) {
  return (
    <nav
      className="w-full border-b border-slate-800/80 bg-[#090c14]/80 backdrop-blur-md sticky top-0 z-20"
      aria-label="Primary"
    >
      <div className="max-w-5xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center font-extrabold text-slate-950 shadow-lg">
            TM
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-100 group-hover:text-amber-300 transition-colors">
            TimboMakes
          </span>
        </a>

        <div className="flex items-center gap-3 sm:gap-5 text-sm font-medium overflow-x-auto">
          <a
            href="#featured-builds"
            className="text-amber-300 hover:text-amber-200 transition-colors whitespace-nowrap"
          >
            Featured
          </a>
          <a
            href="#tools-and-packs"
            className="text-slate-300 hover:text-amber-300 transition-colors whitespace-nowrap"
          >
            Tools &amp; Packs
          </a>
          <a
            href="#early-experiments"
            className="text-slate-300 hover:text-amber-300 transition-colors whitespace-nowrap"
          >
            Archive
          </a>
          <a
            href={mailto}
            className="text-slate-300 hover:text-amber-300 transition-colors whitespace-nowrap"
          >
            Contact
          </a>
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 transition-colors whitespace-nowrap"
          >
            GitHub
          </a>
        </div>
      </div>
    </nav>
  );
}
