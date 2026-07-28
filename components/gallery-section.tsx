import Image from "next/image"

const projects = [
  {
    src: "/work-panel-upgrade.png",
    title: "Consumer unit upgrade",
    location: "Residential — full rewire",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/work-lighting.png",
    title: "Recessed LED lighting",
    location: "Residential — living space",
    span: "",
  },
  {
    src: "/work-ev-charger.png",
    title: "EV charger installation",
    location: "Residential — garage",
    span: "",
  },
  {
    src: "/work-commercial.png",
    title: "Office fit-out",
    location: "Commercial — track lighting",
    span: "md:col-span-2",
  },
]

export function GallerySection() {
  return (
    <section id="work" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary">Recent work</p>
            <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
              A selection of completed projects.
            </h2>
          </div>
          <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
            Neat, safe, and finished with care — here&apos;s a look at some recent installations and upgrades.
          </p>
        </div>

        <div className="mt-12 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {projects.map((project, index) => (
            <figure
              key={project.title}
              className={`group relative overflow-hidden rounded-xl border border-border bg-muted ${project.span}`}
            >
              <Image
                src={project.src || "/placeholder.svg"}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
                loading={index === 0 ? "eager" : "lazy"}
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/70 to-transparent p-4">
                <p className="text-sm font-semibold text-background">{project.title}</p>
                <p className="text-xs text-background/80">{project.location}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
