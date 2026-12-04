import { useEffect, useState } from "react";
import oldBranch from "@/assets/old-bank-branch.jpg";
import newTap from "@/assets/new-tap-pay.jpg";
import newUi from "@/assets/new-finance-ui.jpg";

const SF_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "SF Pro", system-ui, "Helvetica Neue", Arial, sans-serif';

type Era = { label: string; src: string; alt: string; caption: string; num: string };

const eras: Era[] = [
  {
    label: "Old Banking",
    src: oldBranch,
    alt: "Traditional bank branch",
    caption: "Branches, paper and queues. You went to the bank, on its hours, and waited your turn.",
    num: "01",
  },
  {
    label: "Digital Banking",
    src: newTap,
    alt: "Paying by phone at a cafe",
    caption: "Banking moved to your phone. Faster and always open, but still waiting on you to ask.",
    num: "02",
  },
  {
    label: "Intelligent Banking",
    src: newUi,
    alt: "A clean intelligent finance interface",
    caption: "Now banking thinks ahead, with Alfie inside. This is the one we are building.",
    num: "03",
  },
];

const CYCLE_MS = 3800;

export default function FutureOfBanking() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setStep((s) => (s + 1) % eras.length), CYCLE_MS);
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
        <p className="text-[15px] font-semibold tracking-[0.08em] text-brand-orange">
          The Future of Banking
        </p>
        <h2 className="mt-4 text-4xl lg:text-5xl font-semibold tracking-tight text-black/85 leading-tight max-w-xl">
          We&apos;re building what comes next.
        </h2>

        {/* Design 4: era list on the left, photo frame on the right */}
        <div className="mt-12 lg:mt-16 grid gap-10 md:grid-cols-[1fr_1.35fr] md:gap-14 items-start">
          <div className="order-2 md:order-1 flex flex-col divide-y divide-black/10 border-t border-b border-black/10 md:border-b-0">
            {eras.map((era, i) => {
              const isActive = step === i;
              return (
                <button
                  key={era.label}
                  type="button"
                  onClick={() => setStep(i)}
                  aria-pressed={isActive}
                  className="relative text-left py-6 md:py-7 pl-5 pr-2 group"
                >
                  <span
                    className={`absolute left-0 top-0 h-full w-[3px] bg-brand-orange transition-all duration-700 ${
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-40"
                    }`}
                  />
                  <span className="flex items-baseline gap-4">
                    <span
                      className={`text-sm font-semibold transition-colors duration-500 ${
                        isActive ? "text-brand-orange" : "text-black/35"
                      }`}
                    >
                      {era.num}
                    </span>
                    <span
                      className={`text-2xl md:text-[28px] font-semibold tracking-tight transition-colors duration-500 ${
                        isActive ? "text-black/85" : "text-black/40 group-hover:text-black/60"
                      }`}
                    >
                      {era.label}
                    </span>
                  </span>
                  <span
                    className={`block mt-3 ml-9 max-w-sm text-base font-medium leading-relaxed transition-all duration-700 ${
                      isActive ? "text-black/55 opacity-100" : "text-black/40 opacity-60"
                    }`}
                  >
                    {era.caption}
                  </span>
                  {/* Progress line for the active era */}
                  <span className="block mt-4 ml-9 h-[3px] rounded-full bg-black/10 overflow-hidden max-w-sm">
                    {isActive && !paused && (
                      <span
                        key={step}
                        className="block h-full bg-brand-orange origin-left"
                        style={{ animation: `fob-progress ${CYCLE_MS}ms linear forwards` }}
                      />
                    )}
                    {isActive && paused && <span className="block h-full w-full bg-brand-orange" />}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="order-1 md:order-2 relative overflow-hidden rounded-[2rem] shadow-xl aspect-[4/3] bg-black/5 md:sticky md:top-28">
            {eras.map((era, i) => (
              <img
                key={era.label}
                src={era.src}
                alt={era.alt}
                loading={i === 0 ? "eager" : "lazy"}
                aria-hidden={step !== i}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1200ms] ease-in-out ${
                  step === i ? "opacity-100 scale-105" : "opacity-0 scale-100"
                }`}
              />
            ))}
            <span className="absolute left-5 top-5 inline-flex items-center rounded-full bg-white/85 backdrop-blur px-4 py-2 text-[13px] font-semibold tracking-[0.08em] text-black/75">
              {eras[step].num} / 03 &nbsp;·&nbsp; {eras[step].label}
            </span>
          </div>
        </div>
      </div>

      <style>{`@keyframes fob-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>
    </section>
  );
}
