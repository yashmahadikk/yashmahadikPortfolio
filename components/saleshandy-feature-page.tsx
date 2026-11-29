import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { SaleshandyFeatureActions } from "@/components/saleshandy-feature-actions"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

type SaleshandyFeaturePageProps = {
  title: string
  subtitle: string
  description: string
  prototypeUrl: string
  prdUrl: string
  highlights: string[]
}

export function SaleshandyFeaturePage({
  title,
  subtitle,
  description,
  prototypeUrl,
  prdUrl,
  highlights,
}: SaleshandyFeaturePageProps) {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <section className="px-4 pb-8 pt-6 md:px-6 md:pb-14 md:pt-32">
        <div className="mx-auto max-w-5xl">
          <Link href="/work" className="mb-8 hidden items-center text-primary transition-colors hover:text-primary/80 md:inline-flex">
            <ArrowLeft aria-hidden="true" size={18} className="mr-2" />
            Back to Work
          </Link>
          <p className="mb-1 text-sm font-semibold tracking-wider text-primary md:mb-3">SALESHANDY · LEAD FINDER</p>
          <div className="mb-3 flex items-center gap-2 md:mb-4">
            <Link href="/work" aria-label="Back to work" className="inline-flex size-11 shrink-0 items-center justify-center rounded text-primary transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden">
              <ArrowLeft aria-hidden="true" size={18} />
            </Link>
            <h1 className="max-w-4xl text-balance text-2xl font-serif italic text-foreground md:text-6xl">{title}</h1>
          </div>
          <p className="mb-4 max-w-3xl text-base leading-relaxed text-muted-foreground md:mb-8 md:text-xl">{subtitle}</p>
          <p className="max-w-3xl text-base leading-relaxed text-foreground">{description}</p>
        </div>
      </section>
      <section className="px-4 pb-10 md:px-6 md:pb-20">
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-[1fr_280px] md:gap-8">
          <div className="rounded-md border border-border bg-card p-4 sm:rounded-2xl sm:p-8">
            <h2 className="mb-5 text-2xl font-serif text-foreground">What it does</h2>
            <ul className="flex flex-col gap-4">
              {highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-primary" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
          <SaleshandyFeatureActions
            prototypeUrl={prototypeUrl}
            prdUrl={prdUrl}
            project={title === "Email Lookup" ? "saleshandy-email-lookup" : "saleshandy-import-list"}
          />
        </div>
      </section>
      <Footer />
    </main>
  )
}
