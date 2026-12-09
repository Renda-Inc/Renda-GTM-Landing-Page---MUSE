import { useState } from "react";
import { ArrowLeftRight, CreditCard, Landmark, PiggyBank } from "lucide-react";

const SF_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "SF Pro", system-ui, "Helvetica Neue", Arial, sans-serif';

type Satellite = {
  key: string;
  title: string;
  desc: string;
  icon: typeof Landmark;
  ring: "inner" | "outer";
  /* percentage position on its ring wrapper */
  x: number;
  y: number;
};

const SATELLITES: Satellite[] = [
  {
    key: "accounts",
    title: "Smart Accounts",
    desc: "SmartSpend and SenseSave, continuously understood by Alfie.",
    icon: Landmark,
    ring: "inner",
    x: 14.6,
    y: 14.6,
  },
  {
    key: "savings",
    title: "Personalized Savings",
    desc: "Goals that adapt to your real financial position.",
    icon: PiggyBank,
    ring: "inner",
    x: 85.4,
    y: 85.4,
  },
  {
    key: "card",
    title: "Adaptive Card",
    desc: "A card that learns from every purchase you make.",
    icon: CreditCard,
    ring: "outer",
    x: 85.4,
    y: 14.6,
  },
  {
    key: "payments",
    title: "Seamless Payments",
    desc: "Renda ID, QR and Interac e-Transfers, all in one place.",
    icon: ArrowLeftRight,
    ring: "outer",
    x: 14.6,
    y: 85.4,
  },
];

/**
 * The orbit: everything Renda revolves around Alfie. Two rings turning in
 * opposite directions, labels kept upright, hover or tap to inspect.
 */
export default function AlfieOrbit() {
  const [active, setActive] = useState<string | null>(null);
  const activeSat = SATELLITES.find((s) => s.key === active);

  const renderRing = (ring: "inner" | "outer") => {
    const isInner = ring === "inner";
    return (
      <div
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${
          isInner ? "h-[52%] w-[52%]" : "h-[88%] w-[88%]"
        }`}
        aria-hidden={false}
      >
        {/* Ring track */}
        <div
          className={`absolute inset-0 rounded-full border border-dashed ${
            isInner ? "border-[#00F6FF]/25" : "border-white/15"
          }`}
        />
        {/* Rotating carrier */}
        <div className={`absolute inset-0 ${isInner ? "alfie-orbit-cw" : "alfie-orbit-ccw"}`}>
          {SATELLITES.filter((s) => s.ring === ring).map((s) => {
            const Icon = s.icon;
            const isOn = active === s.key;
            return (
              <div
                key={s.key}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
              >
                <div className={isInner ? "alfie-orbit-ccw" : "alfie-orbit-cw"}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(s.key)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(s.key)}
                    onBlur={() => setActive(null)}
                    onClick={() => setActive(isOn ? null : s.key)}
                    className={`flex items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2.5 backdrop-blur-md transition-all duration-300 md:px-5 md:py-3 ${
                      isOn
                        ? "scale-110 border-[#00F6FF]/70 bg-white/15 shadow-[0_18px_45px_-15px_rgba(0,0,0,0.7)]"
                        : "border-white/20 bg-white/10"
                    }`}
                    style={{ fontFamily: SF_FONT }}
                  >
                    <Icon className={`h-4 w-4 ${isOn ? "text-[#00F6FF]" : "text-white/80"}`} />
                    <span className="text-[13px] font-semibold text-white md:text-sm">{s.title}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="mt-10" style={{ fontFamily: SF_FONT }}>
      <style>{`
        @keyframes alfie-orbit-cw { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes alfie-orbit-ccw { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }
        .alfie-orbit-cw { animation: alfie-orbit-cw 70s linear infinite; }
        .alfie-orbit-ccw { animation: alfie-orbit-ccw 70s linear infinite; }
        .alfie-orbit-stage:hover .alfie-orbit-cw,
        .alfie-orbit-stage:hover .alfie-orbit-ccw { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .alfie-orbit-cw, .alfie-orbit-ccw { animation: none; }
        }
      `}</style>

      <div className="alfie-orbit-stage relative mx-auto aspect-square w-full max-w-[640px]">
        {/* Ambient glow */}
        <div className="absolute left-1/2 top-1/2 h-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00F6FF]/10 blur-3xl" aria-hidden />

        {renderRing("outer")}
        {renderRing("inner")}

        {/* Alfie at the centre */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="absolute inset-0 animate-pulse rounded-full bg-[#00F6FF]/30 blur-2xl" />
            <div
              className="relative flex h-28 w-28 items-center justify-center rounded-full border border-white/25 text-white md:h-36 md:w-36"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, rgba(0,246,255,0.9), rgba(3,72,75,0.95) 62%, rgba(17,17,17,0.95))",
                boxShadow: "0 0 70px rgba(0,246,255,0.3)",
              }}
            >
              <span className="text-2xl font-semibold tracking-tight md:text-3xl">Alfie</span>
            </div>
          </div>
        </div>
      </div>

      {/* Inspector line */}
      <div className="mx-auto mt-2 flex h-16 max-w-md items-start justify-center text-center">
        {activeSat ? (
          <p className="text-base font-medium leading-relaxed text-white/80">
            <span className="font-semibold text-white">{activeSat.title}. </span>
            {activeSat.desc}
          </p>
        ) : (
          <p className="text-base font-medium leading-relaxed text-white/50">
            Everything Renda, revolving around Alfie. Hover or tap a part of the system.
          </p>
        )}
      </div>
    </div>
  );
}
