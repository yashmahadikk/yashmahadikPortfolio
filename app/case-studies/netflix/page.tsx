import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export const metadata: Metadata = {
  title: "Recommendation quality beyond clicks: a Netflix-inspired evaluation framework | Yash Mahadik",
  description: "An independent product and technical analysis of retrieval, ranking, cold start, diversity, and the gap between a click and satisfying discovery.",
}

const sections = [["scope", "Scope and evidence"], ["system", "A conceptual system"], ["evaluation", "Evaluation beyond clicks"], ["tradeoffs", "Failure modes and trade-offs"], ["decision", "What would change this view"]]

export default function NetflixCaseStudyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto w-full max-w-[1600px] px-5 pb-16 pt-24 md:px-8 md:pt-28 lg:px-12">
        <article className="mx-auto max-w-6xl">
          <Link href="/case-studies" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><ArrowLeft aria-hidden="true" size={16} /> Back to case studies</Link>
          <header className="border-b border-border pb-8 md:pb-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">Independent technical and product analysis</p>
            <h1 className="max-w-4xl text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">Recommendation quality beyond clicks: a Netflix-inspired evaluation framework</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">A recommendation is useful when it helps someone discover something they value—not merely when it gets clicked. This analysis separates system concepts from what is publicly known and proposes an evaluation that does not mistake engagement for satisfaction.</p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">Evidence boundary:</span> This is not a description of Netflix&apos;s proprietary current architecture. No company implementation, dataset, model benchmark, churn lift, or viewing-time result is claimed.</p>
          </header>
          <div className="grid gap-10 pt-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
            <nav aria-label="On this page" className="h-fit lg:sticky lg:top-24"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">On this page</p><ol className="flex flex-col gap-2 border-l border-border pl-4">{sections.map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{label}</a></li>)}</ol></nav>
            <div className="min-w-0 max-w-[74ch]">
              <section className="mb-8 border-b border-border pb-7"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">60-second read</p><p className="text-lg leading-relaxed text-foreground">Treat recommendations as a product decision with competing goals: relevance, novelty, diversity, entitlement, and the viewer&apos;s current intent. Use an interpretable baseline and quality review before an online experiment; do not claim that an offline ranking score predicts retention.</p></section>

              <section id="scope" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">01 / Scope</p>
                <h2 className="mb-5 font-serif text-3xl">Analyze the problem without pretending to know proprietary internals</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>The earlier page described specific subscriber scale, catalog size, daily experiment volume, model effects, and infrastructure as if they were current system facts. A mixture of undated company figures and plausible industry patterns is not a reliable snapshot. Those precise claims are removed unless tied to a dated primary source and a specific statement.</p>
                  <p>The durable product question is still useful: a catalog can be hard to navigate, and a recommendation can fail because it is irrelevant, unavailable, poorly explained, repetitive, or mismatched to the moment. These are hypotheses to evaluate, not proof that a particular interface causes churn.</p>
                </div>
              </section>

              <section id="system" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">02 / Conceptual system</p>
                <h2 className="mb-5 font-serif text-3xl">Separate retrieval from ranking and user choice</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>A conceptual recommender can first retrieve a manageable candidate set, then rank candidates for a defined context. Retrieval may use item attributes or collaborative patterns; ranking can incorporate user-visible signals and constraints such as availability, language, maturity settings, and session intent. Cold-start handling matters when a viewer or title has little interaction history.</p>
                  <p>Personalization is not a license to optimize one predicted action. A ranking that maximizes clicks may over-repeat familiar genres, hide unfamiliar options, or select sensational artwork that overpromises. Diversity, novelty, explanation, and a strong non-personalized route can preserve choice and help the viewer correct the system.</p>
                </div>
                <div className="mt-6 overflow-x-auto border border-border">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <caption className="sr-only">Conceptual recommendation stages and failure checks</caption>
                    <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">Stage</th><th scope="col" className="p-3">Question</th><th scope="col" className="p-3">Failure to watch</th></tr></thead>
                    <tbody className="divide-y divide-border text-muted-foreground">
                      <tr><th scope="row" className="p-3 text-foreground">Candidate retrieval</th><td className="p-3">What plausible titles can be considered?</td><td className="p-3">Cold-start items disappear</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Eligibility</th><td className="p-3">Can this viewer actually play it now?</td><td className="p-3">Unavailable or paid title is presented as included</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Ranking</th><td className="p-3">Which option fits this context and user goal?</td><td className="p-3">Popularity loop or narrow repetition</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Presentation</th><td className="p-3">Can a person judge why it is suggested?</td><td className="p-3">Misleading artwork or false confidence</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section id="evaluation" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">03 / Evaluation</p>
                <h2 className="mb-5 font-serif text-3xl">Offline ranking metrics and satisfaction can diverge</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>If an authorized dataset becomes available, document its name, license, collection window, and eligible events. Split train and test by user and time to reduce leakage. Compare a simple interpretable baseline with the candidate approach, and report ranking metrics with confidence intervals and cohort definitions. Do not fabricate benchmark results where no dataset is supplied.</p>
                  <p>Offline relevance can estimate whether known interactions appear near the top; it cannot establish that a person enjoyed the title, found something new, or would return. Online tests should define discovery-eligible sessions and intentional play, distinguish autoplay from a deliberate selection, and track browse-and-leave alongside successful discovery and satisfaction research.</p>
                </div>
                <ul className="mt-5 list-disc flex flex-col gap-2 pl-5 text-sm text-muted-foreground">
                  <li>Primary: task-based discovery success and a viewer-reported signal of satisfaction.</li>
                  <li>Secondary: time-to-first intentional play, novelty, diversity, and successful resumption.</li>
                  <li>Guardrails: early exits, entitlement comprehension, accessibility, content availability, and longer-term retention.</li>
                </ul>
              </section>

              <section id="tradeoffs" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">04 / Failure modes</p>
                <h2 className="mb-5 font-serif text-3xl">A better model is not always the best next investment</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>Catalog metadata can be stale, profiles can be shared within a household, and new viewers can have little history. A complex model may increase latency, cost, and operational burden without improving the viewing task. A user may want a specific title, not a personalized list. A non-AI search and browse route must remain usable.</p>
                  <p>Recommendation explanations should describe a real evidence source, not imply calibrated confidence. Users should be able to dismiss, refine, or exit. The system should not autonomously start playback after repeated rejection; it should offer constraints, a new set, or stop.</p>
                </div>
              </section>

              <section id="decision" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">05 / Decision</p>
                <h2 className="mb-5 font-serif text-3xl">What would change this view?</h2>
                <p className="leading-relaxed text-muted-foreground">Evidence that a specific viewer segment struggles with a measurable discovery task, and that a focused design improves intentional viewing without harming trust or access, would justify a larger test. Until then, this is an evaluation framework inspired by the product domain—not a claim about Netflix&apos;s internal system or achieved impact.</p>
                <Link href="/case-studies/amazon-prime" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-primary underline underline-offset-4">Related: Prime Video discovery concept <ArrowUpRight aria-hidden="true" size={15} /></Link>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
