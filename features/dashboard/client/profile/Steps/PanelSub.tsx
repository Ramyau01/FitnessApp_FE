export function PanelSub({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm text-muted-foreground leading-relaxed mb-1">
      {children}
    </p>
  );
}
