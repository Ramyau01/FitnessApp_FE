import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DashboardPreview } from "./DashboardPreview";

const stats = [
  { value: "12K+", label: "Active trainers" },
  { value: "250K+", label: "Clients coached" },
  { value: "98%", label: "Trainer retention" },
  { value: "4.9★", label: "Average rating" },
];

export function HeroSection() {
  return (
    <section className="relative flex flex-col items-center text-center pt-36 pb-0 px-6 overflow-hidden">
      {/* Radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-start justify-center"
      >
        <div className="w-200 h-125 rounded-full bg-primary/10 blur-[120px] -translate-y-1/4" />
      </div>

      {/* Badge */}
      <Badge
        variant="outline"
        className="mb-6 gap-2 px-4 py-1.5 text-xs font-medium border-primary/30 text-primary bg-primary/5"
      >
        <span className="size-1.5 rounded-full bg-primary inline-block" />
        Trusted by 12,000+ fitness coaches
      </Badge>

      {/* Headline */}
      <h1 className="max-w-4xl text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-[1.05] text-foreground">
        The <span className="text-primary">all-in-one platform</span> built for
        serious trainers
      </h1>

      {/* Sub */}
      <p className="mt-6 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
        Deliver personalized programs, track client progress, collect payments,
        and scale your coaching business — all from one powerful dashboard.
      </p>

      {/* CTAs */}
      <div className="mt-9 flex flex-wrap gap-3 justify-center">
        <Button
          size="lg"
          className="h-12 px-7 text-base shadow-lg shadow-primary/20"
          asChild
        >
          <Link href="/sign-up">Start your free 30-day trial</Link>
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="h-12 px-7 text-base"
          asChild
        >
          <Link href="#how-it-works">Watch demo ▶</Link>
        </Button>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        No credit card required · Cancel anytime
      </p>

      {/* Stats */}
      <div className="mt-14 flex flex-wrap justify-center gap-x-10 gap-y-6 divide-x divide-border">
        {stats.map((s, i) => (
          <div key={s.label} className={`text-center ${i > 0 ? "pl-10" : ""}`}>
            <p className="text-2xl font-extrabold tracking-tight text-foreground">
              {s.value}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Dashboard preview */}
      <div className="mt-16 w-full max-w-5xl">
        <DashboardPreview />
        <Button>Sign Up</Button>
      </div>
    </section>
  );
}
