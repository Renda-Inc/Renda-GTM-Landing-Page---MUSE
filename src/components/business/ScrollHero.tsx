import { useEffect, useRef, useState } from "react";
import businessHero from "@/assets/business-hero.jpg";

const heroMessages = [
  <>
    Business banking,
    <br />
    built differently.
  </>,
  <>
    Your business,
    <br />
    in one financial system.
  </>,
  <>The intelligence behind your business.</>,
];

/**
 * Meta-style hero scroller: the photo backdrop and slide dots stay pinned
 * while the headlines themselves scroll in normal flow over it, one full
 * viewport apart. Each headline rises from the bottom edge, crosses centre,
 * and exits the top at exactly scroll speed. No fade, no easing, no trigger.
 */
export default function ScrollHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const distance = section.offsetHeight - window.innerHeight;
      const nextProgress = distance > 0 ? Math.min(1, Math.max(0, -rect.top / distance)) : 0;
      setProgress(nextProgress);
    };

    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Headline centres sit one viewport apart, so the active dot flips at the
  // midpoint between two headlines, same as Meta's.
  const active = Math.round(progress * (heroMessages.length - 1));

  return (
    <section
      ref={sectionRef}
      className="relative bg-foreground"
      style={{ height: `${heroMessages.length * 100}svh` }}
    >
      {/* Pinned backdrop: photo, gradient and dots hold still for the whole hero */}
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <img
          src={businessHero}
          alt="A business owner working in her studio"
          className="absolute inset-0 h-full w-full object-cover object-center"
          width={1920}
          height={1088}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/25 to-foreground/20" />

        <div className="absolute right-6 top-1/2 z-20 flex -translate-y-1/2 flex-col items-center gap-2 md:right-10" aria-hidden="true">
          {heroMessages.map((_, index) => (
            <span
              key={index}
              className={`w-2 rounded-full transition-all duration-300 ${
                active === index ? "h-6 bg-white" : "h-2 bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Headlines in normal flow over the backdrop, one viewport apart */}
      <h1 className="absolute inset-x-0 top-0 z-10 text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.1] text-white">
        {heroMessages.map((message, index) => (
          <span key={index} className="mx-auto flex h-[100svh] w-full max-w-7xl items-center px-6 md:px-10">
            <span className="block max-w-3xl">{message}</span>
          </span>
        ))}
      </h1>
    </section>
  );
}
