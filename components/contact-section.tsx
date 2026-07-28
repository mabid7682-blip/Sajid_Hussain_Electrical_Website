"use client"

import type React from "react"
import { useState } from "react"
import { Phone, Mail, MapPin, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const contactDetails = [
  { icon: Phone, label: "Call", value: "0800 123 4567", href: "tel:08001234567" },
  { icon: Mail, label: "Email", value: "hello@sajidelectrical.com", href: "mailto:hello@sajidelectrical.com" },
  { icon: MapPin, label: "Area", value: "Greater metro area & surrounds", href: null },
]

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div className="flex flex-col gap-6">
          <p className="text-sm font-medium text-primary">Contact</p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Request a free, no-obligation quote.
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Tell me a little about your project and I&apos;ll get back to you promptly with next steps and an honest
            estimate.
          </p>

          <ul className="mt-2 flex flex-col gap-4">
            {contactDetails.map((item) => (
              <li key={item.label} className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-accent text-accent-foreground">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground">{item.label}</span>
                  {item.href ? (
                    <a href={item.href} className="text-sm font-medium transition-colors hover:text-primary">
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-sm font-medium">{item.value}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 md:p-8">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-12 text-center">
              <CheckCircle2 className="h-10 w-10 text-primary" aria-hidden="true" />
              <h3 className="text-lg font-semibold">Thanks — your request is in.</h3>
              <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                I&apos;ll be in touch shortly to discuss your project and arrange a quote.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none ring-ring/50 transition focus:ring-2"
                  placeholder="Jane Smith"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none ring-ring/50 transition focus:ring-2"
                    placeholder="you@example.com"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-sm font-medium">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none ring-ring/50 transition focus:ring-2"
                    placeholder="Optional"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="service" className="text-sm font-medium">
                  Service needed
                </label>
                <select
                  id="service"
                  name="service"
                  className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none ring-ring/50 transition focus:ring-2"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>Residential wiring</option>
                  <option>Commercial electrical</option>
                  <option>Panel / fuse upgrade</option>
                  <option>Lighting installation</option>
                  <option>EV charger install</option>
                  <option>Fault finding / repair</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Project details
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="rounded-md border border-input bg-background px-3 py-2 text-sm outline-none ring-ring/50 transition focus:ring-2"
                  placeholder="Tell me about the work you need done..."
                />
              </div>

              <Button type="submit" size="lg" className="mt-2 w-full">
                Send request
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
