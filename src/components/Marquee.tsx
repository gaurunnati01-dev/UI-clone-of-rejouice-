import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_PHRASES = [
  "Strategy & Venture Design",
  "Editorial Motion Systems",
  "Fullstack Product Craft",
  "Brand Acceleration",
];

/**
 * Infinite horizontal marquee with duplicated tracks whose direction reverses
 * dynamically based on vertical scroll velocity using GSAP ScrollTrigger.
 */
export function Marquee() {
  const containerRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current || !trackRef.current) return;

    let direction = -1;
    let xPercent = 0;

    const ticker = (_time: number, deltaTime: number) => {
      const speed = (deltaTime / 1000) * 8;
      xPercent += speed * direction;
      if (xPercent <= -50) xPercent = 0;
      if (xPercent > 0) xPercent = -50;
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${xPercent}%, 0, 0)`;
      }
    };

    gsap.ticker.add(ticker);

    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const scrollDir = self.direction === 1 ? -1 : 1;
        if (scrollDir !== direction) {
          direction = scrollDir;
        }
      },
    });

    return () => {
      gsap.ticker.remove(ticker);
      st.kill();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="overflow-hidden border-y border-white/10 bg-[#0e0e0e] py-10 md:py-14 select-none"
    >
      <div
        ref={trackRef}
        className="flex w-max whitespace-nowrap will-change-transform"
      >
        {[0, 1].map((dupIdx) => (
          <div key={dupIdx} className="flex items-center gap-12 pr-12">
            {MARQUEE_PHRASES.map((phrase) => (
              <span
                key={`${dupIdx}-${phrase}`}
                className="flex items-center gap-12 text-4xl sm:text-6xl md:text-7xl font-medium tracking-tight text-[#faf9f6]"
              >
                <span>{phrase}</span>
                <span className="h-3 w-3 rounded-full bg-[#ff5f38]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
