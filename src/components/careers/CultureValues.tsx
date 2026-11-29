import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import team1 from "@/assets/careers/team-1.jpg";
import team2 from "@/assets/careers/team-2.jpg";
import team3 from "@/assets/careers/team-3.jpg";
import team4 from "@/assets/careers/team-4.jpg";
import team5 from "@/assets/careers/team-5.jpg";
import team6 from "@/assets/careers/team-6.jpg";

const values = [
  { title: "Intelligence Over Activity", desc: "We measure impact, not hours. Thoughtful work beats busy work.", image: team1 },
  { title: "Responsibility at Scale", desc: "We build systems that touch people's financial lives. That demands rigor and humility.", image: team2 },
  { title: "Long-Term Over Short-Term", desc: "Short-term hacks create long-term debt; in code, in culture, and in trust.", image: team3 },
  { title: "Ownership Without Ego", desc: "Take full responsibility for your work. The best idea wins, regardless of who proposed it.", image: team4 },
  { title: "Clarity is Kindness", desc: "We communicate with precision and honesty because people deserve to know where they stand.", image: team5 },
  { title: "Inclusion Improves Intelligence", desc: "Diverse perspectives make better products. We actively build a team that reflects the global population we serve.", image: team6 },
];

const ROTATE_MS = 7000;
const RESUME_DELAY_MS = 6000;

export default function CultureValues() {
  const [active, setActive] = useState(0);
  const pausedUntilRef = useRef<number>(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (Date.now() < pausedUntilRef.current) return;
      setActive((i) => (i + 1) % values.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, []);

  const handleSelect = (i: number) => {
    setActive(i);
    pausedUntilRef.current = Date.now() + RESUME_DELAY_MS;
  };

  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-[15px] font-semibold tracking-[0.08em] text-brand-orange mb-4">Culture & Values</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-black/80 hover:text-black transition-colors duration-300 leading-tight">
            What we believe.
          </h2>
          <p className="mt-6 text-base md:text-lg font-medium leading-relaxed text-foreground">
            Our values shape how we work, make decisions, and build for the long run.
          </p>
        </div>

        <div className="mt-14 flex w-full gap-3 h-[520px] lg:h-[640px]">

          {values.map((v, i) => {
            const isActive = i === active;
            return (
              <button
                key={v.title}
                type="button"
                onClick={() => handleSelect(i)}
                aria-label={v.title}
                aria-expanded={isActive}
                className="relative rounded-3xl overflow-hidden transition-all duration-700 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                style={{ flexGrow: isActive ? 6 : 1, flexBasis: 0, minWidth: 0 }}
              >
                {/* Image, always visible */}
                <img
                  src={v.image}
                  alt={v.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                <div
                  className={`absolute inset-0 bg-black transition-opacity duration-700 ${isActive ? "opacity-0" : "opacity-25"}`}
                />

                {/* Active: text on a liquid glass layer at the bottom of the photo */}
                <div
                  className={`absolute inset-x-4 bottom-4 lg:inset-x-6 lg:bottom-6 rounded-[24px] bg-white/55 backdrop-blur-xl ring-1 ring-white/60 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.45)] p-6 lg:p-7 text-left transition-all duration-500 ${isActive ? "opacity-100 translate-y-0 delay-200" : "opacity-0 translate-y-4 pointer-events-none"}`}
                >
                  <h3 className="text-[#111111] text-[22px] md:text-[26px] font-semibold leading-tight tracking-tight">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-black/70 text-[15px] md:text-base font-medium leading-relaxed">
                    {v.desc}
                  </p>
                </div>

                {/* Collapsed: circular glass arrow */}
                <div
                  className={`absolute bottom-5 left-1/2 -translate-x-1/2 transition-opacity duration-500 ${isActive ? "opacity-0 pointer-events-none" : "opacity-100"}`}
                >
                  <span className="flex w-11 h-11 items-center justify-center rounded-full bg-white/30 backdrop-blur-md ring-1 ring-white/50 text-white shadow-[0_10px_25px_-8px_rgba(0,0,0,0.5)]">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom-centered pagination dots */}
        <div className="flex justify-center gap-2 mt-8">
          {values.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleSelect(i)}
              aria-label={`Show value ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === active ? "w-6 h-2 bg-foreground" : "w-2 h-2 bg-black/25"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
