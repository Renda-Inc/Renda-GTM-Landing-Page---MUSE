import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { useFadeIn } from "@/hooks/use-fade-in";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { siteLink } from "@/lib/site-link";
import { beliefs, values, timeline } from "@/components/about/content";
import aboutOverhead from "@/assets/about-overhead.jpg";
import aboutCanada from "@/assets/about-canada.jpg";

/* ------------------------------------------------------------------ */
/* Sample 3: concept About page, for review only.                      */
/* An institutional, editorial take on the company: mission first,     */
/* then beliefs, values and the story so far, in Renda's real words.   */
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

export function SampleAbout() {
  return (
    <main className="min-h-screen bg-white" style={{ fontFamily: SF, color: INK }}>
      <Navbar />

      {/* Hero */}
      <section className="px-6 pt-36 pb-16 lg:pt-48 lg:pb-20">
        <Fade className="mx-auto max-w-7xl">
          <Eyebrow>About Renda</Eyebrow>
          <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            A bank that advises you, not one that waits to be asked.
          </h1>
          <p className="mt-7 max-w-2xl text-lg font-medium leading-relaxed text-black/60 md:text-xl">
            Renda Financial Technologies, Inc. is building an AI-native bank for people and
            businesses across North America, with Alfie, our financial intelligence, inside
            every account.
          </p>
        </Fade>
        <Fade className="mx-auto mt-14 max-w-7xl">
          <img
            src={aboutOverhead}
            alt="The Renda team working together"
            className="h-[420px] w-full rounded-[28px] object-cover lg:h-[560px]"
          />
        </Fade>
      </section>

      {/* Mission */}
      <section className="px-6 py-16 lg:py-24" style={{ backgroundColor: WARM }}>
        <Fade className="mx-auto max-w-5xl text-center">
          <Eyebrow>Our mission</Eyebrow>
          <p className="mt-7 text-3xl font-medium leading-snug tracking-tight md:text-[40px] md:leading-[1.25]">
            Every other bank knows your balance. Renda knows your life: your income, your bills,
            your goals, and what they mean together. We exist to give everyone the quality of
            financial advice that used to be reserved for the wealthy, built into the bank
            itself.
          </p>
        </Fade>
      </section>

      {/* Beliefs */}
      <section className="px-6 py-16 lg:py-24">
        <Fade className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <Eyebrow>What we believe</Eyebrow>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
              Four beliefs, one product.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {beliefs.map((b) => (
              <div key={b.title} className="rounded-[24px] border border-black/8 p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FAF7F1] text-black">
                  <b.icon size={22} />
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{b.title}</h3>
                <p className="mt-2 text-[15px] font-medium leading-relaxed text-black/60">{b.desc}</p>
              </div>
            ))}
          </div>
        </Fade>
      </section>

      {/* Values */}
      <section className="px-6 py-16 lg:py-24" style={{ backgroundColor: WARM }}>
        <Fade className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <Eyebrow>The company we aim to be</Eyebrow>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
              Values we can be held to.
            </h2>
          </div>
          <div className="mt-12 space-y-5">
            {values.map((v, i) => (
              <div
                key={v.title}
                className={`grid items-stretch gap-5 lg:grid-cols-2 ${i % 2 === 1 ? "lg:[direction:rtl]" : ""}`}
              >
                <img
                  src={v.image}
                  alt={v.title}
                  className="h-64 w-full rounded-[24px] object-cover lg:h-full lg:min-h-[280px] [direction:ltr]"
                  loading="lazy"
                />
                <div className="flex flex-col justify-center rounded-[24px] bg-white p-9 [direction:ltr] lg:p-12">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FAF7F1] text-black">
                    <v.icon size={22} />
                  </span>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight md:text-[28px]">{v.title}</h3>
                  <p className="mt-3 max-w-md text-base font-medium leading-relaxed text-black/60">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Fade>
      </section>

      {/* Story / timeline */}
      <section className="px-6 py-16 lg:py-24">
        <Fade className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
            <div>
              <Eyebrow>Our story</Eyebrow>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
                Built in Canada. Made for North America.
              </h2>
              <img
                src={aboutCanada}
                alt="Canada, where Renda was founded"
                className="mt-9 h-64 w-full rounded-[24px] object-cover"
                loading="lazy"
              />
              <div className="mt-9 grid grid-cols-2 gap-6">
                {[
                  { k: "2024", v: "Founded in Toronto" },
                  { k: "Alfie", v: "Our financial intelligence" },
                  { k: "Canada first", v: "Then the United States" },
                  { k: "People + business", v: "One intelligent bank" },
                ].map((f) => (
                  <div key={f.v} className="border-t border-black/10 pt-4">
                    <p className="text-xl font-semibold tracking-tight">{f.k}</p>
                    <p className="mt-1 text-sm font-medium text-black/55">{f.v}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              {timeline.map((t, i) => (
                <div key={t.title} className={`flex gap-7 py-7 md:gap-10 ${i > 0 ? "border-t border-black/10" : ""}`}>
                  <p className="w-16 shrink-0 text-lg font-bold md:w-20" style={{ color: ORANGE }}>{t.year}</p>
                  <img src={t.image} alt={t.title} className="hidden h-24 w-32 shrink-0 rounded-2xl object-cover sm:block" loading="lazy" />
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">{t.title}</h3>
                    <p className="mt-1.5 max-w-lg text-[15px] font-medium leading-relaxed text-black/60">{t.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Fade>
      </section>

      {/* Closing */}
      <section className="px-6 pb-24">
        <Fade className="mx-auto max-w-7xl">
          <div className="rounded-[32px] bg-black px-8 py-16 text-center text-white lg:py-20">
            <h2 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
              Banking that thinks ahead.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base font-medium leading-relaxed text-white/70 md:text-lg">
              See what Renda feels like, or come and help us build it.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a
                href={siteLink("/personal-banking")}
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-black transition hover:bg-white/85"
              >
                Explore personal banking <ArrowRight size={17} />
              </a>
              <a
                href={siteLink("/careers")}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-[15px] font-semibold text-white transition hover:border-white/70"
              >
                Careers at Renda
              </a>
            </div>
          </div>
        </Fade>
      </section>

      <Footer />
    </main>
  );
}
