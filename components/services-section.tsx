import { Home, Building2, Zap, Lightbulb, PlugZap, ShieldAlert } from "lucide-react"

const services = [
  {
    icon: Home,
    title: "Residential wiring",
    description: "Rewires, new circuits, sockets, and switches for homes of any age or size.",
  },
  {
    icon: Building2,
    title: "Commercial electrical",
    description: "Fit-outs, maintenance, and compliant installations for offices and retail spaces.",
  },
  {
    icon: Zap,
    title: "Panel & fuse upgrades",
    description: "Consumer unit replacements and load upgrades to keep your property safe.",
  },
  {
    icon: Lightbulb,
    title: "Lighting installation",
    description: "Recessed, track, outdoor, and smart lighting installed cleanly and efficiently.",
  },
  {
    icon: PlugZap,
    title: "EV charger installs",
    description: "Home and workplace EV charging points fitted by a certified installer.",
  },
  {
    icon: ShieldAlert,
    title: "Fault finding & repairs",
    description: "Fast diagnosis and safe repair of faults, trips, and emergency issues.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary">Services</p>
          <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Everything your property needs, from one trusted electrician.
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Whether it&apos;s a quick repair or a full installation, every job is completed to a high standard and left
            clean and safe.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="flex flex-col gap-3 bg-card p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-accent text-accent-foreground">
                <service.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-base font-semibold">{service.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
