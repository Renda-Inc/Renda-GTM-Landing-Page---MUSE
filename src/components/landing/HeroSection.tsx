import { useEffect, useRef, useState } from "react";
import heroLifestyle from "@/assets/hero-lifestyle.jpg";
import { useFadeIn } from "@/hooks/use-fade-in";

export default function HeroSection() {
  const { ref, isVisible } = useFadeIn();
  const [progress, setProgress] = useState(0);
  const ticking = useRef(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        const range = window.innerHeight * 0.9 || 1;
        setProgress(Math.min(1, Math.max(0, window.scrollY / range)));
        ticking.current = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const radius = Math.round(progress * 40);
  const frameScale = 1 - progress * 0.035;

  return (
    <section className="relative min-h-screen flex items-end overflow-hidden bg-white">
      {/* Full-bleed lifestyle background that rounds and settles as you scroll into the next section */}
      <div
        className="absolute inset-0 overflow-hidden will-change-transform"
        style={{
          borderRadius: `${radius}px`,
          transform: `scale(${frameScale})`,
        }}
      >
        <img
          src={heroLifestyle}
          alt="Confident young person looking toward the future against a blue sky"
          className="w-full h-full object-cover object-top will-change-transform"
          style={{ transform: `scale(${1 + progress * 0.1})` }}
        />
        {/* Gradient for text readability at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>

      {/* Content overlay - bottom-left aligned */}
      <div
        ref={ref}
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pb-16 md:pb-24 pt-32 w-full"
        style={{ opacity: Math.max(0, 1 - progress * 2.4) }}
      >
        <div
          className={`max-w-3xl transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] text-white">
            Meet the bank
            <br />
            built around
            <br />
            intelligence.
          </h1>

          <p className="mt-6 text-base md:text-lg text-white/80 max-w-lg leading-relaxed">
            Accounts, cards and payments with Alfie inside: an intelligent layer that understands your money, plans with you, and quietly handles the details.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#waitlist"
              className="group inline-flex items-center gap-2 h-14 px-8 rounded-full bg-white text-foreground text-base font-semibold hover:bg-white/90 hover:-translate-y-0.5 transition-all duration-300 shadow-xl"
            >
              Create an account
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 h-14 px-8 rounded-full bg-foreground text-background text-base font-medium hover:bg-foreground hover:-translate-y-0.5 transition-all duration-300"
            >
              Download the App
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
