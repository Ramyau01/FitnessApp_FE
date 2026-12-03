import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", active: true },
  { label: "Clients" },
  { label: "Programs" },
  { label: "Nutrition" },
  { label: "Payments" },
  { label: "Messages" },
  { label: "Analytics" },
];

const statCards = [
  { label: "Active Clients", value: "48", highlight: true },
  { label: "Revenue (MRR)", value: "$6,240" },
  { label: "Sessions Done", value: "312" },
];

const barHeights = [40, 55, 45, 70, 60, 85, 75];

const clients = [
  { initials: "SR", name: "Sarah R.", status: "On track", color: "text-primary bg-primary/10" },
  { initials: "MK", name: "Mike K.", status: "Check in", color: "text-amber-400 bg-amber-400/10" },
  { initials: "JL", name: "Jamie L.", status: "On track", color: "text-sky-400 bg-sky-400/10" },
];

export function DashboardPreview() {
  return (
    <div className="rounded-2xl border border-border/60 overflow-hidden shadow-2xl shadow-black/30 bg-card">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-4 py-3 bg-muted/40 border-b border-border/50">
        <span className="size-2.5 rounded-full bg-red-400" />
        <span className="size-2.5 rounded-full bg-yellow-400" />
        <span className="size-2.5 rounded-full bg-green-400" />
        <div className="mx-auto text-xs text-muted-foreground bg-background/60 rounded-md px-4 py-1 border border-border/40">
          app.fitflow.io/dashboard
        </div>
      </div>

      {/* App shell */}
      <div className="grid grid-cols-[200px_1fr] min-h-[360px] text-left">
        {/* Sidebar */}
        <aside className="border-r border-border/50 bg-background/40 p-4 hidden sm:block">
          <p className="text-sm font-bold text-primary mb-5">FitFlow</p>
          {navItems.map((item) => (
            <div
              key={item.label}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-lg text-xs mb-0.5 cursor-default",
                item.active
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span className="size-1.5 rounded-full bg-current" />
              {item.label}
            </div>
          ))}
        </aside>

        {/* Main content */}
        <div className="p-5">
          {/* Header row */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold">Overview — May 2025</p>
            <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 text-[10px]">
              ● Live
            </Badge>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            {statCards.map((c) => (
              <div
                key={c.label}
                className="rounded-xl border border-border/50 bg-muted/30 p-3"
              >
                <p className="text-[10px] text-muted-foreground mb-1">{c.label}</p>
                <p className={cn("text-lg font-extrabold tracking-tight", c.highlight && "text-primary")}>
                  {c.value}
                </p>
              </div>
            ))}
          </div>

          {/* Mini bar chart */}
          <div className="flex items-end gap-1 h-16 mb-4">
            {barHeights.map((h, i) => (
              <div
                key={i}
                className={cn(
                  "flex-1 rounded-t",
                  i === 5 ? "bg-primary" : "bg-primary/20"
                )}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>

          {/* Client rows */}
          <div className="space-y-1">
            {clients.map((c) => (
              <div
                key={c.name}
                className="flex items-center gap-3 py-2 border-b border-border/30 last:border-0"
              >
                <div className={cn("size-7 rounded-full flex items-center justify-center text-[10px] font-bold", c.color)}>
                  {c.initials}
                </div>
                <span className="flex-1 text-xs text-foreground">{c.name}</span>
                <span
                  className={cn(
                    "text-[10px] px-2 py-0.5 rounded-full",
                    c.status === "On track"
                      ? "bg-primary/10 text-primary"
                      : "bg-amber-400/10 text-amber-400"
                  )}
                >
                  {c.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
