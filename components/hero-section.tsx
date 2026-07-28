import Image from "next/image"
import { ShieldCheck, Clock, BadgeCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

const badges = [
  { icon: ShieldCheck, label: "Licensed & insured" },
  { icon: Clock, label: "24/7 emergency call-outs" },
  { icon: BadgeCheck, label: "15+ years experience" },
]

export function HeroSection() {
  return (
    <section id="top" className="border-b border-border">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
            Residential &amp; commercial electrician
          </span>
          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            Reliable electrical work, done right the first time.
          </h1>
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            Sajid Hussain Electrical delivers safe, tidy, and dependable electrical services for homes and businesses —
            from small repairs to full installations.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" nativeButton={false} render={<a href="#contact" />}>
              Request a free quote
            </Button>
            <Button
              variant="outline"
              size="lg"
              nativeButton={false}
              render={<a href="#services" />}
            >
              View services
            </Button>
          </div>
          <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-3">
            {badges.map((b) => (
              <li key={b.label} className="flex items-center gap-2 text-sm text-muted-foreground">
                <b.icon className="h-4 w-4 text-primary" aria-hidden="true" />
                {b.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-border bg-muted md:aspect-square">
          <Image
            src="/hero-electrician.png"
            alt="Electrician installing an electrical panel in a modern home"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  )
}
