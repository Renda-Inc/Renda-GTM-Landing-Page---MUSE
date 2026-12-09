import { useEffect, useRef, useState } from "react";
import { ArrowDownLeft, CheckCircle2, CreditCard, Sparkles, Target } from "lucide-react";

const SF_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "SF Pro", system-ui, "Helvetica Neue", Arial, sans-serif';

type FeedEvent = {
  key: string;
  icon: typeof CreditCard;
  title: string;
  detail: string;
  amount?: string;
  tag: string;
  time: string;
  alfie?: boolean;
  progress?: number;
};

/**
 * One connected feed: each event visibly triggers the next, so the
 * connection between card, payments, savings and Alfie is proven by a
 * story instead of a diagram.
 */
const EVENTS: FeedEvent[] = [
  {
    key: "card",
    icon: CreditCard,
    title: "Groceries at Loblaws",
    detail: "Paid with your Adaptive Card",
    amount: "-$86.40",
    tag: "Adaptive Card",
    time: "9:41 AM",
  },
  {
    key: "insight",
    icon: Sparkles,
    title: "Alfie noticed",
    detail: "That was $22 under your usual grocery spend, so the difference moved to your Japan trip.",
    amount: "+$22.00",
    tag: "SenseSave",
    time: "9:41 AM",
    alfie: true,
  },
  {
    key: "renpay",
    icon: ArrowDownLeft,
    title: "Maya sent you $25",
    detail: "Marked as repayment",
    amount: "+$25.00",
    tag: "RenPay",
    time: "10:03 AM",
  },
  {
    key: "goal",
    icon: Target,
    title: "Alfie applied it for you",
    detail: "Maya's $25 went straight to your Japan trip goal.",
    tag: "Japan trip",
    time: "10:03 AM",
    alfie: true,
    progress: 68,
  },
  {
    key: "clarity",
    icon: CheckCircle2,
    title: "Total clarity",
    detail: "Bills covered for the next 30 days. Spending on track this month.",
    tag: "Smart Accounts",
    time: "Now",
    alfie: true,
  },
];

export default function AlfieFeed() {
  const panelRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-14" style={{ fontFamily: SF_FONT }}>
      <style>{`
        @keyframes alfie-feed-pulse {
          0% { top: 0; opacity: 0; }
          8% { opacity: 1; }
          92% { opacity: 1; }
          100% { top: calc(100% - 8px); opacity: 0; }
        }
        .alfie-feed-pulse { animation: alfie-feed-pulse 7s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .alfie-feed-pulse { animation: none; opacity: 0; }
        }
      `}</style>

      <div
        ref={panelRef}
        className="relative mx-auto w-full max-w-3xl overflow-hidden rounded-[2rem] border border-white/15 bg-white/5 text-left shadow-[0_32px_80px_-32px_rgba(0,0,0,0.8)] backdrop-blur-md"
      >
        {/* Panel header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-8">
          <div className="flex items-center gap-3">
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[13px] font-semibold text-white"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, rgba(0,246,255,0.9), rgba(3,72,75,0.95) 62%, rgba(17,17,17,0.95))",
              }}
            >
              Alfie
            </span>
            <div>
              <p className="text-base font-semibold tracking-tight text-white">One connected feed</p>
              <p className="text-[13px] font-medium text-white/50">Every part of Renda, talking to each other</p>
            </div>
          </div>
          <span className="flex items-center gap-2 text-[13px] font-medium text-white/50">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00F6FF] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00F6FF]" />
            </span>
            Live
          </span>
        </div>

        {/* Timeline */}
        <div className="relative px-6 py-4 md:px-8">
          {/* Rail */}
          <div className="absolute bottom-10 left-[43px] top-10 w-px bg-gradient-to-b from-white/5 via-[#00F6FF]/35 to-white/5 md:left-[51px]" aria-hidden>
            <span className="alfie-feed-pulse absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#00F6FF] shadow-[0_0_12px_rgba(0,246,255,0.9)]" />
          </div>

          {EVENTS.map((event, i) => {
            const Icon = event.icon;
            return (
              <div
                key={event.key}
                className={`relative flex gap-4 py-4 transition-all duration-700 ease-out md:gap-5 ${
                  visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
                style={{ transitionDelay: `${i * 320}ms` }}
              >
                <span
                  className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${
                    event.alfie
                      ? "border-[#00F6FF]/50 bg-[#03484B]/60 text-[#00F6FF]"
                      : "border-white/20 bg-[#1c1c1c] text-white"
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-base font-semibold tracking-tight text-white">{event.title}</p>
                    {event.amount && (
                      <p
                        className={`shrink-0 text-base font-semibold tabular-nums ${
                          event.amount.startsWith("+") ? "text-[#00F6FF]" : "text-white"
                        }`}
                      >
                        {event.amount}
                      </p>
                    )}
                  </div>
                  <p className="mt-1 max-w-md text-sm font-medium leading-relaxed text-white/60">
                    {event.detail}
                  </p>

                  {event.progress !== undefined && (
                    <div className="mt-3 max-w-md">
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#03484B] to-[#00F6FF] transition-all duration-1000 ease-out"
                          style={{
                            width: visible ? `${event.progress}%` : "0%",
                            transitionDelay: `${i * 320 + 300}ms`,
                          }}
                        />
                      </div>
                      <p className="mt-1.5 text-[13px] font-medium text-white/50">
                        {event.progress}% saved
                      </p>
                    </div>
                  )}

                  <div className="mt-2.5 flex items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        event.alfie ? "bg-[#00F6FF]/15 text-[#00F6FF]" : "bg-white/10 text-white/70"
                      }`}
                    >
                      {event.tag}
                    </span>
                    <span className="text-xs font-medium text-white/40">{event.time}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
