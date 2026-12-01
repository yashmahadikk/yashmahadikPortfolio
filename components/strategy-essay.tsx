import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

type Chapter = { id: string; label: string; title: string; body: ReactNode }

export function Source({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} className="font-medium text-foreground underline decoration-primary underline-offset-4 hover:text-primary">{children}</a>
}

export function StrategyEssay({ title, topic, lead, scope, facts, chapters }: {
  title: string; topic: string; lead: string; scope: string
  facts: [string, string][]; chapters: Chapter[]
}) {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />
      <article className="mx-auto w-full max-w-6xl px-5 pb-16 pt-28 md:px-8 md:pt-36">
        <Link href="/case-studies" className="mb-10 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft size={16} aria-hidden="true" /> Back to Case Studies</Link>
        <header className="grid gap-10 border-b border-border pb-12 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-16">
          <div>
            <p className="mb-5 font-mono text-sm uppercase tracking-wider text-primary">{topic}</p>
            <h1 className="max-w-4xl text-balance font-serif text-4xl leading-tight tracking-tight md:text-6xl">{title}</h1>
            <p className="mt-7 max-w-3xl text-pretty text-lg leading-relaxed">{lead}</p>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">{scope}</p>
          </div>
          <dl className="flex flex-col gap-5 border-t border-border pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            {facts.map(([term, value]) => <div key={term}><dt className="font-mono text-sm uppercase tracking-wider text-muted-foreground">{term}</dt><dd className="mt-2 text-sm leading-relaxed">{value}</dd></div>)}
          </dl>
        </header>
        <div className="grid gap-12 py-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
          <nav aria-label="Case study contents" className="h-fit lg:sticky lg:top-28">
            <p className="mb-4 font-mono text-sm uppercase tracking-wider text-muted-foreground">On this page</p>
            <ul className="flex flex-col gap-2 border-l border-border pl-4">
              {chapters.map(({ id, label }) => <li key={id}><a href={`#${id}`} className="text-sm text-muted-foreground hover:text-foreground">{label}</a></li>)}
            </ul>
          </nav>
          <div className="min-w-0">
            {chapters.map(({ id, label, title: heading, body }) => (
              <section key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 border-t border-border py-10 md:py-14">
                <p className="mb-3 font-mono text-sm uppercase tracking-wider text-muted-foreground">{label}</p>
                <h2 id={`${id}-title`} className="mb-6 text-balance font-serif text-3xl tracking-tight md:text-4xl">{heading}</h2>
                <div className="flex max-w-prose flex-col gap-5 text-base leading-relaxed text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground">{body}</div>
              </section>
            ))}
            <Link href="/case-studies" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:text-primary">Explore more case studies <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  )
}
