import { useEffect, useState } from "react";
import oldBranch from "@/assets/old-bank-branch.jpg";
import newTap from "@/assets/new-tap-pay.jpg";
import newUi from "@/assets/new-finance-ui.jpg";

const SF_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "SF Pro", system-ui, "Helvetica Neue", Arial, sans-serif';

type Era = { label: string; src: string; alt: string; caption: string; year: string };

const eras: Era[] = [
  {
    label: "Old Banking",
    src: oldBranch,
    alt: "Traditional bank branch",
    caption: "Branches, paper and queues. You went to the bank, on its hours.",
    year: "Then",
  },
  {
    label: "Digital Banking",
    src: newTap,
    alt: "Paying by phone at a cafe",
    caption: "Banking moved to your phone. Faster, but still waiting on you to ask.",
    year: "Next",
  },
  {
    label: "Intelligent Banking",
    src: newUi,
    alt: "A clean intelligent finance interface",
    caption: "Now banking thinks ahead, with Alfie inside. This is the one we are building.",
    year: "Now",
  },
];

export default function FutureOfBanking() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setStep((s) => (s + 1) % eras.length), 3600);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section
      className="relative w-full overflow-hidden py-16 lg:py-24"
      style={{ fontFamily: SF_FONT }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="text-center">
          <p className="text-[15px] font-semibold tracking-[0.08em] text-brand-orange mb-6">
            Then, next, now
          </p>
          <h2 className="text-4xl lg:text-6xl font-semibold tracking-tight text-black/85 leading-tight">
            The Future of Banking
          </h2>
          <p className="mt-5 text-lg lg:text-xl font-medium text-black/55">
            We&apos;re building what comes next.
          </p>
        </div>

        {/* Design 3: three era panels, the active one expands */}
        <div className="mt-12 lg:mt-16 flex flex-col md:flex-row gap-3 md:h-[560px]">
          {eras.map((era, i) => {
            const isActive = step === i;
            return (
              <button
                key={era.label}
                type="button"
                onClick={() => setStep(i)}
                onMouseEnter={() => setStep(i)}
                aria-pressed={isActive}
                aria-label={era.label}
                className={`group relative overflow-hidden rounded-[1.75rem] text-left shadow-sm transition-all duration-[1100ms] ease-in-out h-[240px] md:h-auto ${
                  isActive ? "md:flex-[3.4] flex-none" : "md:flex-[1] flex-none"
                }`}
              >
                <img
                  src={era.src}
                  alt={era.alt}
                  loading={i === 0 ? "eager" : "lazy"}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1100ms] ease-in-out ${
                    isActive ? "grayscale-0 scale-105" : "grayscale scale-100"
                  }`}
                />
                <div
                  className={`absolute inset-0 transition-colors duration-[1100ms] ${
                    isActive
                      ? "bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                      : "bg-black/35"
                  }`}
                />

                {/* Collapsed label, vertical on desktop */}
                <span
                  className={`absolute left-5 top-5 text-white/90 text-sm font-semibold tracking-[0.08em] transition-opacity duration-500 hidden md:block ${
                    isActive ? "opacity-0" : "opacity-100 [writing-mode:vertical-rl]"
                  }`}
                >
                  {era.label}
                </span>
                <span
                  className={`absolute left-5 top-5 text-white/90 text-sm font-semibold tracking-[0.08em] transition-opacity duration-500 md:hidden ${
                    isActive ? "opacity-0" : "opacity-100"
                  }`}
                >
                  {era.label}
                </span>

                {/* Active content */}
                <span
                  className={`absolute inset-x-0 bottom-0 p-6 md:p-8 transition-all duration-700 ${
                    isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
                  }`}
                >
                  <span className="block text-[13px] font-semibold tracking-[0.14em] text-white/70 uppercase">
                    {era.year}
                  </span>
                  <span className="block mt-2 text-2xl md:text-3xl font-semibold text-white">
                    {era.label}
                  </span>
                  <span className="block mt-2 max-w-md text-base md:text-lg font-medium text-white/85">
                    {era.caption}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2" aria-label="Banking eras">
          {eras.map((era, i) => (
            <button
              key={era.label}
              type="button"
              aria-label={era.label}
              aria-pressed={step === i}
              onClick={() => setStep(i)}
              className={`h-2 rounded-full transition-all duration-700 ${
                step === i ? "w-10 bg-black/70" : "w-4 bg-black/20 hover:bg-black/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
