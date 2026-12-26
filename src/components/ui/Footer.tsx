interface FooterProps {
  email: string | null;
  mailto: string;
}

export function Footer({ email, mailto }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 py-6 text-xs text-slate-400">
      <div className="max-w-5xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span>&copy; {year} TimboMakes | Creative Technologist &amp; Rapid Prototyping</span>
        <a
          href={mailto}
          className="text-amber-300 hover:text-amber-200 font-medium transition-colors"
        >
          {email ?? 'TimboMakes [at] proton.me'}
        </a>
      </div>
    </footer>
  );
}
