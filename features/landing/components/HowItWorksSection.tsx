import { SectionLabel } from "./SectionLabel";

const steps = [
  {
    num: "01",
    title: "Create your trainer profile",
    desc: "Add your branding, specialties, and pricing. Your personalized coaching hub is live in under 5 minutes.",
  },
  {
    num: "02",
    title: "Onboard your clients",
    desc: "Send a simple invite link. Clients download the app, complete an intake form, and land in your dashboard ready to go.",
  },
  {
    num: "03",
    title: "Assign programs & track results",
    desc: "Build and assign custom workout and nutrition plans. Progress updates automatically after every session.",
  },
  {
    num: "04",
    title: "Get paid, grow your roster",
    desc: "Collect payments automatically. Use built-in analytics to identify your best clients and scale your offering.",
  },
];

const metrics = [
  {
    icon: "🎯",
    label: "Sarah's Goal — Body Recomposition",
    value: "Week 6 of 12 · On track",
    progress: 50,
    highlight: false,
  },
  {
    icon: "🔥",
    label: "This week's volume",
    value: "24,500 lbs lifted · +12% vs last week",
    progress: 78,
    highlight: false,
  },
  {
    icon: "💧",
    label: "Nutrition adherence",
    value: "91% this month — Personal best",
    progress: 91,
    highlight: false,
  },
  {
    icon: "💰",
    label: "Monthly recurring revenue",
    value: "$6,240  +18% MoM",
    progress: null,
    highlight: true,
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="py-24 px-6 bg-muted/20 border-y border-border/30"
    >
      <div className="max-w-7xl mx-auto">
        <SectionLabel>How it works</SectionLabel>
        <h2 className="mt-3 text-4xl md:text-5xl font-extrabold tracking-tighter leading-tight">
          Set up in minutes.{" "}
          <span className="text-primary">Scale for years.</span>
        </h2>

        <div className="mt-14 grid lg:grid-cols-2 gap-16 items-center">
          {/* Steps */}
          <ol className="space-y-9">
            {steps.map((s) => (
              <li key={s.num} className="flex gap-5">
                <div className="shrink-0 size-10 rounded-full border border-primary/30 bg-primary/10 text-primary font-extrabold text-sm flex items-center justify-center">
                  {s.num}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">{s.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* Metrics visual */}
          <div className="rounded-2xl border border-border/50 bg-card p-6 space-y-3 relative overflow-hidden">
            {/* Glow */}
            <div
              aria-hidden
              className="absolute -top-10 -right-10 size-48 rounded-full bg-primary/10 blur-3xl pointer-events-none"
            />
            {metrics.map((m) => (
              <div
                key={m.label}
                className={`rounded-xl border p-4 flex gap-4 items-start ${
                  m.highlight
                    ? "bg-primary/8 border-primary/25"
                    : "bg-muted/30 border-border/40"
                }`}
              >
                <span className="text-xl mt-0.5">{m.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] text-muted-foreground mb-1">{m.label}</p>
                  <p
                    className={`text-sm font-semibold ${
                      m.highlight ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {m.value}
                  </p>
                  {m.progress !== null && (
                    <div className="mt-2 h-1 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${m.progress}%` }}
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
