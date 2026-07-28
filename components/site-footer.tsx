import { Zap } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="text-sm font-medium">Sajid Hussain Electrical</span>
        </div>
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Sajid Hussain Electrical. Licensed &amp; insured.
        </p>
      </div>
    </footer>
  )
}
