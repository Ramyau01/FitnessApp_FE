import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="relative py-32 px-6 text-center overflow-hidden">
      {/* Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="w-[700px] h-[400px] rounded-full bg-primary/10 blur-[120px]" />
      </div>

      <h2 className="relative text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter leading-tight max-w-2xl mx-auto">
        Ready to build your coaching business?
      </h2>
      <p className="relative mt-5 text-muted-foreground max-w-sm mx-auto text-base leading-relaxed">
        Join thousands of trainers growing with FitFlow. Your first 30 days are
        completely free.
      </p>
      <div className="relative mt-9 flex flex-wrap gap-3 justify-center">
        <Button
          size="lg"
          className="h-12 px-8 text-base shadow-lg shadow-primary/20"
          asChild
        >
          <Link href="/sign-up">Start free trial — no card needed</Link>
        </Button>
        <Button size="lg" variant="outline" className="h-12 px-8 text-base" asChild>
          <Link href="/contact">Book a demo</Link>
        </Button>
      </div>
    </section>
  );
}
