import { ArrowDown } from "lucide-react"

type ScrollCueProps = {
  href: `#${string}`
  label: string
}

export function ScrollCue({ href, label }: ScrollCueProps) {
  return (
    <a
      href={href}
      aria-label={`Scroll to ${label}`}
      className="mx-auto mt-4 grid size-11 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <ArrowDown aria-hidden="true" size={16} />
    </a>
  )
}
