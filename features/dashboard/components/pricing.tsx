/**
 * Plans by audience for a design review tool: three large audience tiles
 * (freelancer, studio, agency) sit in the header row as the tabs, the chosen
 * one pressed, and each opens its own three plans in cells that share
 * hairlines. Below `md` the cells become one plan at a time, picked in a
 * segment group, with the popular plan first.
 */
"use client";

import {
  Building2Icon,
  CheckIcon,
  type LucideIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Guides } from "@/components/ui/guides";
import {
  SegmentGroup,
  SegmentGroupItem,
  SegmentGroupItemText,
} from "@/components/ui/segment-group";
import { ShineButton } from "@/components/ui/shine-button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Plan {
  cta: string;
  description: string;
  /** What the list adds to: "Everything in Solo, plus". */
  featureHeading: string;
  features: string[];
  href: string;
  id: string;
  name: string;
  popular: boolean;
  /** Per editor a month; 0 is free, null is quoted on request. */
  price: number | null;
}

interface Audience {
  icon: LucideIcon;
  id: string;
  label: string;
  plans: Plan[];
  /** Under the tile's name: who the audience is. */
  who: string;
}

const CURRENCY = "$";

const AUDIENCES: Audience[] = [
  {
    icon: UserIcon,
    id: "freelancer",
    label: "Freelancer",
    plans: [
      {
        cta: "Start free",
        description: "Try it on a client or two.",
        featureHeading: "What's included",
        features: [
          "3 active projects",
          "Unlimited guest reviewers",
          "Pins, comments and versions",
          "Share a link, no sign-up",
        ],
        href: "#",
        id: "free",
        name: "Free",
        popular: false,
        price: 0,
      },
      {
        cta: "Start 14-day trial",
        description: "Every project, every client, one seat.",
        featureHeading: "Everything in Free, plus",
        features: [
          "Unlimited projects",
          "Side-by-side version compare",
          "Branded review links",
          "Client sign-off with a timestamp",
        ],
        href: "#",
        id: "solo",
        name: "Solo",
        popular: true,
        price: 9,
      },
      {
        cta: "Start 14-day trial",
        description: "For a client list that has grown up.",
        featureHeading: "Everything in Solo, plus",
        features: [
          "Review links on your own domain",
          "Approval reports as PDF",
          "Reminders for late reviewers",
          "Priority email support",
        ],
        href: "#",
        id: "solo-plus",
        name: "Solo Plus",
        popular: false,
        price: 15,
      },
    ],
    who: "Just you",
  },
  {
    icon: UsersIcon,
    id: "studio",
    label: "Studio",
    plans: [
      {
        cta: "Start 14-day trial",
        description: "A small team sharing one library.",
        featureHeading: "What's included",
        features: [
          "2 to 5 editors",
          "Shared asset library",
          "Review rounds with deadlines",
          "Slack and email alerts",
        ],
        href: "#",
        id: "duo",
        name: "Duo",
        popular: false,
        price: 19,
      },
      {
        cta: "Start 14-day trial",
        description: "Rounds, owners and sign-off for a full studio.",
        featureHeading: "Everything in Duo, plus",
        features: [
          "Up to 25 editors",
          "Review workflows with owners",
          "Project templates",
          "Activity feed per client",
        ],
        href: "#",
        id: "studio",
        name: "Studio",
        popular: true,
        price: 29,
      },
      {
        cta: "Start 14-day trial",
        description: "Control and history for a bigger bench.",
        featureHeading: "Everything in Studio, plus",
        features: [
          "Single sign-on with SAML",
          "Audit log, 1 year",
          "Roles and project permissions",
          "Priority chat support",
        ],
        href: "#",
        id: "studio-plus",
        name: "Studio Plus",
        popular: false,
        price: 39,
      },
    ],
    who: "2 to 25 editors",
  },
  {
    icon: Building2Icon,
    id: "agency",
    label: "Agency",
    plans: [
      {
        cta: "Start 14-day trial",
        description: "Client portals for a handful of accounts.",
        featureHeading: "What's included",
        features: [
          "5 client portals",
          "Per-client branding",
          "Guest reviewers on every portal",
          "Invoices per portal, as PDF",
        ],
        href: "#",
        id: "shop",
        name: "Shop",
        popular: false,
        price: 39,
      },
      {
        cta: "Start 14-day trial",
        description: "A portal for every client you take on.",
        featureHeading: "Everything in Shop, plus",
        features: [
          "Unlimited client portals",
          "Portals on your own domain",
          "Cross-client dashboard",
          "Approval history per client",
        ],
        href: "#",
        id: "agency",
        name: "Agency",
        popular: true,
        price: 49,
      },
      {
        cta: "Talk to us",
        description: "Networks of studios under one contract.",
        featureHeading: "Everything in Agency, plus",
        features: [
          "White-label portals, no Framewell mark",
          "Single sign-on and SCIM",
          "Dedicated success manager",
          "Custom contract and invoicing",
        ],
        href: "#",
        id: "network",
        name: "Network",
        popular: false,
        price: null,
      },
    ],
    who: "Clients and teams",
  },
];

/** The plan each audience opens on a phone: the popular one. */
const FIRST_PLANS = Object.fromEntries(
  AUDIENCES.map((audience) => [
    audience.id,
    (audience.plans.find((plan) => plan.popular) ?? audience.plans[0])?.id ??
      "",
  ])
);

const TINT = "bg-[color-mix(in_oklab,var(--muted)_60%,var(--background))]";

/** The tile: a flat cell on the group's hairlines; the pressed one is tinted and capped by a line. */
const TILE =
  "group/tile relative h-auto flex-none flex-col items-start justify-start gap-1 whitespace-normal rounded-none border-0 bg-background px-3 py-2.5 text-start sm:px-4 sm:py-3 data-active:bg-[color-mix(in_oklab,var(--muted)_60%,var(--background))] data-active:shadow-none dark:data-active:border-transparent dark:data-active:bg-[color-mix(in_oklab,var(--muted)_60%,var(--background))]";

/** The tabs' own indicator is hidden: the tile draws its own cap. */
const TILES =
  "grid h-auto w-full grid-cols-3 items-stretch gap-px rounded-none border bg-border p-0 md:w-136 ";

/** Fades and lifts in on first paint (the header only: panels that tabs toggle never replay it). */
const ENTER =
  "transition-[opacity,translate] duration-500 ease-out starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none";

const PlanCell = ({ plan, shown }: { plan: Plan; shown: boolean }) => (
  <div
    className={cn(
      "flex flex-col gap-6 bg-background p-6 max-md:col-start-1 max-md:row-start-1 sm:p-8 md:row-span-3 md:grid md:grid-rows-subgrid",
      plan.popular && TINT,
      shown ? null : "max-md:invisible"
    )}
  >
    <div className="flex flex-col items-start gap-2">
      <div className="flex min-h-6 items-center gap-3">
        <h3 className="font-semibold text-2xl tracking-tight">{plan.name}</h3>
        {plan.popular ? (
          <Badge pill variant="outline">
            Most chosen
          </Badge>
        ) : null}
      </div>
      <p className="text-pretty text-muted-foreground text-sm">
        {plan.description}
      </p>
    </div>

    <div className="flex flex-col gap-4">
      {plan.price === null ? (
        <p className="font-semibold text-4xl tracking-tight sm:text-5xl">
          Custom
        </p>
      ) : (
        <p className="flex items-baseline gap-1">
          <span
            className="font-semibold text-4xl tabular-nums tracking-tight sm:text-5xl"
            dir="ltr"
          >
            {plan.price === 0 ? "Free" : `${CURRENCY}${plan.price}`}
          </span>
          {plan.price === 0 ? null : (
            <span className="flex items-baseline">
              <bdi aria-hidden="true" className="text-muted-foreground text-sm">
                /editor/mo
              </bdi>
              <span className="sr-only">per editor per month</span>
            </span>
          )}
        </p>
      )}
      <ShineButton
        className="w-full"
        nativeButton={false}
        render={<a href={plan.href} />}
        size="lg"
        variant={plan.popular ? "default" : "outline"}
      >
        {plan.cta}
        <span className="sr-only">, {plan.name} plan</span>
      </ShineButton>
    </div>

    <div className="flex flex-col gap-3">
      <p className="font-medium text-sm">{plan.featureHeading}</p>
      <ul className="flex flex-col gap-2.5">
        {plan.features.map((feature) => (
          <li
            className="flex items-start gap-2.5 text-muted-foreground text-sm"
            key={feature}
          >
            <CheckIcon
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-foreground"
            />
            <bdi>{feature}</bdi>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const AudiencePanel = ({
  audience,
  onPick,
  picked,
}: {
  audience: Audience;
  onPick: (audience: string, plan: string | null) => void;
  picked: string | undefined;
}) => (
  <>
    <Guides marks="corners" rules="none" sides={false} />
    <div className="border-b p-4 md:hidden">
      <SegmentGroup
        aria-label={`${audience.label} plans`}
        className={cn(
          "w-full gap-0 rounded-full border p-0.5 *:data-[slot=segment-group-indicator]:bg-background *:data-[slot=segment-group-indicator]:shadow-xs",
          TINT
        )}
        onValueChange={(details) => onPick(audience.id, details.value)}
        value={picked ?? ""}
      >
        {audience.plans.map((plan) => (
          <SegmentGroupItem
            className="flex-1 justify-center px-2 py-1.5 text-center font-medium text-sm"
            key={plan.id}
            value={plan.id}
          >
            <SegmentGroupItemText>{plan.name}</SegmentGroupItemText>
          </SegmentGroupItem>
        ))}
      </SegmentGroup>
    </div>
    <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-3">
      {audience.plans.map((plan) => (
        <PlanCell key={plan.id} plan={plan} shown={picked === plan.id} />
      ))}
    </div>
  </>
);

const PricingAudienceTabs = () => {
  const [picked, setPicked] = useState<Record<string, string>>(FIRST_PLANS);

  const pick = (audience: string, plan: string | null) => {
    if (plan) {
      setPicked((previous) => ({ ...previous, [audience]: plan }));
    }
  };

  return (
    <section className="relative overflow-x-clip px-4 sm:px-6">
      <div className="relative mx-auto w-full max-w-6xl py-12 md:py-16">
        <Guides bleed marks="top" rules="top" />

        <Tabs className="gap-0" defaultValue="freelancer">
          <div
            className={cn(
              "flex flex-col gap-5 px-6 pb-6 sm:px-8 md:flex-row md:items-start md:justify-between md:gap-12 md:pb-8",
              ENTER
            )}
          >
            <div className="flex max-w-xl flex-col gap-3">
              <h2 className="text-balance font-semibold text-2xl tracking-tight sm:text-3xl md:text-4xl">
                Priced for how you work
              </h2>
              <p className="text-pretty text-muted-foreground">
                <span className="font-medium text-foreground">
                  Design review for freelancers, studios and agencies.
                </span>{" "}
                Pick yours.
              </p>
            </div>
            <TabsList aria-label="Audience" className={TILES} variant="default">
              {AUDIENCES.map((audience) => (
                <TabsTrigger
                  className={TILE}
                  key={audience.id}
                  value={audience.id}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 bg-foreground opacity-0 transition-opacity group-data-active/tile:opacity-100"
                  />
                  <audience.icon
                    aria-hidden="true"
                    className="size-4 sm:size-6"
                  />
                  <span className="font-semibold text-base tracking-tight">
                    {audience.label}
                  </span>
                  <span className="font-normal text-muted-foreground text-xs max-sm:hidden">
                    {audience.who}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* Every audience's panel, unseen and inert, shares the open
              panel's cell: the tallest sets the height, so choosing a tile
              or a plan never moves the page. */}
          <div className="grid">
            <div
              aria-hidden="true"
              className="invisible col-start-1 row-start-1 grid"
              inert
            >
              {AUDIENCES.map((audience) => (
                <div
                  className="relative col-start-1 row-start-1 border-y"
                  key={audience.id}
                >
                  <AudiencePanel
                    audience={audience}
                    onPick={pick}
                    picked={picked[audience.id]}
                  />
                </div>
              ))}
            </div>
            {AUDIENCES.map((audience) => (
              <TabsContent
                className="relative col-start-1 row-start-1 border-y"
                key={audience.id}
                value={audience.id}
              >
                <AudiencePanel
                  audience={audience}
                  onPick={pick}
                  picked={picked[audience.id]}
                />
              </TabsContent>
            ))}
          </div>
        </Tabs>

        <p className="px-6 pt-6 text-muted-foreground text-xs sm:px-8">
          Prices in US dollars per editor each month. Reviewers are always free,
          and every paid plan starts with a 14-day trial.
        </p>
      </div>
    </section>
  );
};
