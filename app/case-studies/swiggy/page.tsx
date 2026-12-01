import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export const metadata: Metadata = {
  title: "Swiggy reviews: reducing contribution effort without manufacturing opinions | Yash Mahadik",
  description: "A product study of editable voice transcription, review quality, and a proposed test that separates contribution effort from shopper trust.",
}

const sections = [["job", "The review job"], ["evidence", "Evidence and limits"], ["flow", "A safer contribution flow"], ["experiment", "How to test it"], ["impact", "Economic discipline"], ["decision", "Decision and guardrails"]]

export default function SwiggyCaseStudyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto w-full max-w-[1600px] px-5 pb-16 pt-24 md:px-8 md:pt-28 lg:px-12">
        <article className="mx-auto max-w-6xl">
          <Link href="/case-studies" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><ArrowLeft aria-hidden="true" size={16} /> Back to case studies</Link>
          <header className="border-b border-border pb-8 md:pb-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">Independent product research · Reviews and trust</p>
            <h1 className="max-w-4xl text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">Swiggy reviews: reducing contribution effort without manufacturing opinions</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">The product opportunity is not “more text at any cost.” It is helping a customer share a specific, faithful account of their own order with less effort—and helping the next customer interpret it honestly.</p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">Evidence boundary:</span> The source materials include research percentages but do not provide the full sample, recruitment, or method. No causal conversion or GOV impact is claimed.</p>
          </header>
          <div className="grid gap-10 pt-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
            <nav aria-label="On this page" className="h-fit lg:sticky lg:top-24"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">On this page</p><ol className="flex flex-col gap-2 border-l border-border pl-4">{sections.map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{label}</a></li>)}</ol></nav>
            <div className="min-w-0 max-w-[74ch]">
              <section className="mb-8 border-b border-border pb-7"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">60-second read</p><p className="text-lg leading-relaxed text-foreground">Prototype an editable transcript of a customer&apos;s own words, with a text alternative and clear separation between food/restaurant feedback and delivery/packaging feedback. Measure qualified reviews per eligible order and correction burden first; downstream shopper effects require a separate test.</p></section>

              <section id="job" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">01 / Customer job</p>
                <h2 className="mb-5 font-serif text-3xl">Make a useful review easier to contribute</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>A rating is fast but may not tell another diner what to expect. A detailed review can be helpful but takes more time and thought. The design challenge is to reduce contribution effort while preserving the customer&apos;s meaning and making responsibility clear: the restaurant controls preparation and food, while delivery and packaging may involve a different part of the service.</p>
                  <p>A useful review is relevant to the decision, specific enough to be interpreted, faithful to what the customer experienced, and helpful to a reader. Review count alone is a weak success measure. More submissions that are generic, duplicated, or misleading could reduce trust rather than improve it.</p>
                </div>
              </section>

              <section id="evidence" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">02 / Evidence and limits</p>
                <h2 className="mb-5 font-serif text-3xl">Treat supplied research as directional, not universal</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>The existing materials describe friction around time, perceived value, and recall, and propose voice input and topical prompts. They also contain percentages without the sample, recruitment method, question wording, or field dates needed to understand who those results represent. I retain the research as a reason to investigate effort, not as a population estimate such as “everyone rates but never writes.”</p>
                  <p>Competitor review can help identify interaction patterns, but it does not prove that more reviews cause menu-page conversion. A customer may trust a truthful negative review and decide not to order; that is not automatically a product failure. The product should optimize for trustworthy decisions, not suppress negative information to protect a conversion metric.</p>
                </div>
              </section>

              <section id="flow" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">03 / Interaction proposal</p>
                <h2 className="mb-5 font-serif text-3xl">Transcribe the customer; do not write their opinion for them</h2>
                <ol className="flex flex-col gap-4">
                  <li className="border-l-2 border-primary pl-4"><h3 className="font-semibold text-foreground">Choose what the feedback is about</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">Separate food and restaurant experience from delivery, packaging, or order accuracy so feedback reaches the right owner.</p></li>
                  <li className="border-l-2 border-primary pl-4"><h3 className="font-semibold text-foreground">Speak or type</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">Microphone use is optional and explained. Typing remains a complete alternative, with language support only where the service can handle it reliably.</p></li>
                  <li className="border-l-2 border-primary pl-4"><h3 className="font-semibold text-foreground">Review and edit the transcript</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">Show the customer&apos;s own words before submission. Make transcription errors easy to correct, and never turn a star rating or other people&apos;s reviews into a fabricated personal account.</p></li>
                  <li className="border-l-2 border-primary pl-4"><h3 className="font-semibold text-foreground">Submit with control</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">Explain moderation, consent, retention, and deletion. The person chooses whether to submit; no reward or nudge should pressure a positive rating.</p></li>
                </ol>
                <p className="mt-5 leading-relaxed text-muted-foreground">The design should support microphone denial, silent environments, transcription failure, unsupported languages, correction, cancellation, and safe moderation. A voice flow that cannot recover gracefully should fall back to text rather than block a review.</p>
              </section>

              <section id="experiment" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">04 / Proposed experiment</p>
                <h2 className="mb-5 font-serif text-3xl">Evaluate contributor effort before downstream shopper effects</h2>
                <p className="mb-5 leading-relaxed text-muted-foreground">Start with a usability test of the existing flow and an editable transcription concept. If the interaction is understandable and safe, compare it with the current review flow for eligible completed orders. Reviews are shared across customers and restaurants, so assignment should account for spillover: a review written by one participant may affect decisions by users in another variant.</p>
                <div className="overflow-x-auto border border-border">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <caption className="sr-only">Proposed measures for review contribution and trust</caption>
                    <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">Measure</th><th scope="col" className="p-3">Definition to set</th><th scope="col" className="p-3">Why it matters</th></tr></thead>
                    <tbody className="divide-y divide-border text-muted-foreground">
                      <tr><th scope="row" className="p-3 text-foreground">Qualified review rate</th><td className="p-3">Useful, approved reviews per eligible order</td><td className="p-3">Separates quality from raw volume</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Correction burden</th><td className="p-3">Edits and time needed to make a transcript accurate</td><td className="p-3">Tests whether voice actually reduces effort</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Abandonment and moderation</th><td className="p-3">Stage-specific exits and rejection reasons</td><td className="p-3">Reveals flow and trust failures</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Reader helpfulness</th><td className="p-3">A defined signal from exposed readers</td><td className="p-3">Checks whether reviews help decisions</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-5 leading-relaxed text-muted-foreground">A later shopper experiment should separately measure decision quality and account for the shared review pool. Do not infer causal order lift from correlation between review availability and menu conversion. Do not use cart abandonment after a truthful negative review as a failure guardrail by itself.</p>
              </section>

              <section id="impact" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">05 / Economic discipline</p>
                <h2 className="mb-5 font-serif text-3xl">Remove the unsupported GOV headline</h2>
                <p className="leading-relaxed text-muted-foreground">The previous $800M annual GOV figure depended on an assumed conversion relationship and a broad population. A review-flow concept does not establish that relationship. A responsible model would need the eligible exposed orders, a measured causal change, baseline order frequency and average order value for that population, and explicit treatment of discounting and overlap. None is supplied, so I removed the headline rather than recast it as a forecast.</p>
              </section>

              <section id="decision" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">06 / Decision</p>
                <h2 className="mb-5 font-serif text-3xl">Keep the customer in control</h2>
                <p className="leading-relaxed text-muted-foreground">The next decision is whether editable transcription improves qualified contribution enough to justify microphone permissions, language support, moderation work, and privacy obligations. If correction burden stays high or customers do not trust the transcript, improve the text experience instead. If reviews become easier but less faithful, do not scale them.</p>
                <aside className="mt-5 border-l-2 border-primary bg-muted/60 px-4 py-3 text-sm leading-relaxed text-foreground">What would change this decision? Evidence that people can submit more useful, accurate reviews with lower effort and that later readers find them helpful—without increased privacy or trust problems.</aside>
                <Link href="/case-studies/email-lookup-confidence" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-primary underline underline-offset-4">Related: confidence and abstention in data products <ArrowUpRight aria-hidden="true" size={15} /></Link>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
