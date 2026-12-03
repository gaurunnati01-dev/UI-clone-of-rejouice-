import { useEffect, useRef } from "react";
import gsap from "gsap";

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const MENU_ITEMS = [
  { label: "Home", href: "#top" },
  { label: "Work", href: "#work" },
  { label: "Impact", href: "#impact" },
  { label: "Contact", href: "#contact" },
];

/**
 * Full-screen editorial menu overlay with staggered GSAP link entrance
 * and mix-blend-mode contrast hover states.
 */
export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;

    if (isOpen) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.9 },
          { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 0.65, ease: "power4.inOut" }
        );
        gsap.fromTo(
          linksRef.current.filter(Boolean),
          { yPercent: 80, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            delay: 0.2,
            ease: "power3.out",
          }
        );
      }, overlayRef);

      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        ctx.revert();
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
      className="fixed inset-0 z-40 flex flex-col justify-between bg-[#ff5f38] text-[#0e0e0e] px-5 py-6 sm:px-8 sm:py-8 md:px-12 md:py-9"
    >
      <div className="flex items-center justify-between text-sm md:text-base font-medium">
        <span className="mix-blend-difference text-[#faf9f6]">rejouice®</span>
        <button
          type="button"
          onClick={onClose}
          data-cursor="Close"
          className="cursor-pointer uppercase tracking-widest text-xs md:text-sm hover:opacity-70 transition-opacity"
        >
          Close
        </button>
      </div>

      <nav className="flex flex-col space-y-2 md:space-y-3">
        {MENU_ITEMS.map((item, index) => (
          <div key={item.label} className="overflow-hidden">
            <a
              ref={(el) => {
                linksRef.current[index] = el;
              }}
              href={item.href}
              onClick={onClose}
              className="inline-block text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-medium tracking-[-0.03em] hover:translate-x-4 hover:mix-blend-difference transition-transform duration-300"
            >
              {item.label}
            </a>
          </div>
        ))}
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/20 pt-5 text-xs md:text-sm">
        <span>Interaction &amp; Motion Study — Unnati Gaur</span>
        <a
          href="mailto:gaurunnati01@gmail.com"
          className="underline underline-offset-4"
        >
          gaurunnati01@gmail.com
        </a>
      </div>
    </div>
  );
}
