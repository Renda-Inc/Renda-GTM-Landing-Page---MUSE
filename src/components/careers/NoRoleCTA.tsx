import { ArrowRight } from "lucide-react";
import { useFadeIn } from "@/hooks/use-fade-in";
import { siteLink } from "@/lib/site-link";
import officeImg from "@/assets/careers/office-1.jpg";

function Fade({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, isVisible } = useFadeIn();
  return (
    <div ref={ref} className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}>
      {children}
    </div>
  );
}

/* The "Do not see your role?" closing band from the Sample 2 concept page,
   in the live site's design. Sits below the Careers CTA. */
export default function NoRoleCTA() {
  return (
    <section className="px-6 pb-24">
      <Fade className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[32px] bg-black px-8 py-16 text-center text-white lg:py-20">
          <img src={officeImg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" loading="lazy" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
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
              Prefer to see the product first?{" "}
              <a href={siteLink("/personal-banking")} className="text-white underline underline-offset-4">
                Explore personal banking
              </a>
            </p>
          </div>
        </div>
      </Fade>
    </section>
  );
}
