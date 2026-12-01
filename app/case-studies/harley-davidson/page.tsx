import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export const metadata: Metadata = {
  title: "Harley-Davidson: testing a heritage-led growth strategy under an uncertain transition | Yash Mahadik",
  description: "An independent strategy analysis comparing owner value, lower entry barriers, and heritage messaging without unsupported revenue certainty or universal regulatory deadlines.",
}

const sections = [["question", "Strategic question"], ["options", "Three distinct bets"], ["economics", "A bottom-up model"], ["risks", "Risks and scenarios"], ["test", "Pilot and decision"]]

export default function HarleyDavidsonCaseStudy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto w-full max-w-[1600px] px-5 pb-16 pt-24 md:px-8 md:pt-28 lg:px-12">
        <article className="mx-auto max-w-6xl">
          <Link href="/case-studies" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><ArrowLeft aria-hidden="true" size={16} /> Back to case studies</Link>
          <header className="border-b border-border pb-8 md:pb-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">Strategy essay · Mobility and brand</p>
            <h1 className="max-w-4xl text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">Harley-Davidson: testing a heritage-led growth strategy under an uncertain transition</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">A memorable “Enjoy Till It Lasts” campaign is a creative hypothesis, not a revenue plan. This analysis compares ways to serve current owners, reduce entry barriers for new riders, and use heritage without suggesting the brand or its products are about to disappear.</p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">Evidence boundary:</span> The original page uses dated market, buyer-age, and revenue assumptions without a cited source record. Universal end dates for internal-combustion motorcycle sales vary by vehicle category and jurisdiction; they are not used as a premise here.</p>
          </header>
          <div className="grid gap-10 pt-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
            <nav aria-label="On this page" className="h-fit lg:sticky lg:top-24"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">On this page</p><ol className="flex flex-col gap-2 border-l border-border pl-4">{sections.map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{label}</a></li>)}</ol></nav>
            <div className="min-w-0 max-w-[74ch]">
              <section className="mb-8 border-b border-border pb-7"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">60-second read</p><p className="text-lg leading-relaxed text-foreground">Treat transition pace as a scenario, not a universal deadline. Compare existing-owner value, lower entry barriers for new riders, and heritage-led messaging as separate choices with different distribution, dealer, financing, safety, margin, and cannibalization implications. Test a limited market before considering a broad campaign.</p></section>
              <section id="question" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">01 / Strategic question</p>
                <h2 className="mb-5 font-serif text-3xl">How can heritage support growth without making the brand sound obsolete?</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>Harley-Davidson&apos;s heritage can be an asset for current owners and a barrier for a prospective rider who sees the category as expensive, intimidating, or inaccessible. The challenge is not simply to advertise the past. It is to decide which customer job the company should serve next and what operating model can deliver it.</p>
                  <p>Policy and market transitions differ across regions, vehicle classes, new sales, and existing vehicle use. A forecast about electrification or regulation should be treated as a scenario with dates and sources, not as a universal legal expiry date. The strategy should remain useful if the transition is faster or slower than expected.</p>
                </div>
              </section>
              <section id="options" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">02 / Strategic alternatives</p>
                <h2 className="mb-5 font-serif text-3xl">Separate three choices that solve different problems</h2>
                <div className="overflow-x-auto border border-border">
                  <table className="w-full min-w-[680px] text-left text-sm">
                    <caption className="sr-only">Three Harley-Davidson growth options and trade-offs</caption>
                    <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">Choice</th><th scope="col" className="p-3">Potential value</th><th scope="col" className="p-3">Constraints</th><th scope="col" className="p-3">Evidence needed</th></tr></thead>
                    <tbody className="divide-y divide-border text-muted-foreground">
                      <tr><th scope="row" className="p-3 text-foreground">Deepen existing-owner value</th><td className="p-3">Service, parts, events, and repeat ownership</td><td className="p-3">Dealer capacity, service quality, and owner economics</td><td className="p-3">Retention, service demand, and contribution by cohort</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Lower entry barriers</th><td className="p-3">Reach people deterred by cost, weight, or intimidation</td><td className="p-3">Financing, safety training, product fit, and channel access</td><td className="p-3">Qualified test rides converting to incremental purchases</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Heritage-led messaging</th><td className="p-3">Make identity and ownership meaning more legible</td><td className="p-3">May signal decline or undermine resale confidence</td><td className="p-3">Brand comprehension and demand against a neutral message</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>
              <section id="economics" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">03 / Economics</p>
                <h2 className="mb-5 font-serif text-3xl">Build from qualified test rides to incremental contribution</h2>
                <p className="leading-relaxed text-muted-foreground">A credible model starts with an eligible audience, qualified test rides, purchase conversion, and incremental gross contribution by transaction type. Separate Harley-Davidson revenue from dealer revenue; new motorcycles from certified pre-owned; gross margin from contribution; and annual run rate from cumulative revenue. Include financing, incentives, dealer capacity, inventory, acquisition cost, service costs, and cannibalization. The earlier $1.5B+ opportunity figure lacks the inputs and attribution needed to support a decision, so it is removed.</p>
              </section>
              <section id="risks" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">04 / Risks and scenarios</p>
                <h2 className="mb-5 font-serif text-3xl">Include the downside of the message itself</h2>
                <ul className="list-disc flex flex-col gap-3 pl-5 leading-relaxed text-muted-foreground"><li>Farewell framing may reduce resale confidence or suggest that current products are becoming obsolete.</li><li>A heritage message may resonate with current owners but fail to lower practical barriers for a first-time rider.</li><li>Dealer distribution, financing access, training, and safety experience can constrain conversion even if advertising performs.</li><li>A new or certified pre-owned offer may cannibalize higher-margin sales; evaluate net contribution rather than gross units.</li><li>Competitors may respond, but response timing and magnitude should be treated as scenarios rather than predicted facts.</li></ul>
                <div className="mt-6 overflow-hidden border border-border">
                  <div className="aspect-video"><iframe src="https://www.youtube.com/embed/OkSw5nBnpck" title="Harley-Davidson brand strategy video from the original case study" className="h-full w-full" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div>
                  <p className="p-3 text-xs text-muted-foreground">Embedded video retained from the original case-study page. <a href="https://www.youtube.com/watch?v=OkSw5nBnpck" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Open on YouTube</a>.</p>
                </div>
              </section>
              <section id="test" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">05 / Proposed pilot</p>
                <h2 className="mb-5 font-serif text-3xl">Learn in one market before making a national bet</h2>
                <p className="leading-relaxed text-muted-foreground">Test one audience, offer, and message in a limited set of markets or dealers. Define the qualified test-ride population, ensure inventory and dealer capacity, and compare purchase and contribution outcomes with a credible baseline. Include brand perception, financing completion, safety-training uptake, and cancellation as guardrails. The result should inform whether to deepen owner value, lower entry barriers, use a heritage message, or defer.</p>
                <aside className="mt-5 border-l-2 border-primary bg-muted/60 px-4 py-3 text-sm leading-relaxed text-foreground">What would change this decision? Dated primary evidence on a target segment and a limited-market test showing incremental contribution without harming brand relevance or owner confidence.</aside>
                <Link href="/case-studies/product-strategy-deep-dive" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-primary underline underline-offset-4">Related: product strategy methodology <ArrowUpRight aria-hidden="true" size={15} /></Link>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
