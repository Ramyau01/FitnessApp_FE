"use client"

import { ArrowRight, ArrowUpRight, ImageIcon } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"

interface NewsItem {
  label: string
  href: string
}

const NEWS_ITEMS: NewsItem[] = [
  { label: "AI Assistant Launch", href: "#" },
  { label: "New Integrations Hub", href: "#" },
  { label: "Mobile App Beta", href: "#" },
]

export default function HeroAnnouncement() {
  return (
    <section className="mx-auto w-full max-w-6xl p-4">
      <div className="overflow-hidden rounded-2xl border bg-card">
        <div className="grid lg:grid-cols-2">
          {/* Left — image placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex items-center p-6 lg:p-10"
          >
            <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-muted">
              <div className="relative flex items-center justify-center">
                <div className="absolute size-32 rounded-full border border-muted-foreground/[0.06]" />
                <div className="absolute size-20 rounded-full border border-muted-foreground/[0.08]" />
                <div className="absolute h-px w-40 bg-muted-foreground/[0.06]" />
                <div className="absolute h-40 w-px bg-muted-foreground/[0.06]" />
                <div className="flex size-12 items-center justify-center rounded-full border border-muted-foreground/[0.08] bg-background/60">
                  <ImageIcon className="size-5 text-muted-foreground/40" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col justify-center px-8 py-10 sm:px-12 lg:px-14 lg:py-12"
          >
            {/* Announcement pill */}
            <div className="mb-6">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border bg-muted/50 px-3 py-1 text-xs transition-colors hover:bg-muted"
              >
                <span className="size-1.5 rounded-full bg-foreground/60" />
                <span className="font-medium">What&apos;s new</span>
                <span className="text-muted-foreground">&middot;</span>
                <span className="text-muted-foreground">Version 3.0 is here</span>
                <ArrowUpRight className="size-3 text-muted-foreground" />
              </a>
            </div>

            {/* Headline */}
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              The smarter way
              <br />
              to build products
            </h1>

            {/* Subtitle */}
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
              Supercharge your workflow with intelligent automation, real-time collaboration, and
              powerful analytics.
            </p>

            {/* News links */}
            <div className="mt-8 space-y-2.5">
              <p className="text-xs font-medium text-muted-foreground">Latest updates</p>
              <ul className="space-y-2">
                {NEWS_ITEMS.map(item => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="inline-flex items-center gap-2 text-sm underline-offset-4 hover:underline"
                    >
                      <span className="size-1.5 shrink-0 rounded-full bg-muted-foreground/30" />
                      {item.label}
                      <ArrowRight className="size-3 text-muted-foreground" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex items-center gap-3">
              <Button className="w-[200px]">Get started free</Button>
              <Button className="w-[180px]" variant="ghost">
                See what&apos;s new
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
