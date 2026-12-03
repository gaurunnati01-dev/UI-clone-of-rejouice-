import { useLenisScroll } from "./hooks/useLenis";
import { CustomCursor } from "./components/CustomCursor";
import { Hero } from "./components/Hero";

export default function App() {
  useLenisScroll();

  return (
    <div className="min-h-screen bg-[#0e0e0e] text-[#faf9f6]">
      <CustomCursor />
      <Hero />
    </div>
  );
}
