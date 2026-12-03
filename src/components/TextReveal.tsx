import { useEffect, useRef } from "react";
import SplitType from "split-type";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
  eyebrow: string;
  headline: string;
  subline?: string;
}

/**
 * Splits editorial headlines into masked words/lines with SplitType (MIT/free)
 * and staggers them upward via GSAP ScrollTrigger on scroll-into-view.
 */
export function TextReveal({ eyebrow, headline, subline }: TextRevealProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const textRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (!textRef.current || !sectionRef.current) return;

    let split: SplitType | null = null;
    let ctx: gsap.Context | null = null;
    let cancelled = false;

    const init = () => {
      if (cancelled || !textRef.current || !sectionRef.current) return;
      split = new SplitType(textRef.current, { types: "lines,words" });
      const words = split.words || [];

      words.forEach((word) => {
        const wrapper = document.createElement("span");
        wrapper.style.display = "inline-block";
        wrapper.style.overflow = "hidden";
        wrapper.style.verticalAlign = "top";
        word.parentNode?.insertBefore(wrapper, word);
        wrapper.appendChild(word);
      });

      ctx = gsap.context(() => {
        gsap.from(words, {
          yPercent: 115,
          opacity: 0,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.032,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });
      }, sectionRef);

      ScrollTrigger.refresh();
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(init);
    } else {
      init();
    }

    return () => {
      cancelled = true;
      ctx?.revert();
      split?.revert();
    };
  }, [headline]);

  return (
    <section
      ref={sectionRef}
      className="bg-[#faf9f6] text-[#0e0e0e] px-5 py-16 sm:px-8 sm:py-24 md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-black/15 pb-4 text-xs md:text-sm uppercase tracking-wider text-black/60">
          <span>{eyebrow}</span>
          {subline ? <span>{subline}</span> : null}
        </div>
        <h2
          ref={textRef}
          className="text-[clamp(1.75rem,4.6vw,4.5rem)] font-normal leading-[1.08] tracking-[-0.025em]"
        >
          {headline}
        </h2>
      </div>
    </section>
  );
}
