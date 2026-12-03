const logos = ["Equinox", "Gold's Gym", "CrossFit HQ", "Planet Fitness", "YMCA", "Orangetheory"];

export function LogosSection() {
  return (
    <section className="py-12 px-6 border-y border-border/40 mt-20">
      <p className="text-center text-xs text-muted-foreground uppercase tracking-widest mb-7">
        Trusted by coaches at
      </p>
      <div className="flex flex-wrap justify-center gap-x-12 gap-y-5">
        {logos.map((name) => (
          <span
            key={name}
            className="text-sm font-bold tracking-tight text-muted-foreground/40 select-none"
          >
            {name}
          </span>
        ))}
      </div>
    </section>
  );
}
