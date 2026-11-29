import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { values } from "./content";

/* ── Values Accordion (vertical image accordion) ─────────── */
const VALUES_ROTATE_MS = 7000;
const VALUES_RESUME_MS = 6000;

export default function ValuesAccordion() {
  const [active, setActive] = useState(0);
  const pausedUntilRef = useRef<number>(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (Date.now() < pausedUntilRef.current) return;
      setActive((i) => (i + 1) % values.length);
    }, VALUES_ROTATE_MS);
    return () => window.clearInterval(id);
  }, []);

  const handleSelect = (i: number) => {
    setActive(i);
    pausedUntilRef.current = Date.now() + VALUES_RESUME_MS;
  };

  return (
    <>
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
              <img
                src={v.image}
                alt={v.title}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              <div className={`absolute inset-0 bg-black transition-opacity duration-700 ${isActive ? "opacity-0" : "opacity-25"}`} />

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
    </>
  );
}

