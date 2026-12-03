import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: "01",
    title: "Vanguard Mobility",
    discipline: "Product Platform · 2025",
    image: "/images/work-1.jpg",
    summary: "Editorial commerce and spatial hardware configurator.",
  },
  {
    id: "02",
    title: "Kestrel Systems",
    discipline: "Brand Architecture · 2025",
    image: "/images/work-2.jpg",
    summary: "Zero-latency industrial design language and interactive launch.",
  },
  {
    id: "03",
    title: "Solstice Energy",
    discipline: "Digital Experience · 2024",
    image: "/images/work-3.jpg",
    summary: "Grid telemetry storytelling driven by scroll choreography.",
  },
  {
    id: "04",
    title: "Atelier Monolith",
    discipline: "Spatial Commerce · 2024",
    image: "/images/work-4.jpg",
    summary: "High-contrast flagship lookbook engineered for tactile scroll.",
  },
];

/**
 * Pins the project showcase section and translates a horizontal card track
 * proportional to vertical scroll distance via GSAP ScrollTrigger across all viewports.
 */
export function HorizontalProjects() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const getTravel = () =>
        Math.max(0, track.scrollWidth - section.clientWidth + 48);

      gsap.to(track, {
        x: () => -getTravel(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          end: () => `+=${Math.max(600, getTravel())}`,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0e0e0e] text-[#faf9f6] py-16 sm:py-20 md:py-24"
    >
      <div className="px-5 sm:px-8 md:px-12 mb-8 sm:mb-10 flex items-end justify-between border-b border-white/15 pb-5">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#ff5f38]">
            Selected Work
          </p>
          <h2 className="mt-2 text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight">
            Transforming Visions into Brands
          </h2>
        </div>
        <span className="hidden sm:inline text-xs uppercase tracking-widest text-white/50">
          Pinned Horizontal Track →
        </span>
      </div>

      <div
        ref={trackRef}
        className="flex gap-5 sm:gap-8 md:gap-10 px-5 sm:px-8 md:px-12 w-max will-change-transform"
      >
        {PROJECTS.map((item) => (
          <article
            key={item.id}
            data-cursor="View"
            className="group w-[82vw] sm:w-[60vw] md:w-[44vw] lg:w-[34vw] shrink-0"
          >
            <div className="relative aspect-[16/11] overflow-hidden rounded-xl bg-neutral-900 border border-white/10">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <span className="absolute top-3 left-3 sm:top-4 sm:left-4 text-xs font-mono tracking-widest text-white/80">
                {item.id}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg sm:text-xl md:text-2xl font-medium tracking-tight">
                {item.title}
              </h3>
              <span className="text-xs text-white/55">{item.discipline}</span>
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-white/70">{item.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
