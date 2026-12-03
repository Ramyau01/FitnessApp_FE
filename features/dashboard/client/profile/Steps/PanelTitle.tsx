// ─── Shared label components ───────────────────────────────────────────────────

export function PanelTitle({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="text-2xl font-medium text-foreground mb-1.5 leading-snug">
      {children}
    </h1>
  );
}
