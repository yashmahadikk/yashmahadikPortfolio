import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { AgarEconomicsCalculator } from "@/components/agar-economics-calculator"
import { CsvImportExample } from "@/components/csv-import-example"
import { EmailMatchThresholdExplorer } from "@/components/email-match-threshold-explorer"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import type { NewCaseStudy, NewCaseStudySection } from "@/lib/new-case-studies"

function SectionBody({ section }: { section: NewCaseStudySection }) {
  return (
    <section id={section.id} className="scroll-mt-28 border-t border-border py-9 md:py-12">
      <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">{section.eyebrow}</p>
      <h2 className="mb-5 text-balance font-serif text-2xl leading-tight text-foreground sm:text-3xl">{section.title}</h2>
      <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
        {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {section.bullets && (
          <ul className="list-disc flex flex-col gap-2 pl-5">
            {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>
        )}
        {section.table && (
          <div className="overflow-x-auto border border-border">
            <table className="w-full min-w-[620px] text-left text-sm">
              <caption className="sr-only">{section.table.caption}</caption>
              <thead className="bg-muted text-foreground"><tr>{section.table.headers.map((header) => <th key={header} scope="col" className="p-3 font-semibold">{header}</th>)}</tr></thead>
              <tbody className="divide-y divide-border">
                {section.table.rows.map((row) => <tr key={row.join("|")}>{row.map((cell, index) => index === 0 ? <th key={cell} scope="row" className="p-3 text-foreground">{cell}</th> : <td key={cell} className="p-3">{cell}</td>)}</tr>)}
              </tbody>
            </table>
          </div>
        )}
        {section.note && <aside className="border-l-2 border-primary bg-muted/60 px-4 py-3 text-sm text-foreground">{section.note}</aside>}
      </div>
    </section>
  )
}

function InteractiveSection({ slug }: { slug: string }) {
  if (slug === "email-lookup-confidence") return <EmailMatchThresholdExplorer />
  if (slug === "agar-unit-economics") return <AgarEconomicsCalculator />
  if (slug === "csv-import-activation") return <CsvImportExample />
  return null
}

export function NewCaseStudyPage({ study }: { study: NewCaseStudy }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto w-full max-w-[1600px] px-5 pb-16 pt-24 md:px-8 md:pt-28 lg:px-12">
        <article className="mx-auto max-w-6xl">
          <Link href="/case-studies" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            <ArrowLeft aria-hidden="true" size={16} /> Back to case studies
          </Link>
          <header className="border-b border-border pb-8 md:pb-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-primary">{study.contentType} · {study.projectStage}</p>
            <h1 className="max-w-4xl text-balance font-serif text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl">{study.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{study.description}</p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">Evidence boundary:</span>{" "}{study.evidenceNote}</p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {study.references.map((reference) => <a key={reference.href} href={reference.href} target={reference.href.startsWith("http") ? "_blank" : undefined} rel={reference.href.startsWith("http") ? "noopener noreferrer" : undefined} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{reference.label}<ArrowUpRight aria-hidden="true" size={15} /></a>)}
            </div>
          </header>

          <div className="grid gap-10 pt-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
            <nav aria-label="On this page" className="h-fit lg:sticky lg:top-24">
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">On this page</p>
              <ol className="flex flex-col gap-2 border-l border-border pl-4">
                <li><a href="#decision" className="text-sm leading-relaxed text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">60-second read</a></li>
                {study.sections.map((section) => <li key={section.id}><a href={`#${section.id}`} className="text-sm leading-relaxed text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{section.title}</a></li>)}
                {study.interaction && <li><a href="#interactive-model" className="text-sm leading-relaxed text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{study.interactionLabel}</a></li>}
              </ol>
            </nav>

            <div className="min-w-0 max-w-[74ch]">
              <section id="decision" className="mb-8 border-b border-border pb-7">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">60-second read</p>
                <p className="text-lg leading-relaxed text-foreground">{study.decision}</p>
              </section>
              {study.sections.map((section, index) => (
                <div key={section.id}>
                  <SectionBody section={section} />
                  {study.interactionAfter === index && study.interaction && (
                    <div id="interactive-model" className="scroll-mt-28 py-6">
                      <InteractiveSection slug={study.id} />
                    </div>
                  )}
                </div>
              ))}
              <section className="border-t border-border py-9">
                <h2 className="mb-4 font-serif text-2xl text-foreground">Sources and related work</h2>
                {study.references.length === 0 && study.relatedEntries.length === 0 ? (
                  <p className="text-sm leading-relaxed text-muted-foreground">No public prototype or source link is included. The project remains private; this page describes only the proposed research plan.</p>
                ) : (
                  <ul className="flex flex-col gap-2">
                    {study.references.map((reference) => <li key={`source-${reference.href}`}><a href={reference.href} target={reference.href.startsWith("http") ? "_blank" : undefined} rel={reference.href.startsWith("http") ? "noopener noreferrer" : undefined} className="text-sm text-primary underline underline-offset-4">{reference.label}</a></li>)}
                    {study.relatedEntries.map((related) => <li key={related.id}><Link href={related.link} className="text-sm text-primary underline underline-offset-4">{related.title}</Link></li>)}
                  </ul>
                )}
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
