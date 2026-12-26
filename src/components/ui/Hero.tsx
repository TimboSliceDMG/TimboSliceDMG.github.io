import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { GITHUB_PROFILE_URL, WHAT_I_DO_PILLARS } from '../../data/portfolio';

gsap.registerPlugin(useGSAP);

interface HeroProps {
  email: string | null;
  mailto: string;
}

export function Hero({ email, mailto }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reducedMotion =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) return;

      gsap.from('.hero-reveal', {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    },
    { scope: heroRef }
  );

  return (
    <header ref={heroRef} className="max-w-5xl mx-auto px-5 pt-14 pb-10 w-full">
      <div className="hero-reveal flex flex-wrap items-center gap-2 mb-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/35 text-emerald-300 text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
          Creative Technologist &amp; Rapid Prototyping
        </div>
      </div>

      <h1 className="hero-reveal text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
        Hi, I&apos;m{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400">
          TimboMakes
        </span>
        .
      </h1>

      <p className="hero-reveal text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed mb-7">
        My background spans graphic design, IST and business administration (Penn State World
        Campus), e-commerce, and live media. I do not write code by hand. I direct AI-accelerated
        workflows and 3D pipelines to turn rough ideas and messy no-code setups like AppSheet and
        Google Sheets into working web apps, 3D games, and reusable kits other makers can pick up.
        You get the product, UX, and visual direction shipped fast.
      </p>

      <div className="hero-reveal flex flex-wrap items-center gap-2.5 mb-8">
        <a
          href={mailto}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm transition-colors"
        >
          {email ? `Email ${email}` : 'Email TimboMakes'}
        </a>
        <a
          href="#featured-builds"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 font-semibold text-xs sm:text-sm transition-colors"
        >
          See featured builds
        </a>
        <a
          href="./r3f-glb-studio/"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-200 font-medium text-xs sm:text-sm transition-colors"
        >
          Launch 3D Studio
        </a>
        <a
          href={GITHUB_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-300 font-medium text-xs sm:text-sm transition-colors"
        >
          GitHub Profile
        </a>
      </div>

      <div className="hero-reveal flex flex-wrap items-center gap-2 text-xs">
        <span className="text-slate-400 font-semibold uppercase tracking-wider mr-1">
          What I do:
        </span>
        {WHAT_I_DO_PILLARS.map((pillar) => (
          <span
            key={pillar.label}
            className={`px-3 py-1.5 rounded-md bg-slate-900/90 border border-slate-700/80 font-medium ${pillar.className}`}
          >
            {pillar.label}
          </span>
        ))}
      </div>

      <p id="contact-fallback" className="hero-reveal mt-3 text-xs text-slate-400">
        Need an AppSheet setup turned into a real web app, or a fast prototype to test an idea?
        Reach me at{' '}
        {email ? (
          <a href={mailto} className="text-amber-300 font-medium underline hover:text-amber-200">
            {email}
          </a>
        ) : (
          <span className="text-amber-300 font-medium">TimboMakes [at] proton.me</span>
        )}
        .
      </p>
    </header>
  );
}
