/**
 * Full-bleed video hero matching Rejouice's entry viewport signature.
 * Uses royalty-free Mixkit footage with poster fallback and editorial typography.
 */
export function Hero({ onOpenMenu }: { onOpenMenu?: () => void }) {
  return (
    <section
      data-cursor="Play Reel"
      className="relative h-screen w-full overflow-hidden bg-[#0e0e0e] text-[#faf9f6]"
    >
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-75"
        src="/videos/hero.mp4"
        poster="/images/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-[#0e0e0e]" />

      <div className="relative z-10 flex h-full flex-col justify-between px-6 py-7 md:px-12 md:py-9">
        <header className="flex items-center justify-between text-sm md:text-base font-normal tracking-tight">
          <span>The Venture Agency.</span>
          <button
            type="button"
            onClick={onOpenMenu}
            data-cursor="Menu"
            className="cursor-pointer uppercase tracking-widest text-xs md:text-sm hover:opacity-70 transition-opacity"
          >
            Menu
          </button>
        </header>

        <div className="pb-2 md:pb-6">
          <h1 className="text-[14vw] leading-[0.86] font-medium tracking-[-0.04em] lowercase select-none">
            rejouice
          </h1>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-4 text-xs md:text-sm text-white/80">
            <span>Interaction &amp; Motion Study — Royalty-Free Media</span>
            <span>Scroll to explore ↓</span>
          </div>
        </div>
      </div>
    </section>
  );
}
