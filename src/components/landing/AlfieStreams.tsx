import { useState } from "react";

const SF_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "SF Pro", system-ui, "Helvetica Neue", Arial, sans-serif';

type Source = {
  key: string;
  title: string;
  desc: string;
  /* y position inside the 1000x520 desktop canvas */
  y: number;
};

const SOURCES: Source[] = [
  {
    key: "accounts",
    title: "Smart Accounts",
    desc: "SmartSpend and SenseSave, continuously understood.",
    y: 70,
  },
  {
    key: "card",
    title: "Adaptive Card",
    desc: "A card that learns from every purchase you make.",
    y: 190,
  },
  {
    key: "payments",
    title: "Seamless Payments",
    desc: "Renda ID, QR and Interac e-Transfers, all in one place.",
    y: 330,
  },
  {
    key: "savings",
    title: "Personalized Savings",
    desc: "Goals that adapt to your real financial position.",
    y: 450,
  },
];

const ALFIE = { x: 640, y: 260 };
const STREAM_START_X = 245;
const PANEL_X = 736;

const streamPath = (y: number) =>
  `M ${STREAM_START_X} ${y} C 430 ${y}, 505 ${ALFIE.y}, ${ALFIE.x} ${ALFIE.y}`;

const MERGED_PATH = `M ${ALFIE.x} ${ALFIE.y} C 715 ${ALFIE.y}, 740 ${ALFIE.y}, ${PANEL_X} ${ALFIE.y}`;

function AlfieCore({ size = "w-28 h-28 lg:w-32 lg:h-32" }: { size?: string }) {
  return (
    <div className="relative">
      <div className="absolute inset-0 rounded-full blur-2xl bg-[#00F6FF]/30 animate-pulse" />
      <div
        className={`relative ${size} rounded-full flex items-center justify-center text-white border border-white/25`}
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(0,246,255,0.9), rgba(3,72,75,0.95) 62%, rgba(17,17,17,0.95))",
          boxShadow: "0 0 60px rgba(0,246,255,0.28)",
          fontFamily: SF_FONT,
        }}
      >
        <span className="text-xl lg:text-2xl font-semibold tracking-tight">Alfie</span>
      </div>
    </div>
  );
}

function ClarityPanel() {
  const rows = [
    { label: "Spending on track", value: "This month" },
    { label: "Japan trip", value: "68% saved" },
    { label: "Bills covered", value: "Next 30 days" },
  ];
  return (
    <div
      className="rounded-3xl border border-white/20 bg-white/10 backdrop-blur-md px-6 py-6 text-left shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)]"
      style={{ fontFamily: SF_FONT }}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#00F6FF]">
        Total clarity
      </p>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-white">$12,480.32</p>
      <p className="mt-1 text-sm text-white/60 font-medium">Your money, understood.</p>
      <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-sm font-medium text-white whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00F6FF]" />
              {row.label}
            </span>
            <span className="text-sm text-white/50 font-medium whitespace-nowrap">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Merging streams: the four parts of Renda flow as separate streams that
 * converge through Alfie into one clear picture. Many inputs, one system.
 */
export default function AlfieStreams() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="mt-14">
      {/* ── Desktop / tablet ─────────────────────────────────── */}
      <div className="relative hidden md:block w-full max-w-5xl mx-auto aspect-[1000/520]">
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1000 520"
          preserveAspectRatio="none"
          aria-hidden
        >
          {SOURCES.map((s, i) => {
            const d = streamPath(s.y);
            const isOn = active === s.key;
            const dimmed = active !== null && !isOn;
            return (
              <g key={s.key} className="transition-opacity duration-300" opacity={dimmed ? 0.25 : 1}>
                <path
                  d={d}
                  fill="none"
                  stroke="#00F6FF"
                  strokeWidth={isOn ? 10 : 7}
                  strokeOpacity={isOn ? 0.14 : 0.07}
                  vectorEffect="non-scaling-stroke"
                  className="transition-all duration-300"
                />
                <path
                  d={d}
                  fill="none"
                  stroke="#00F6FF"
                  strokeWidth={isOn ? 2.5 : 1.5}
                  strokeOpacity={isOn ? 0.95 : 0.45}
                  vectorEffect="non-scaling-stroke"
                  className="transition-all duration-300"
                />
                {[0, 1].map((n) => (
                  <circle key={n} r={isOn ? 4 : 3} fill="#00F6FF" opacity="0">
                    <animateMotion
                      dur="3.6s"
                      begin={`${i * 0.45 + n * 1.8}s`}
                      repeatCount="indefinite"
                      path={d}
                    />
                    <animate
                      attributeName="opacity"
                      values="0;0.95;0.95;0"
                      keyTimes="0;0.15;0.85;1"
                      dur="3.6s"
                      begin={`${i * 0.45 + n * 1.8}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                ))}
              </g>
            );
          })}

          {/* The merged stream: one flow out of Alfie into total clarity */}
          <path
            d={MERGED_PATH}
            fill="none"
            stroke="#00F6FF"
            strokeWidth={12}
            strokeOpacity={0.12}
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={MERGED_PATH}
            fill="none"
            stroke="#00F6FF"
            strokeWidth={3}
            strokeOpacity={0.9}
            vectorEffect="non-scaling-stroke"
          />
          {[0, 1, 2].map((n) => (
            <circle key={n} r={4} fill="#ffffff" opacity="0">
              <animateMotion dur="1.8s" begin={`${n * 0.6}s`} repeatCount="indefinite" path={MERGED_PATH} />
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                keyTimes="0;0.2;0.8;1"
                dur="1.8s"
                begin={`${n * 0.6}s`}
                repeatCount="indefinite"
              />
            </circle>
          ))}
        </svg>

        {/* Source labels */}
        {SOURCES.map((s) => {
          const isOn = active === s.key;
          return (
            <div
              key={s.key}
              className="absolute left-0 w-[23%] -translate-y-1/2 text-left cursor-default"
              style={{ top: `${(s.y / 520) * 100}%`, fontFamily: SF_FONT }}
              onMouseEnter={() => setActive(s.key)}
              onMouseLeave={() => setActive(null)}
            >
              <p
                className={`text-base lg:text-lg font-semibold tracking-tight transition-colors duration-300 ${
                  isOn ? "text-[#00F6FF]" : "text-white"
                }`}
              >
                {s.title}
              </p>
              <p className="mt-1 text-sm text-white/55 font-medium leading-snug">{s.desc}</p>
            </div>
          );
        })}

        {/* Alfie at the point of convergence */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${(ALFIE.x / 1000) * 100}%`, top: "50%" }}
        >
          <AlfieCore />
        </div>

        {/* One clear picture */}
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[26%]"
        >
          <ClarityPanel />
        </div>
      </div>

      {/* ── Mobile: streams converge downward ────────────────── */}
      <div className="md:hidden">
        <div className="grid grid-cols-2 gap-3 text-left" style={{ fontFamily: SF_FONT }}>
          {SOURCES.map((s) => (
            <div key={s.key} className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3">
              <p className="text-sm font-semibold text-white">{s.title}</p>
              <p className="mt-1 text-[13px] text-white/55 font-medium leading-snug">{s.desc}</p>
            </div>
          ))}
        </div>

        <svg className="mx-auto block h-28 w-full" viewBox="0 0 400 112" preserveAspectRatio="none" aria-hidden>
          {[50, 150, 250, 350].map((x, i) => {
            const d = `M ${x} 0 C ${x} 62, 200 52, 200 112`;
            return (
              <g key={x}>
                <path d={d} fill="none" stroke="#00F6FF" strokeWidth={1.5} strokeOpacity={0.45} vectorEffect="non-scaling-stroke" />
                <circle r={3} fill="#00F6FF" opacity="0">
                  <animateMotion dur="2.4s" begin={`${i * 0.4}s`} repeatCount="indefinite" path={d} />
                  <animate
                    attributeName="opacity"
                    values="0;0.95;0.95;0"
                    keyTimes="0;0.15;0.85;1"
                    dur="2.4s"
                    begin={`${i * 0.4}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            );
          })}
        </svg>

        <div className="flex justify-center">
          <AlfieCore size="w-24 h-24" />
        </div>

        <svg className="mx-auto block h-12 w-2" viewBox="0 0 8 48" aria-hidden>
          <line x1="4" y1="0" x2="4" y2="48" stroke="#00F6FF" strokeWidth={3} strokeOpacity={0.9} />
          <circle r={3.5} fill="#ffffff" opacity="0">
            <animateMotion dur="1.2s" repeatCount="indefinite" path="M 4 0 L 4 48" />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.2;0.8;1" dur="1.2s" repeatCount="indefinite" />
          </circle>
        </svg>

        <ClarityPanel />
      </div>
    </div>
  );
}
