import { useLenisScroll } from "./hooks/useLenis";
import { CustomCursor } from "./components/CustomCursor";
import { Hero } from "./components/Hero";
import { TextReveal } from "./components/TextReveal";

export default function App() {
  useLenisScroll();

  return (
    <div className="min-h-screen bg-[#0e0e0e] text-[#faf9f6]">
      <CustomCursor />
      <Hero />
      <TextReveal
        eyebrow="Tomorrow's Brands, Today™"
        subline="Paris & San Diego"
        headline="We are a digital brand accelerator. We design and build market-defining digital products through precision motion, editorial typography, and interactive engineering."
      />
    </div>
  );
}
