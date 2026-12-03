import { useEffect, useState } from "react";
import oldBranch from "@/assets/old-bank-branch.jpg";
import newTap from "@/assets/new-tap-pay.jpg";
import newUi from "@/assets/new-finance-ui.jpg";

const SF_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "SF Pro", system-ui, "Helvetica Neue", Arial, sans-serif';

type Era = { label: string; src: string; alt: string; caption: string };

const eras: Era[] = [
  {
    label: "Old Banking",
    src: oldBranch,
    alt: "Traditional bank branch",
    caption: "Branches, paper and queues.",
  },
  {
    label: "Digital Banking",
    src: newTap,
    alt: "Paying by phone at a cafe",
    caption: "Banking moved to your phone.",
  },
  {
    label: "Intelligent Banking",
    src: newUi,
    alt: "A clean intelligent finance interface",
    caption: "Now banking thinks ahead, with Alfie inside.",
  },
];

export default function FutureOfBanking() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setStep((s) => (s + 1) % eras.length), 3400);
    return () => clearInterval(id);
  }, [paused]);

  const active = eras[step];

  return (
    <section
      className="relative w-full overflow-hidden py-16 lg:py-24"
      style={{ fontFamily: SF_FONT }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="text-center">
          <div className="relative h-8 mb-6" aria-live="polite">
            {eras.map((era, i) => (
              <span
                key={era.label}
                className={`absolute inset-x-0 top-0 text-[15px] font-semibold tracking-[0.08em] text-brand-orange transition-all duration-700 ease-in-out ${
                  step === i ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                }`}
              >
                {era.label}
              </span>
            ))}
          </div>
          <h2 className="text-4xl lg:text-6xl font-semibold tracking-tight text-black/85 leading-tight">
            The Future of Banking
          </h2>
          <p className="mt-5 text-lg lg:text-xl font-medium text-black/55">
            We&apos;re building what comes next.
          </p>
        </div>

        <div className="relative mt-12 lg:mt-16 overflow-hidden rounded-[2rem] shadow-xl aspect-[4/3] md:aspect-[16/9] bg-black/5">
          {eras.map((era, i) => (
            <img
              key={era.label}
              src={era.src}
              alt={era.alt}
              loading={i === 0 ? "eager" : "lazy"}
              aria-hidden={step !== i}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1400ms] ease-in-out ${
                step === i ? "opacity-100 scale-105" : "opacity-0 scale-100"
              }`}
            />
          ))}

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent p-6 md:p-8 pt-16">
            <p
              key={active.label}
              className="text-white text-lg md:text-2xl font-medium text-center"
            >
              {active.caption}
            </p>
            <div className="mt-5 flex items-center justify-center gap-2" role="tablist" aria-label="Banking eras">
              {eras.map((era, i) => (
                <button
                  key={era.label}
                  type="button"
                  role="tab"
                  aria-selected={step === i}
                  aria-label={era.label}
                  onClick={() => setStep(i)}
                  className={`h-2 rounded-full transition-all duration-700 ${
                    step === i ? "w-10 bg-white" : "w-4 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
