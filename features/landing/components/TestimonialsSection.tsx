import { SectionLabel } from "./SectionLabel";

const testimonials = [
  {
    quote:
      "I went from 8 clients to 35 in four months. The automated check-ins and payment system saved me 10+ hours a week. This platform is the real deal.",
    name: "Alex C.",
    role: "Online strength coach · Austin, TX",
    initials: "AC",
    avatarClass: "bg-primary/15 text-primary",
  },
  {
    quote:
      "My clients actually stick to their programs now because they love the app. The progress photos and check-in system keeps everyone engaged and accountable.",
    name: "Priya R.",
    role: "Hybrid fitness coach · Chicago, IL",
    initials: "PR",
    avatarClass: "bg-violet-500/15 text-violet-400",
  },
  {
    quote:
      "I used three different tools before FitFlow. Now I have everything in one place — workouts, nutrition, payments, messaging. My revenue doubled in 6 months.",
    name: "David M.",
    role: "Personal trainer · New York, NY",
    initials: "DM",
    avatarClass: "bg-sky-500/15 text-sky-400",
  },
];

export function TestimonialsSection() {
  return (
    <section id="reviews" className="py-24 px-6 max-w-7xl mx-auto w-full">
      <div className="text-center">
        <SectionLabel>Reviews</SectionLabel>
        <h2 className="mt-3 text-4xl md:text-5xl font-extrabold tracking-tighter">
          Trainers love <span className="text-primary">FitFlow</span>
        </h2>
      </div>

      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="rounded-2xl border border-border/50 bg-card/60 p-7 flex flex-col gap-5"
          >
            <div className="text-yellow-400 tracking-widest text-sm">★★★★★</div>
            <blockquote className="text-sm text-foreground/80 leading-relaxed flex-1">
              "{t.quote}"
            </blockquote>
            <div className="flex items-center gap-3">
              <div
                className={`size-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${t.avatarClass}`}
              >
                {t.initials}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
