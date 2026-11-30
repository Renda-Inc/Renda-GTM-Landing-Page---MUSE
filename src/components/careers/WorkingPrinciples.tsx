import { ArrowRight } from "lucide-react";
import { useFadeIn } from "@/hooks/use-fade-in";

function Fade({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, isVisible } = useFadeIn();
  return (
    <div ref={ref} className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}>
      {children}
    </div>
  );
}

/* Principle cards moved over from the Sample 2 concept page (its "How we
   work" section), in the flat pastel treatment used on the How It Works
   cards (the RenPay card standard tints, in order). */
const TINTS = ["#FDEBD3", "#F1EAFB", "#E0EDFB", "#DFF7F5", "#FDEBD3"];
const principles = [
  { title: "High autonomy", desc: "You own your work end to end. We hire adults, set clear outcomes, and stay out of the way while you deliver them." },
  { title: "Written thinking", desc: "Decisions are written down, not lost in meetings. If it matters, there is a document, and everyone can read it." },
  { title: "Bias toward building", desc: "We ship, learn, and improve in the open. A working version today beats a perfect plan next quarter." },
  { title: "Direct communication", desc: "Honest, early, and kind. Problems are raised while they are still small, and credit is given where it is earned." },
  { title: "Long-term focus", desc: "We are building a financial institution meant to endure. That patience shapes every roadmap and every hire." },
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

        {/* Principles as flat coloured cards, the How It Works treatment,
            directly on the section background. The sixth card is the black
            call to action from Sample 2, linking to the roles below. */}
        <Fade className="mt-12">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {principles.map((p, index) => (
              <div
                key={p.title}
                className="rounded-[24px] p-6 lg:col-span-2"
                style={{ backgroundColor: TINTS[index] }}
              >
                <span className="text-[13px] font-semibold tracking-[0.18em] text-brand-orange">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#111111]">{p.title}</h3>
                <p className="mt-2 text-[15px] font-medium leading-relaxed text-black/70">{p.desc}</p>
              </div>
            ))}
            <div className="flex flex-col justify-between rounded-[24px] bg-black p-6 text-white lg:col-span-2">
              <h3 className="text-lg font-semibold leading-snug tracking-tight">
                Sound like your kind of place?
              </h3>
              <a href="#roles" className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-white">
                Browse open roles <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </Fade>
      </div>
    </section>
  );
}
