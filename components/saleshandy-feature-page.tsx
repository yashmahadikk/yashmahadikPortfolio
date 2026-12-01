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
  caseStudyUrl?: string
  caseStudyLabel?: string
  highlights: string[]
}

export function SaleshandyFeaturePage({
  title,
  subtitle,
  description,
  prototypeUrl,
  prdUrl,
  caseStudyUrl,
  caseStudyLabel = "Read the case study",
  highlights,
}: SaleshandyFeaturePageProps) {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <section className="px-6 pb-14 pt-32">
        <div className="mx-auto max-w-5xl">
          <Link href="/work" className="mb-8 inline-flex items-center text-primary transition-colors hover:text-primary/80">
            <ArrowLeft size={18} className="mr-2" />
            Back to Work
          </Link>
          <p className="mb-3 text-sm font-semibold tracking-wider text-primary">SALESHANDY · LEAD FINDER</p>
          <h1 className="mb-4 max-w-4xl text-balance text-4xl font-serif italic text-foreground md:text-6xl">{title}</h1>
          <p className="mb-8 max-w-3xl text-xl leading-relaxed text-muted-foreground">{subtitle}</p>
          <p className="max-w-3xl text-base leading-relaxed text-foreground">{description}</p>
        </div>
      </section>
      <section className="px-6 pb-20">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[1fr_280px]">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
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
          <div className="flex flex-col gap-4">
            <SaleshandyFeatureActions
              prototypeUrl={prototypeUrl}
              prdUrl={prdUrl}
              project={title === "Email Lookup" ? "saleshandy-email-lookup" : "saleshandy-import-list"}
            />
            {caseStudyUrl && <Link href={caseStudyUrl} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{caseStudyLabel}<ArrowLeft aria-hidden="true" size={15} className="rotate-180" /></Link>}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
