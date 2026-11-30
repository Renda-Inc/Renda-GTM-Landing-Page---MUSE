import { ArrowRight, Compass, Hammer, Hourglass, MessageSquare, PenLine } from "lucide-react";
import { useFadeIn } from "@/hooks/use-fade-in";

function Fade({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, isVisible } = useFadeIn();
  return (
    <div ref={ref} className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}>
      {children}
    </div>
  );
}

/* The five working principles, as flat pastel cards in the treatment used
   on the How It Works cards (the RenPay card standard tints, in order). */
const TINTS = ["#FDEBD3", "#F1EAFB", "#E0EDFB", "#DFF7F5", "#FDEBD3"];
const principles = [
  { icon: Compass, title: "High autonomy", desc: "You own your work end to end. We hire adults, set clear outcomes, and stay out of the way while you deliver them." },
  { icon: PenLine, title: "Written thinking", desc: "Decisions are written down, not lost in meetings. If it matters, there is a document, and everyone can read it." },
  { icon: Hammer, title: "Bias toward building", desc: "We ship, learn, and improve in the open. A working version today beats a perfect plan next quarter." },
  { icon: MessageSquare, title: "Direct communication", desc: "Honest, early, and kind. Problems are raised while they are still small, and credit is given where it is earned." },
  { icon: Hourglass, title: "Long-term focus", desc: "We are building a financial institution meant to endure. That patience shapes every roadmap and every hire." },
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
            Five principles run every team at Renda. They are not posters on a wall; they are how decisions get made when nobody is watching.
          </p>
        </Fade>

        {/* Principles as flat coloured cards at exactly the How It Works
            size and layout: same grid, padding, radius, icon chip, number,
            title and body sizes. The sixth card is a black call to action
            linking to the roles below. */}
        <Fade className="mt-16">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, index) => (
              <div
                key={p.title}
                className="min-h-[260px] rounded-[1.75rem] p-9 transition-transform duration-500 hover:scale-[1.02]"
                style={{ backgroundColor: TINTS[index] }}
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/80 ring-1 ring-black/5">
                    <p.icon className="h-7 w-7 text-primary" />
                  </div>
                  <span className="text-sm font-bold tracking-[0.14em] text-black/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mb-3 text-[26px] font-semibold tracking-tight text-[#111111]">{p.title}</h3>
                <p className="text-base font-medium leading-relaxed text-black/70">{p.desc}</p>
              </div>
            ))}
            <div className="flex min-h-[260px] flex-col justify-between rounded-[1.75rem] bg-black p-9 text-white transition-transform duration-500 hover:scale-[1.02]">
              <h3 className="text-[26px] font-semibold leading-snug tracking-tight">
                Sound like your kind of place?
              </h3>
              <a href="#roles" className="mt-8 inline-flex items-center gap-2 text-base font-semibold text-white">
                Browse open roles <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </Fade>
      </div>
    </section>
  );
}
