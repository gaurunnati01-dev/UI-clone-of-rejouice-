import { useLenisScroll } from "./hooks/useLenis";
import { CustomCursor } from "./components/CustomCursor";

export default function App() {
  useLenisScroll();

  return (
    <div className="min-h-screen bg-[#0e0e0e] text-[#faf9f6]">
      <CustomCursor />
      <main className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-3xl text-center space-y-4">
          <p className="text-xs uppercase tracking-[0.25em] text-[#ff5f38]">
            Interaction Study — Cursor &amp; Smooth Scroll
          </p>
          <h1 className="text-5xl md:text-7xl font-medium tracking-tight">
            rejouice®
          </h1>
        </div>
      </main>
    </div>
  );
}
