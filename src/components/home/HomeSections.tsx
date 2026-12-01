import AutomationCarousel from "@/components/home/AutomationCarousel";
import {
  ShieldCheck,
  Sparkles,
  TrendingUp,
  CreditCard,
  Globe2,
  Sparkle,
  Wallet,
  PiggyBank,
  Repeat,
  Landmark,
  ArrowRight,
  Bell,
  Zap,
} from "lucide-react";
import { useFadeIn } from "@/hooks/use-fade-in";
import { siteLink } from "@/lib/site-link";
import financeUi from "@/assets/new-finance-ui.jpg";
import cardFront from "@/assets/card-front.png";
import tapPay from "@/assets/new-tap-pay.jpg";
import businessDashboard from "@/assets/business-dashboard.jpg";
import lifestyleHobby from "@/assets/lifestyle-creative-hobby.jpg";
import lifestyleCooking from "@/assets/lifestyle-friends-cooking.jpg";
import lifestyleBeach from "@/assets/lifestyle-beach.jpg";
import planEveryday from "@/assets/plan-everyday.jpg";
import planPlus from "@/assets/plan-plus.jpg";

export const SF_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "SF Pro", system-ui, "Helvetica Neue", Arial, sans-serif';

export function Fade({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, isVisible } = useFadeIn();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
    >
      {children}
    </div>
  );
}

export function Divider() {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="h-[2px] bg-black/15 rounded-full" />
    </div>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`text-[15px] font-semibold tracking-[0.08em] mb-8 ${light ? "text-white" : "text-brand-orange"}`}>
      {children}
    </p>
  );
}

function H2({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2
      className={`text-3xl md:text-4xl font-semibold tracking-tight leading-tight transition-colors duration-300 ${
        light ? "text-white" : "text-black/80 hover:text-black"
      }`}
      style={{ fontFamily: SF_FONT }}
    >
      {children}
    </h2>
  );
}

function Body({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mt-6 text-base md:text-lg font-medium leading-relaxed ${light ? "text-white/80" : "text-black"}`}>
      {children}
    </p>
  );
}

/* ─── Protection sticker (silvery liquid glass) ─── */
export function ProtectionSticker() {
  return (
    <div className="inline-flex items-center gap-3 -rotate-1 rounded-full bg-gradient-to-br from-white/80 via-[#EDEEF0]/70 to-[#C9CCD1]/60 backdrop-blur-xl backdrop-saturate-150 border border-white/70 shadow-[0_10px_30px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.9),inset_0_-1px_0_rgba(0,0,0,0.06)] px-6 py-3.5 text-left max-w-2xl">
      <span className="flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-[#F5F6F7] to-[#B9BDC4] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_6px_rgba(0,0,0,0.15)] shrink-0">
        <ShieldCheck className="w-5 h-5 text-black/70" />
      </span>
      <p className="text-sm text-black/70 font-medium leading-relaxed">
        Your money is protected. CDIC-eligible deposit protection through our sponsor bank, regulated
        FINTRAC MSB.
      </p>
    </div>
  );
}

/* ─── Everything in one place (moved from the Sample page) ─── */
export function EverythingInOnePlace() {
  const tile =
    "group overflow-hidden rounded-3xl bg-white p-8 shadow-[0_1px_0_rgba(0,0,0,0.05),0_12px_32px_-16px_rgba(0,0,0,0.12)]";
  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6">
        <Fade className="text-center max-w-3xl mx-auto">
          <Eyebrow>Everything in one place</Eyebrow>
          <H2>One app for the whole of your money.</H2>
          <p className="mt-6 text-base md:text-lg font-medium leading-relaxed text-black">
            No five apps, no spreadsheets, no guessing at the end of the month. Renda brings accounts,
            cards, savings and business into a single, calm view.
          </p>
          <div className="mt-10">
            <ProtectionSticker />
          </div>
        </Fade>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          <Fade className={`${tile} md:col-span-2 !p-0`}>
            <div className="grid sm:grid-cols-2">
              <div className="p-8">
                <Wallet size={26} className="text-brand-orange" />
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-black/80">SmartSpend</h3>
                <p className="mt-2 text-base font-medium leading-relaxed text-black/60">
                  Spending that explains itself. Every transaction categorised, every pattern surfaced, in
                  plain language you can act on.
                </p>
                <a
                  href={siteLink("/personal-banking")}
                  className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-black/80 hover:text-black"
                >
                  Explore personal banking <ArrowRight size={16} />
                </a>
              </div>
              <img
                src={financeUi}
                alt="Renda app spending view"
                className="h-full min-h-[240px] w-full object-cover"
                loading="lazy"
              />
            </div>
          </Fade>

          <Fade className={tile}>
            <PiggyBank size={26} className="text-brand-orange" />
            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-black/80">SenseSave</h3>
            <p className="mt-2 text-base font-medium leading-relaxed text-black/60">
              Goals that fund themselves, with round-ups and smart moves Alfie suggests before payday, not
              after.
            </p>
            <div className="mt-6 space-y-4">
              {[
                { label: "Emergency fund", pct: 82 },
                { label: "Japan trip", pct: 68 },
                { label: "New laptop", pct: 34 },
              ].map((g) => (
                <div key={g.label}>
                  <div className="flex justify-between text-[13px] font-medium text-black/70">
                    <span>{g.label}</span>
                    <span>{g.pct}%</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-black/[0.07]">
                    <div className="h-full rounded-full bg-brand-orange" style={{ width: `${g.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Fade>

          <Fade className={`${tile} !bg-[#171008] text-white`}>
            <CreditCard size={26} className="text-brand-orange" />
            <h3 className="mt-4 text-2xl font-semibold tracking-tight">The Renda Card</h3>
            <p className="mt-2 text-base font-medium leading-relaxed text-white/60">
              Tap, pay, done. Real-time alerts, instant freezes, and colours you actually want in your
              wallet.
            </p>
            <img
              src={cardFront}
              alt="Renda card"
              className="mt-6 w-full rotate-[-4deg] rounded-2xl shadow-2xl transition-transform duration-500 group-hover:rotate-0"
              loading="lazy"
            />
          </Fade>

          <Fade className={tile}>
            <Repeat size={26} className="text-brand-orange" />
            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-black/80">RenPay and Interac</h3>
            <p className="mt-2 text-base font-medium leading-relaxed text-black/60">
              Send money to anyone in seconds. Interac e-Transfer built in from day one, because this is
              Canada.
            </p>
            <img
              src={tapPay}
              alt="Paying with Renda"
              className="mt-6 h-40 w-full rounded-3xl object-cover"
              loading="lazy"
            />
          </Fade>

          <Fade className={tile}>
            <Landmark size={26} className="text-brand-orange" />
            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-black/80">Renda Business</h3>
            <p className="mt-2 text-base font-medium leading-relaxed text-black/60">
              Accounts, expense tracking and tax readiness for people who run things, with the same Alfie
              inside.
            </p>
            <img
              src={businessDashboard}
              alt="Renda Business dashboard"
              className="mt-6 h-40 w-full rounded-3xl object-cover"
              loading="lazy"
            />
          </Fade>
        </div>

      </div>
    </section>
  );
}

/* ─── 5. Banking that thinks ahead (Sample phone) ─── */
/* The phone composition from the Sample page hero: the Alfie phone with
   its floating SenseSave goal and subscription cards. */
function ProactivePhone() {
  return (
    <div className="relative mx-auto w-fit">
      <div className="relative mx-auto w-[300px] shrink-0 rounded-[44px] border border-black/10 bg-white p-3 shadow-[0_40px_80px_-24px_rgba(23,16,8,0.35)] sm:w-[320px]">
        <div className="rounded-[34px] bg-[#FAF7F1] px-5 pb-6 pt-5">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-medium text-[#171008]/50">Everyday account</p>
            <Bell size={16} className="text-[#171008]/40" />
          </div>
          <p className="mt-1 text-[34px] font-bold leading-none tracking-tight text-[#171008]">$4,280.12</p>
          <p className="mt-2 text-[13px] text-[#171008]/50">CAD · USD $612.40</p>

          <div className="mt-5 rounded-3xl bg-white p-4 shadow-[0_10px_30px_-12px_rgba(23,16,8,0.18)]">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full text-white"
                style={{ background: "linear-gradient(135deg, #00F6FF, #03484B)" }}
              >
                <Sparkles size={15} />
              </span>
              <p className="text-[13px] font-semibold text-[#171008]">Alfie</p>
              <span className="ml-auto rounded-full bg-[#03484B]/[0.07] px-2 py-0.5 text-[11px] font-medium text-[#03484B]">
                Insight
              </span>
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-[#171008]/80">
              Rent is due Friday and you are covered. Move $150 to SenseSave and you still finish the month ahead.
            </p>
            <div className="mt-3 flex gap-2">
              <span className="cursor-pointer rounded-full bg-[#171008] px-3.5 py-1.5 text-[12px] font-semibold text-white">
                Move it
              </span>
              <span className="cursor-pointer rounded-full bg-[#171008]/[0.06] px-3.5 py-1.5 text-[12px] font-semibold text-[#171008]">
                Why?
              </span>
            </div>
          </div>

          <div className="mt-4 space-y-3 px-1">
            {[
              { label: "Interac e-Transfer from Maya", amount: "+$85.00", icon: Repeat },
              { label: "Tap to pay · Grocery", amount: "-$42.18", icon: Zap },
              { label: "SenseSave round-up", amount: "-$0.82", icon: PiggyBank },
            ].map((row) => (
              <div key={row.label} className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#171008]/[0.05] text-[#171008]/60">
                  <row.icon size={15} />
                </span>
                <p className="flex-1 truncate text-[13px] font-medium text-[#171008]/80">{row.label}</p>
                <p className="text-[13px] font-semibold text-[#171008]">{row.amount}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute -left-4 top-10 hidden rounded-2xl bg-white px-4 py-3 shadow-[0_20px_40px_-16px_rgba(23,16,8,0.3)] sm:block lg:-left-10">
        <p className="text-[12px] font-medium text-[#171008]/50">SenseSave goal</p>
        <p className="text-[15px] font-bold text-[#171008]">Japan trip · 68%</p>
        <div className="mt-2 h-1.5 w-36 overflow-hidden rounded-full bg-[#171008]/[0.08]">
          <div className="h-full w-[68%] rounded-full bg-[#EB8F00]" />
        </div>
      </div>
      <div className="absolute -right-2 bottom-14 hidden rounded-2xl bg-[#171008] px-4 py-3 text-white shadow-xl sm:block lg:-right-6">
        <p className="text-[12px] text-white/60">Subscription spotted</p>
        <p className="text-[15px] font-semibold">Unused for 3 months · $14.99/mo</p>
      </div>
    </div>
  );
}

export function ThinkAhead() {
  return (
    <section className="py-16 lg:py-20">
      <Fade className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <Eyebrow>Proactive intelligence</Eyebrow>
            <H2>Banking that thinks ahead.</H2>
            <Body>
              Instead of waiting for you to ask, Alfie proactively highlights what deserves your
              attention, from upcoming bills to unusual spending and opportunities to save.
            </Body>
          </div>

          <ProactivePhone />
        </div>
      </Fade>
    </section>
  );
}


/* ─── 6. Meet Alfie: editorial panels ─── */
const alfiePanels = [
  {
    title: "Natural conversation",
    desc: 'Ask real-world questions like "Can I afford this $1,200 trip to Cabo next week?" or "How much did I spend on dining out this month?"',
    image: lifestyleBeach,
    tall: false,
  },
  {
    title: "Proactive protection",
    desc: "Receive timely warnings before you overspend or when subscription costs silently increase.",
    image: lifestyleHobby,
    tall: true,
  },
  {
    title: "Autonomous execution",
    desc: 'Tell Alfie to "Move $500 to savings every payday and send $100 to Claudine on weekends."',
    image: lifestyleCooking,
    tall: false,
  },
];

export function MeetAlfie() {
  return (
    <section id="alfie" className="py-16 lg:py-20">
      <Fade className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <Eyebrow>Meet Alfie</Eyebrow>
          <H2>Ask anything. Automate everything.</H2>
          <Body>
            Alfie isn't a customer service chatbot, it's a reasoning engine built directly into your
            bank account.
          </Body>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6 items-center">
          {alfiePanels.map((p) => (
            <div
              key={p.title}
              className={`relative rounded-3xl overflow-hidden group transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)] ${
                p.tall ? "h-[520px]" : "h-[460px]"
              }`}
            >
              <img src={p.image} alt={p.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-black/45" />
              <div className="relative p-8">
                <h3 className="text-white text-2xl font-medium leading-snug tracking-tight" style={{ fontFamily: SF_FONT }}>
                  {p.title}
                </h3>
                <div className="mt-4 h-[3px] w-12 rounded-full bg-[#EB8F00]" />
                <p className="mt-4 text-white/80 text-sm md:text-base font-medium leading-relaxed max-w-xs">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Fade>
    </section>
  );
}

/* ─── 7. Daily money carousel ─── */
export function DailyMoney() {
  return (
    <section className="py-16 lg:py-20 overflow-hidden">
      <Fade className="max-w-7xl mx-auto px-6">
        <Eyebrow>Automation</Eyebrow>
        <H2>Your daily money, fully automated.</H2>
        <Body>
          No more manual budgets or spreadsheet tracking. Renda handles the heavy lifting so your
          money is always where it needs to be.
        </Body>
        <AutomationCarousel />
      </Fade>
    </section>
  );
}

/* ─── 8. Coming soon ─── */
const soon = [
  { icon: TrendingUp, tint: "bg-[#FDEBD3]", title: "Investing", desc: "Grow long-term wealth with Alfie's context on your whole financial picture." },
  { icon: CreditCard, tint: "bg-[#F1EAFB]", title: "Credit", desc: "Borrowing that understands your cash flow, not just your score." },
  { icon: Globe2, tint: "bg-[#E0EDFB]", title: "International payments", desc: "Move money across borders with clarity on every fee." },
  { icon: Sparkle, tint: "bg-[#DFF7F5]", title: "More, powered by Alfie", desc: "Every new Renda product is built on the same intelligence layer." },
];

export function ComingSoon() {
  return (
    <section className="py-16 lg:py-20">
      <Fade className="max-w-7xl mx-auto px-6">
        <Eyebrow>Coming soon</Eyebrow>
        <H2>What we're building next.</H2>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {soon.map((f) => (
            <div
              key={f.title}
              className={`rounded-[1.75rem] p-9 ${f.tint} transition-transform duration-500 hover:scale-[1.02] min-h-[260px]`}
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-white/80 ring-1 ring-black/5 flex items-center justify-center mb-6">
                  <f.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-black/80 mb-3" style={{ fontFamily: SF_FONT }}>
                  {f.title}
                </h3>
                <p className="text-base text-black font-medium leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Fade>
    </section>
  );
}

/* ─── 9. CTA ─── */
export function HomeCTA() {
  return (
    <section className="py-16 lg:py-24">
      <Fade className="max-w-4xl mx-auto px-6 text-center">
        <H2>A bank that advises you, not one that waits to be asked.</H2>
        <Body>
          Join thousands of early adopters getting priority card delivery and exclusive launch
          perks.
        </Body>
        <div className="mt-10 flex justify-center">
          <a
            href="#waitlist"
            className="inline-flex items-center gap-2 h-14 px-8 rounded-full bg-foreground text-background text-base font-semibold hover:bg-foreground hover:-translate-y-0.5 transition-all duration-300"
          >
            Sign Up
          </a>
        </div>
      </Fade>
    </section>
  );
}

/* ─── 10. Plans (flows into footer) ─── */
const plans = [
  {
    name: "Everyday",
    price: "$0",
    cadence: "CAD / month",
    line: "Smart banking for everyday life.",
    img: planEveryday,
  },
  {
    name: "Plus",
    price: "$9.96",
    cadence: "CAD / month",
    line: "Banking with intelligence.",
    img: planPlus,
  },
];

export function Pricing() {
  return (
    <section className="pt-20 lg:pt-28 pb-20 lg:pb-24 bg-[#111111]" style={{ fontFamily: SF_FONT }}>
      <Fade className="max-w-5xl mx-auto px-6 text-center">
        <Eyebrow light>Plans</Eyebrow>
        <H2 light>Pick the plan that fits your life.</H2>
        <p className="mt-6 text-base md:text-lg text-white/80 font-medium leading-relaxed max-w-2xl mx-auto">
          Start free and upgrade whenever you want more of Alfie working in the background. No
          hidden fees, cancel any time.
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 max-w-3xl mx-auto">
          {plans.map((p) => (
            <div key={p.name} className="relative rounded-3xl overflow-hidden group text-left">
              <img
                src={p.img}
                alt={`Renda ${p.name} plan`}
                className="w-full h-[380px] lg:h-[440px] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/20" />
              <div className="absolute inset-x-0 bottom-0 p-7 lg:p-8">
                <h3 className="text-xl lg:text-2xl font-semibold tracking-tight text-white">
                  {p.name}
                </h3>
                <div className="mt-2 flex items-end gap-2">
                  <span className="text-3xl lg:text-4xl font-semibold text-white tracking-tight">
                    {p.price}
                  </span>
                  <span className="text-sm text-white/80 font-medium mb-1">{p.cadence}</span>
                </div>
                <p className="mt-3 text-base font-medium text-white/80 leading-relaxed">{p.line}</p>
              </div>
            </div>
          ))}
        </div>
      </Fade>
    </section>
  );
}

