import { SectionLabel } from "./SectionLabel";

const features = [
  {
    icon: "🏋️",
    title: "Custom Program Builder",
    desc: "Drag-and-drop workout editor with sets, reps, RPE, tempo, and rest. Build once, assign to any client in seconds.",
  },
  {
    icon: "📊",
    title: "Real-Time Progress Tracking",
    desc: "Every lift, body metric, and habit streak updates live. Know who needs attention before they drop off.",
  },
  {
    icon: "🥗",
    title: "Nutrition & Macro Coaching",
    desc: "Build meal plans, scan food labels with AI, and track macros alongside training data — all in one client timeline.",
  },
  {
    icon: "💬",
    title: "In-App Messaging",
    desc: "Voice notes, video check-ins, and real-time chat. Automated nudges keep clients accountable between sessions.",
  },
  {
    icon: "💳",
    title: "Automated Payments",
    desc: "Collect recurring subscriptions, one-off packages, or session packs. Stripe-powered, fully automated.",
  },
  {
    icon: "📱",
    title: "Branded Client App",
    desc: "Your clients get a white-label mobile app with your brand, colors, and logo. Professional from day one.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6 max-w-7xl mx-auto w-full">
      <SectionLabel>Features</SectionLabel>
      <h2 className="mt-3 text-4xl md:text-5xl font-extrabold tracking-tighter leading-tight max-w-2xl">
        Everything you need to{" "}
        <span className="text-primary">run your coaching business</span>
      </h2>
      <p className="mt-4 text-muted-foreground max-w-lg leading-relaxed">
        From custom workout builders to automated billing — FitFlow handles the
        busywork so you can focus on coaching.
      </p>

      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((f) => (
          <div
            key={f.title}
            className="group rounded-2xl border border-border/50 bg-card/60 p-7 hover:border-primary/40 hover:bg-primary/[0.03] transition-all duration-200 hover:-translate-y-1"
          >
            <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-xl mb-5">
              {f.icon}
            </div>
            <h3 className="font-semibold text-base mb-2 text-foreground">{f.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
