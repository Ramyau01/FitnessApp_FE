import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { SectionLabel } from "./SectionLabel";

type Plan = {
  tier: string;
  price: number;
  period: string;
  desc: string;
  features: string[];
  cta: string;
  href: string;
  featured?: boolean;
};

const plans: Plan[] = [
  {
    tier: "Starter",
    price: 29,
    period: "per month · up to 10 clients",
    desc: "Perfect for trainers just launching their online business.",
    features: [
      "Up to 10 active clients",
      "Workout & program builder",
      "In-app messaging",
      "Payment collection",
      "Basic analytics",
    ],
    cta: "Get started free",
    href: "/sign-up?plan=starter",
  },
  {
    tier: "Pro",
    price: 79,
    period: "per month · up to 50 clients",
    desc: "For established coaches ready to scale their revenue and impact.",
    features: [
      "Up to 50 active clients",
      "Everything in Starter",
      "Nutrition & macro tracking",
      "Video check-ins",
      "Custom branded app",
      "Advanced analytics",
      "Automated check-in nudges",
    ],
    cta: "Start 30-day free trial",
    href: "/sign-up?plan=pro",
    featured: true,
  },
  {
    tier: "Business",
    price: 179,
    period: "per month · unlimited clients",
    desc: "For coaching businesses with multiple trainers and large rosters.",
    features: [
      "Unlimited clients",
      "Everything in Pro",
      "Multiple trainer seats",
      "Team management",
      "API access",
      "Priority support",
    ],
    cta: "Contact sales",
    href: "/contact",
  },
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="py-24 px-6 bg-muted/10 border-y border-border/30"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center">
          <SectionLabel>Pricing</SectionLabel>
          <h2 className="mt-3 text-4xl md:text-5xl font-extrabold tracking-tighter">
            Simple pricing.{" "}
            <span className="text-primary">No surprises.</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-sm mx-auto text-sm leading-relaxed">
            All plans include the client app, workout builder, and core analytics.
            Upgrade as you grow.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-3 gap-5">
          {plans.map((plan) => (
            <div
              key={plan.tier}
              className={cn(
                "relative rounded-2xl border p-8 flex flex-col transition-transform hover:-translate-y-1 duration-200",
                plan.featured
                  ? "border-primary/50 bg-primary/[0.04]"
                  : "border-border/50 bg-card/60"
              )}
            >
              {plan.featured && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 text-[11px] font-bold shadow-md">
                  Most Popular
                </Badge>
              )}

              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">
                {plan.tier}
              </p>
              <div className="flex items-baseline gap-0.5 mb-1">
                <span className="text-sm text-muted-foreground">$</span>
                <span className="text-4xl font-extrabold tracking-tighter text-foreground">
                  {plan.price}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mb-4">{plan.period}</p>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                {plan.desc}
              </p>

              <ul className="space-y-2.5 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-0.5 shrink-0">✓</span>
                    <span className="text-foreground/80">{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.featured ? "default" : "outline"}
                className="w-full"
                asChild
              >
                <Link href={plan.href}>{plan.cta}</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
