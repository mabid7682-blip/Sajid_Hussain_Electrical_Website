const stats = [
  { value: "15+", label: "Years experience" },
  { value: "1,200+", label: "Jobs completed" },
  { value: "100%", label: "Certified & compliant" },
]

export function AboutSection() {
  return (
    <section id="about" className="border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div className="flex flex-col gap-6">
          <p className="text-sm font-medium text-primary">About</p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Straightforward, honest electrical work you can rely on.
          </h2>
          <div className="flex flex-col gap-4 text-pretty leading-relaxed text-muted-foreground">
            <p>
              I&apos;m Sajid Hussain, a fully qualified electrician serving homeowners and businesses across the local
              area. I started this business on a simple principle: turn up on time, do quality work, and leave every
              job clean and safe.
            </p>
            <p>
              Every installation is completed to current wiring regulations and backed by clear communication and fair,
              upfront pricing — no surprises, no cutting corners.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 self-center sm:grid-cols-3 md:grid-cols-1">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-1 rounded-xl border border-border bg-card p-6"
            >
              <span className="text-3xl font-semibold tracking-tight">{stat.value}</span>
              <span className="text-sm text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
