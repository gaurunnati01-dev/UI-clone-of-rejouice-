/**
 * Large editorial footer matching Rejouice's monumental brand wordmark and contact strip.
 */
export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#0e0e0e] text-[#faf9f6] px-6 pt-20 pb-8 md:px-12 md:pt-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-white/50">
              Relax. We&apos;ve got you.
            </p>
            <a
              href="mailto:gaurunnati01@gmail.com"
              className="inline-block text-2xl sm:text-4xl font-normal tracking-tight hover:text-[#ff5f38] transition-colors"
            >
              gaurunnati01@gmail.com ↗
            </a>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-white/75">
            <a
              href="https://github.com/gaurunnati01-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/unnatigaur01-developer"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/decodedbyunnati/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6">
          <div className="text-[14vw] leading-[0.86] font-medium tracking-[-0.04em] lowercase select-none text-center md:text-left">
            rejouice
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-white/45">
            <span>
              UI/interaction clone study by Unnati Gaur — royalty-free placeholder media.
            </span>
            <span>MIT License · No original Studio Freight assets used</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
