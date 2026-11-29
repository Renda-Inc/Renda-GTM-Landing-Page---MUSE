import { useFadeIn } from "@/hooks/use-fade-in";
import workspaceImg from "@/assets/careers/team-1.jpg";

function Fade({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, isVisible } = useFadeIn();
  return (
    <div ref={ref} className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}>
      {children}
    </div>
  );
}

const principles = [
  { title: "High autonomy", desc: "We hire people we trust, then give them the space to do their best work. No micromanagement, no busywork." },
  { title: "Written thinking", desc: "We write before we meet. Clear writing forces clear thinking, and it scales better than meetings." },
  { title: "Bias toward building", desc: "Ideas are cheap. We value people who prototype, ship, and iterate over those who only theorize." },
  { title: "Direct communication", desc: "We say what we mean, respectfully and without ambiguity. Clarity is a form of care." },
  { title: "Long-term focus", desc: "We optimize for years, not quarters. Every decision is weighed against what we're building for the long run." },
];

export default function WorkingPrinciples() {
  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <Fade className="text-center max-w-3xl mx-auto">
          <p className="text-[15px] font-semibold tracking-[0.08em] text-brand-orange mb-5">Working at Renda</p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl text-foreground">
            Great people. Clear thinking. Real impact.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base font-medium leading-relaxed text-foreground md:text-lg">
            We're building the future of finance with a team that cares deeply and moves with purpose.
          </p>
        </Fade>

        {/* Principles as liquid glass cards over the team photo */}
        <Fade className="relative mt-12 overflow-hidden rounded-[36px]">
          <img
            src={workspaceImg}
            alt="Team collaborating in a bright workspace"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-black/0" />
          <div className="relative flex min-h-[620px] flex-col justify-end p-5 md:p-8 lg:min-h-[680px]">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
              {principles.map((p, index) => (
                <div
                  key={p.title}
                  className={`rounded-[24px] bg-white/55 p-6 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.45)] ring-1 ring-white/60 backdrop-blur-xl transition-colors duration-300 hover:bg-white/65 ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
                >
                  <span className="text-[13px] font-semibold tracking-[0.18em] text-brand-orange">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#111111]">{p.title}</h3>
                  <p className="mt-2 text-[15px] font-medium leading-relaxed text-black/70">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Fade>
      </div>
    </section>
  );
}
