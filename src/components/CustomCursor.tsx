import { useEffect, useRef, useState } from "react";

/**
 * Circular rAF-interpolated cursor blob with mix-blend-mode: difference.
 * Scales dynamically over links, buttons, and [data-cursor] regions.
 */
export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string>("");
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { x: target.x, y: target.y };
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };

    const onOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest(
        "a, button, [data-cursor]"
      ) as HTMLElement | null;
      if (el) {
        setIsActive(true);
        setLabel(el.dataset.cursor || "");
      } else {
        setIsActive(false);
        setLabel("");
      }
    };

    const animate = () => {
      current.x += (target.x - current.x) * 0.16;
      current.y += (target.y - current.y) * 0.16;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-50 hidden md:flex items-center justify-center rounded-full bg-[#faf9f6] text-[#0e0e0e] mix-blend-difference transition-[width,height] duration-300 ease-out ${
        isActive ? (label ? "h-24 w-24" : "h-12 w-12") : "h-5 w-5"
      }`}
    >
      {label ? (
        <span className="text-[11px] font-medium uppercase tracking-widest">
          {label}
        </span>
      ) : null}
    </div>
  );
}
