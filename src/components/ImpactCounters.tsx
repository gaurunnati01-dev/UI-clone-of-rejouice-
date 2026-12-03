import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { label: "Signature Interactions Cloned", value: 10, suffix: "" },
  { label: "Target FPS During Scroll Scrub", value: 60, suffix: "fps" },
  { label: "Stock Media Licensing Cost", value: 0, suffix: "$" },
  { label: "Reasoned Engineering Commits", value: 12, suffix: "+" },
];

/**
 * Animates numeric impact metrics using GSAP snap so integers land crisply
 * when scrolled into view rather than jumping abruptly.
 */
export function ImpactCounters() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const numsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      STATS.forEach((stat, index) => {
        const el = numsRef.current[index];
        if (!el) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: stat.value,
          duration: 1.4,
          ease: "power3.out",
          snap: { val: 1 },
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val)}${stat.suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="impact"
      ref={sectionRef}
      className="bg-[#faf9f6] text-[#0e0e0e] px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-black/15 pb-5">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-black/60">
              Engineering Scope
            </p>
            <h2 className="mt-2 text-3xl sm:text-5xl font-normal tracking-tight">
              Built for Motion Precision
            </h2>
          </div>
          <span className="text-xs uppercase tracking-widest text-black/50">
            GSAP Snap Counters
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className="border-t border-black/15 pt-5 space-y-2"
            >
              <span
                ref={(el) => {
                  numsRef.current[idx] = el;
                }}
                className="block text-5xl md:text-6xl font-medium tracking-tight"
              >
                0{stat.suffix}
              </span>
              <p className="text-sm text-black/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
