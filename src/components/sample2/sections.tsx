import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { useFadeIn } from "@/hooks/use-fade-in";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { siteLink } from "@/lib/site-link";
import heroTeam from "@/assets/careers/team-1.jpg";
import office from "@/assets/careers/office-1.jpg";
import earlyTalent from "@/assets/careers/early-talent.jpg";
import benefitEquity from "@/assets/benefits/equity-salary.jpg";
import benefitHealth from "@/assets/benefits/health.jpg";
import benefitRemote from "@/assets/benefits/remote.jpg";
import benefitParental from "@/assets/benefits/parental.jpg";
import benefitRetreats from "@/assets/benefits/retreats.jpg";
import benefitMental from "@/assets/benefits/mental-health.jpg";

/* ------------------------------------------------------------------ */
/* Sample 2: concept Careers page, for review only.                    */
/* A professional, editorial take on hiring at Renda: quiet canvas,    */
/* real photography, the company's actual roles and principles.        */
/* ------------------------------------------------------------------ */

const SF =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "SF Pro", system-ui, "Helvetica Neue", Arial, sans-serif';
const INK = "#111111";
const ORANGE = "#EB8F00";
const WARM = "#FAF7F1";

function Fade({ children, className = "" }: { children: ReactNode; className?: string }) {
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

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[13px] font-semibold uppercase tracking-[0.14em]" style={{ color: ORANGE }}>
      {children}
    </p>
  );
}

const principles = [
  {
    n: "01",
    title: "High autonomy",
    desc: "You own your work end to end. We hire adults, set clear outcomes, and stay out of the way while you deliver them.",
  },
  {
    n: "02",
    title: "Written thinking",
    desc: "Decisions are written down, not lost in meetings. If it matters, there is a document, and everyone can read it.",
  },
  {
    n: "03",
    title: "Bias toward building",
    desc: "We ship, learn, and improve in the open. A working version today beats a perfect plan next quarter.",
  },
  {
    n: "04",
    title: "Direct communication",
    desc: "Honest, early, and kind. Problems are raised while they are still small, and credit is given where it is earned.",
  },
  {
    n: "05",
    title: "Long-term focus",
    desc: "We are building a financial institution meant to endure. That patience shapes every roadmap and every hire.",
  },
];

const benefits = [
  { img: benefitEquity, title: "Salary and equity", desc: "Competitive pay, and a real ownership stake in what we are building together." },
  { img: benefitHealth, title: "Health and dental", desc: "Full coverage for you, with options to extend to the people who depend on you." },
  { img: benefitRemote, title: "Remote first", desc: "Work from where you do your best work, across Canada and the United States." },
  { img: benefitParental, title: "Parental leave", desc: "Paid leave for new parents, and a team that genuinely expects you to take it." },
  { img: benefitMental, title: "Mental health", desc: "Coverage for therapy and support, plus meeting-free focus time every week." },
  { img: benefitRetreats, title: "Team retreats", desc: "We gather in person every year to plan, build, and remember why we like each other." },
];

const roles = [
  { title: "Senior Backend Engineer", team: "Engineering", location: "Toronto, Canada", type: "Hybrid" },
  { title: "ML / AI Engineer", team: "AI & Data", location: "Vancouver, Canada", type: "Remote" },
  { title: "Senior Product Designer", team: "Product & Design", location: "Toronto, Canada", type: "Hybrid" },
  { title: "Compliance Analyst", team: "Risk & Compliance", location: "New York, USA", type: "In-Person" },
  { title: "Head of Customer Experience", team: "Operations", location: "Toronto, Canada", type: "Hybrid" },
  { title: "Brand Marketing Lead", team: "Marketing", location: "Vancouver, Canada", type: "Hybrid" },
  { title: "Senior Account Executive", team: "Sales", location: "New York, USA", type: "In-Person" },
  { title: "Talent Partner", team: "People & Culture", location: "Toronto, Canada", type: "Remote" },
  { title: "Platform Engineer", team: "Engineering", location: "Vancouver, Canada", type: "Remote" },
  { title: "Financial Operations Analyst", team: "Operations", location: "New York, USA", type: "Hybrid" },
];

export function SampleCareers() {
  return (
    <main className="min-h-screen bg-white" style={{ fontFamily: SF, color: INK }}>
      <Navbar />

      {/* Hero */}
      <section className="px-6 pt-36 pb-16 lg:pt-48 lg:pb-20">
        <Fade className="mx-auto max-w-7xl">
          <Eyebrow>Careers at Renda</Eyebrow>
          <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            Build the bank that thinks ahead.
          </h1>
          <p className="mt-7 max-w-2xl text-lg font-medium leading-relaxed text-black/60 md:text-xl">
            Renda is an AI-native bank for people and businesses, built in Canada and made for
            North America. We are a small team doing consequential work: accounts, cards and
            payments with Alfie, our financial intelligence, inside.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#roles"
              className="inline-flex items-center gap-2 rounded-full bg-black px-7 py-3.5 text-[15px] font-semibold text-white transition hover:bg-black/85"
            >
              See open roles <ArrowRight size={17} />
            </a>
            <a
              href="#how-we-work"
              className="inline-flex items-center gap-2 rounded-full border border-black/15 px-7 py-3.5 text-[15px] font-semibold text-black transition hover:border-black/40"
            >
              How we work
            </a>
          </div>
        </Fade>
        <Fade className="mx-auto mt-14 max-w-7xl">
          <img
            src={heroTeam}
            alt="The Renda team at work"
            className="h-[420px] w-full rounded-[28px] object-cover lg:h-[560px]"
          />
        </Fade>
        <Fade className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-8 border-b border-black/10 py-10 md:grid-cols-4">
            {[
              { k: "14+", v: "People, one team" },
              { k: "4", v: "Cities across North America" },
              { k: "100%", v: "Of the team holds equity" },
              { k: "Remote", v: "First, with hubs in Toronto and New York" },
            ].map((s) => (
              <div key={s.v}>
                <p className="text-3xl font-semibold tracking-tight md:text-4xl">{s.k}</p>
                <p className="mt-1.5 text-sm font-medium text-black/55">{s.v}</p>
              </div>
            ))}
          </div>
        </Fade>
      </section>

      {/* How we work */}
      <section id="how-we-work" className="scroll-mt-24 px-6 py-16 lg:py-24" style={{ backgroundColor: WARM }}>
        <Fade className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <Eyebrow>How we work</Eyebrow>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
              Serious work, human pace.
            </h2>
            <p className="mt-5 text-base font-medium leading-relaxed text-black/60 md:text-lg">
              Five principles run every team at Renda. They are not posters on a wall; they are
              how decisions get made when nobody is watching.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {principles.map((p) => (
              <div key={p.n} className="rounded-[24px] bg-white p-8 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                <p className="text-sm font-bold" style={{ color: ORANGE }}>{p.n}</p>
                <h3 className="mt-4 text-[22px] font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2.5 text-[15px] font-medium leading-relaxed text-black/60">{p.desc}</p>
              </div>
            ))}
            <div className="flex flex-col justify-between rounded-[24px] bg-black p-8 text-white">
              <p className="text-[22px] font-semibold leading-snug tracking-tight">
                Sound like your kind of place?
              </p>
              <a href="#roles" className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-white">
                Browse open roles <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </Fade>
      </section>

      {/* Benefits */}
      <section className="px-6 py-16 lg:py-24">
        <Fade className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Eyebrow>Benefits</Eyebrow>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
                Taken care of, properly.
              </h2>
            </div>
            <p className="max-w-sm text-base font-medium leading-relaxed text-black/60">
              The essentials, done well, so you can spend your energy on the work and the people
              at home.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <div key={b.title} className="group overflow-hidden rounded-[24px] border border-black/8">
                <img src={b.img} alt={b.title} className="h-44 w-full object-cover transition duration-700 group-hover:scale-[1.03]" loading="lazy" />
                <div className="p-7">
                  <h3 className="text-lg font-semibold tracking-tight">{b.title}</h3>
                  <p className="mt-2 text-[15px] font-medium leading-relaxed text-black/60">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Fade>
      </section>

      {/* Open roles */}
      <section id="roles" className="scroll-mt-24 px-6 py-16 lg:py-24" style={{ backgroundColor: WARM }}>
        <Fade className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <Eyebrow>Open roles</Eyebrow>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
              Come build with us.
            </h2>
            <p className="mt-5 text-base font-medium leading-relaxed text-black/60 md:text-lg">
              Every role below is open now. Apply with your resume and a short note on why
              Renda, to <span className="text-black">careers@renda.com</span>.
            </p>
          </div>
          <div className="mt-12 overflow-hidden rounded-[24px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
            {roles.map((r, i) => (
              <a
                key={r.title}
                href="mailto:careers@renda.com"
                className={`group flex flex-wrap items-center gap-x-6 gap-y-2 px-7 py-5 transition hover:bg-[#FAF7F1] md:px-9 ${i > 0 ? "border-t border-black/8" : ""}`}
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[17px] font-semibold tracking-tight">{r.title}</span>
                  <span className="mt-0.5 block text-sm font-medium text-black/50">{r.team}</span>
                </span>
                <span className="hidden items-center gap-1.5 text-sm font-medium text-black/55 md:inline-flex">
                  <MapPin size={15} /> {r.location}
                </span>
                <span className="rounded-full border border-black/12 px-3 py-1 text-[13px] font-semibold text-black/70">
                  {r.type}
                </span>
                <ArrowUpRight size={19} className="text-black/35 transition group-hover:text-black" />
              </a>
            ))}
          </div>
        </Fade>
      </section>

      {/* Early talent */}
      <section className="px-6 py-16 lg:py-24">
        <Fade className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <img src={earlyTalent} alt="Early talent at Renda" className="h-[380px] w-full rounded-[28px] object-cover lg:h-[460px]" loading="lazy" />
          <div>
            <Eyebrow>Early talent</Eyebrow>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
              Start here, grow fast.
            </h2>
            <p className="mt-5 text-base font-medium leading-relaxed text-black/60 md:text-lg">
              Our internships and new-graduate roles are real jobs from week one: a named mentor,
              a project that ships, and a team that treats your questions as an asset, not an
              interruption. Many of our early hires are now core team members.
            </p>
            <a
              href="mailto:careers@renda.com"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-black px-7 py-3.5 text-[15px] font-semibold text-white transition hover:bg-black/85"
            >
              Introduce yourself <ArrowRight size={17} />
            </a>
          </div>
        </Fade>
      </section>

      {/* Closing */}
      <section className="px-6 pb-24">
        <Fade className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[32px] bg-black px-8 py-16 text-center text-white lg:py-20">
            <img src={office} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" loading="lazy" />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
                Do not see your role?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base font-medium leading-relaxed text-white/70 md:text-lg">
                We are always glad to meet exceptional people. Write to us with what you would
                build here, and we will read every word.
              </p>
              <a
                href="mailto:careers@renda.com"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-black transition hover:bg-white/85"
              >
                careers@renda.com <ArrowRight size={17} />
              </a>
              <p className="mt-8 text-sm font-medium text-white/50">
                Prefer to see the product first? <a href={siteLink("/personal-banking")} className="text-white underline underline-offset-4">Explore personal banking</a>
              </p>
            </div>
          </div>
        </Fade>
      </section>

      <Footer />
    </main>
  );
}
