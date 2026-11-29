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

        <Fade className="mt-12 overflow-hidden rounded-3xl">
          <img
            src={workspaceImg}
            alt="Team collaborating in a bright workspace"
            className="h-[320px] w-full object-cover md:h-[500px]"
            loading="lazy"
          />
        </Fade>

        {/* Principles as liquid glass cards, outside the photo, on a soft tinted
            backdrop so the frosted glass has something to read against. */}
        <div
          className="mt-6 rounded-[36px] p-5 md:p-8"
          style={{
            background:
              "radial-gradient(55% 60% at 8% 0%, rgba(253,235,211,0.9) 0%, rgba(253,235,211,0) 60%)," +
              "radial-gradient(50% 60% at 95% 15%, rgba(241,234,251,0.85) 0%, rgba(241,234,251,0) 60%)," +
              "radial-gradient(55% 60% at 12% 100%, rgba(224,237,251,0.8) 0%, rgba(224,237,251,0) 60%)," +
              "linear-gradient(160deg, #F7F4EC 0%, #EFEBE1 100%)",
          }}
        >
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {principles.map((p, index) => (
              <div
                key={p.title}
                className={`rounded-[24px] bg-white/55 p-6 shadow-[0_24px_50px_-24px_rgba(23,16,8,0.35)] ring-1 ring-white/60 backdrop-blur-xl transition-colors duration-300 hover:bg-white/70 ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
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
      </div>
    </section>
  );
}
