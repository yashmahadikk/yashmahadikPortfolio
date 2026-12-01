import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export const metadata = {
  title: "CRED rewards: making value understandable without forcing a daily habit | Yash Mahadik",
  description: "A product concept for reward comprehension after payment, with corrected illustrative arithmetic and no unsupported daily-engagement claims.",
}

const sections = [["job", "The product question"], ["evidence", "Assumptions and audit"], ["choice", "Narrow the first bet"], ["economics", "Corrected illustrative model"], ["test", "How to test value"], ["decision", "Decision and guardrails"]]

export default function CredCaseStudy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto w-full max-w-[1600px] px-5 pb-16 pt-24 md:px-8 md:pt-28 lg:px-12">
        <article className="mx-auto max-w-6xl">
          <Link href="/case-studies" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><ArrowLeft aria-hidden="true" size={16} /> Back to case studies</Link>
          <header className="border-b border-border pb-8 md:pb-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">Product concept · Rewards and post-payment discovery</p>
            <h1 className="max-w-4xl text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">CRED rewards: making value understandable without forcing a daily habit</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">A monthly bill-payment job does not need a daily engagement layer to be valuable. I would first test whether members can understand a specific eligible reward after payment, then evaluate voluntary repeat value and contribution.</p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">Evidence boundary:</span> DAU/MAU, redemption, coin-expiry, segment, and company-value figures in the source deck are dated assumptions unless supported by records. The estimates below are illustrative, not observed CRED economics.</p>
            <a href="https://canva.link/credcasestudybyyash" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">View the full deck <ArrowUpRight aria-hidden="true" size={15} /></a>
          </header>
          <div className="grid gap-10 pt-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
            <nav aria-label="On this page" className="h-fit lg:sticky lg:top-24"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">On this page</p><ol className="flex flex-col gap-2 border-l border-border pl-4">{sections.map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{label}</a></li>)}</ol></nav>
            <div className="min-w-0 max-w-[74ch]">
              <section className="mb-8 border-b border-border pb-7"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">60-second read</p><p className="text-lg leading-relaxed text-foreground">Do not turn a bill-payment app into a daily-habit product by default. Test whether showing one concrete, eligible reward after payment improves comprehension and voluntary redemption. Keep terms, required spend, availability, and value visible; never fabricate expiry urgency.</p></section>

              <section id="job" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">01 / Product question</p>
                <h2 className="mb-5 font-serif text-3xl">Make an existing reward legible at a relevant moment</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>After paying a bill, a member may want to understand what their reward balance can actually do. A balance expressed only as an abstract coin count can be hard to evaluate; a catalog with many offers can make comparison work feel like another task. The opportunity is to expose the value of a real eligible offer with its conditions, not to manufacture reasons to open the app every day.</p>
                  <p>Usage frequency is not the same as user value. A person who pays once a month and gets clear, useful value may be well served. The product outcome is successful comprehension and an eligible redemption that the member chooses, followed by profitable repeat value—not a daily active user target detached from the job.</p>
                </div>
              </section>

              <section id="evidence" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">02 / Evidence and limits</p>
                <h2 className="mb-5 font-serif text-3xl">Treat the audit as an observation, not a validated behavior story</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>The original materials report low redemption, bill-day concentration, and member segments, but do not include the underlying data extract, population definitions, or time period. Those figures do not establish that most members open exactly once a month or that a particular share of coins goes unused. The page therefore removes those values from the hero and does not call audit observations validated hypotheses.</p>
                  <p>Do not display coin balances as rupees unless the current redemption rules support a reliable conversion. A useful reward card should show the specific item, actual member cost, eligibility, expiry if verified, required spend, availability, and any restrictions. A countdown should never be invented to trigger loss aversion.</p>
                </div>
              </section>

              <section id="choice" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">03 / Alternatives</p>
                <h2 className="mb-5 font-serif text-3xl">Start with understanding before adding an engagement layer</h2>
                <div className="overflow-x-auto border border-border">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <caption className="sr-only">CRED reward product options and trade-offs</caption>
                    <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">Option</th><th scope="col" className="p-3">User value</th><th scope="col" className="p-3">Risk or cost</th></tr></thead>
                    <tbody className="divide-y divide-border text-muted-foreground">
                      <tr><th scope="row" className="p-3 text-foreground">Explain eligible reward value</th><td className="p-3">Clarifies what a member can redeem now</td><td className="p-3">Needs accurate terms and availability</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Personalized post-payment shortlist</th><td className="p-3">Reduces catalog search effort</td><td className="p-3">Can overfit spend history or feel intrusive</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Optional deal notifications</th><td className="p-3">Surfaces time-relevant value when wanted</td><td className="p-3">Can create notification fatigue or spending pressure</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Daily streaks and urgency</th><td className="p-3">May increase short-term visits</td><td className="p-3">Misaligned with monthly job; rejected as default</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section id="economics" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">04 / Illustrative arithmetic</p>
                <h2 className="mb-5 font-serif text-3xl">Check the unit before annualizing</h2>
                <p className="mb-5 leading-relaxed text-muted-foreground">Using the earlier case assumptions for one modeled purchase cycle: 3.7 million reachable users × 4% conversion = 148,000 purchasers. At ₹2,400 GMV each, that is ₹355,200,000 or ₹35.52 crore of GMV. At a 15% commission, the arithmetic is ₹53,280,000, which is ₹5.328 crore of gross commission revenue before rewards, refunds, and variable costs.</p>
                <p className="leading-relaxed text-muted-foreground">The original prompt labels the commission as ₹53.28 lakh (₹0.5328 crore), but that is inconsistent with its stated inputs by a factor of ten. I use the arithmetic result above and flag it for author confirmation. Neither the audience, conversion rate, GMV per buyer, nor commission rate is validated. This is one modeled purchase cycle, not annual revenue; annualization requires a justified repeat frequency and deduplication.</p>
              </section>

              <section id="test" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">05 / Proposed test</p>
                <h2 className="mb-5 font-serif text-3xl">Measure comprehension and voluntary value</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>Begin with a comprehension task: can a member identify the eligible reward, its actual cost, the conditions, and whether it is available? If that is clear, test a post-payment shortlist against the current experience for eligible members. Randomize at the member level, declare the observation window before launch, and separate first redemption from later repeat behavior.</p>
                  <p>Primary measures: correct reward comprehension and successful eligible redemption. Later outcomes: voluntary repeat redemption and net contribution after funded rewards, refunds, fees, and variable costs. Guardrails include complaint rate, overspending pressure, opt-outs, support contacts, and whether the member understood any required spend. Notification opt-in remains explicit.</p>
                </div>
              </section>

              <section id="decision" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">06 / Decision</p>
                <h2 className="mb-5 font-serif text-3xl">Do not optimize for daily opens</h2>
                <p className="leading-relaxed text-muted-foreground">The first bet should be reward comprehension after a relevant task, not a daily feed, streak, or urgency mechanic. Expand only if members understand the offer, redeem it by choice, and the resulting contribution remains positive after all variable costs. If the main failure is poor reward economics or limited availability, better copy will not fix it.</p>
                <aside className="mt-5 border-l-2 border-primary bg-muted/60 px-4 py-3 text-sm leading-relaxed text-foreground">What would change this decision? Current, cohort-defined evidence that members fail to understand real eligible rewards—and a test showing that clearer information improves useful redemption without pressure or trust loss.</aside>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
