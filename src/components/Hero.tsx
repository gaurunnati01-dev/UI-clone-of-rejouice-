import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Full-bleed video hero matching Rejouice's entry viewport signature.
 * Uses royalty-free Mixkit footage with poster fallback, GSAP entrance, and fluid typography.
 */
export function Hero({ onOpenMenu }: { onOpenMenu?: () => void }) {
  const heroRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const metaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { yPercent: 25, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.05, ease: "power4.out", delay: 0.1 }
      );
      gsap.fromTo(
        metaRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, ease: "power3.out", delay: 0.35 }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      data-cursor="Play Reel"
      className="relative min-h-[100dvh] h-[100dvh] w-full overflow-hidden bg-[#0e0e0e] text-[#faf9f6]"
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
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-[#0e0e0e]" />

      <div className="relative z-10 flex h-full flex-col justify-between px-5 py-6 sm:px-8 sm:py-8 md:px-12 md:py-9">
        <header className="flex items-center justify-between text-xs sm:text-sm md:text-base font-normal tracking-tight">
          <span>The Venture Agency.</span>
          <button
            type="button"
            onClick={onOpenMenu}
            data-cursor="Menu"
            className="cursor-pointer uppercase tracking-widest text-xs md:text-sm hover:opacity-70 transition-opacity px-2 py-1"
          >
            Menu
          </button>
        </header>

        <div className="pb-2 md:pb-6">
          <div className="overflow-hidden">
            <h1
              ref={titleRef}
              className="text-[clamp(3.6rem,14.5vw,13.5rem)] leading-[0.86] font-medium tracking-[-0.04em] lowercase select-none"
            >
              rejouice
            </h1>
          </div>
          <div
            ref={metaRef}
            className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-4 text-xs md:text-sm text-white/80"
          >
            <span>Interaction &amp; Motion Study — Royalty-Free Media</span>
            <span>Scroll to explore ↓</span>
          </div>
        </div>
      </div>
    </section>
  );
}
