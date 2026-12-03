# REJOUICE® — Interaction & Motion Clone

**Live Demo:** [https://rejouice-six.vercel.app](https://rejouice-six.vercel.app)

This project is an engineering rebuild of the signature motion and editorial interaction language of [rejouice.com](https://rejouice.com/) (originally created by Studio Freight). Instead of copying proprietary brand media, the repository focuses strictly on reproducing Rejouice's core scroll choreography, cursor physics, and typography scale from scratch using free, MIT/open-source libraries. Each interaction was built and committed atomically with reasoning-driven commit history to document architectural trade-offs and payload optimizations.

## Stack

- **Vite:** `^6.1.0` (`6.4.6` resolved)
- **React / React DOM:** `^19.0.0`
- **TypeScript:** `^5.7.3` (strict mode enabled)
- **Tailwind CSS:** `^4.1.0` (`@tailwindcss/vite`)
- **GSAP + ScrollTrigger:** `^3.12.7`
- **Lenis:** `^1.2.3`
- **SplitType:** `^0.3.4`

## Interactions Cloned

1. **Full-bleed video hero** — `<video autoPlay muted loop playsInline preload="metadata">` with a poster image fallback and responsive editorial display headline.
2. **Custom cursor** — Circular `requestAnimationFrame`-interpolated blob with `mix-blend-mode: difference` that scales dynamically and displays contextual labels on hover.
3. **Smooth scroll** — Inertial wheel easing powered by Lenis synchronized directly to `gsap.ticker` and `ScrollTrigger.update`.
4. **Text reveal on scroll** — `SplitType` splits editorial headlines into overflow-masked words staggered upward via GSAP ScrollTrigger.
5. **Marquee horizontal text** — Infinite duplicated track driven by `gsap.ticker` whose scroll direction reverses dynamically based on vertical scroll direction.
6. **Curtain reveals** — `clip-path: inset(...)` scroll-scrubbed transitions in `CurtainReveal` so sections unfold like physical layers.
7. **Horizontal-scroll project section** — GSAP ScrollTrigger pins the project showcase container and translates the horizontal card track across vertical scroll travel.
8. **Menu overlay** — Full-screen `#ff5f38` overlay triggered from the hero header with staggered GSAP link reveals and `mix-blend-difference` hover states.
9. **Numeric impact counters** — Impact numbers tween cleanly from `0` to target integers using GSAP `snap: { val: 1 }` on scroll entry.
10. **Editorial footer** — Full-bleed monumental lowercase wordmark paired with direct email and social links.

## Assets

UI/interaction design cloned from rejouice.com (Studio Freight) for portfolio/learning purposes. Original site media replaced with royalty-free substitutes — this clone replicates interaction design, not original media. Video: Mixkit (`https://assets.mixkit.co/videos/31497/31497-360.mp4`, downsized from 720p to 1.09 MB for mobile payload efficiency). Images: Unsplash via Picsum (`IDs 24, 25, 26, 27, 28` photographed by Alejandro Escamilla, Vadim Sherbakov, Yoni Kaplan-Nadel, and Jerry Adney).

## What This Clone Does NOT Do

- **No WebGL shader passes or 3D reel distortions** — Video and image surfaces rely on CSS transforms and `clip-path` rather than custom Three.js/GLSL shaders.
- **Mobile gesture ergonomics are simplified** — The pinned horizontal scroll section translates smoothly on desktop wheel/trackpad, while small mobile viewports are not tuned for native horizontal swipe snapping.
- **No CMS backing** — Project entries in `src/components/HorizontalProjects.tsx` are statically typed in TypeScript rather than fetched from a headless CMS.

## Run Locally

```bash
git clone https://github.com/gaurunnati01-dev/UI-clone-of-rejouice-.git && cd UI-clone-of-rejouice-
npm install
npm run dev
```
