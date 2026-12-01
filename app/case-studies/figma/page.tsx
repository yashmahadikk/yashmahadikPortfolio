import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export const metadata: Metadata = {
  title: "Figma's adoption loop: collaboration, distribution, and monetization trade-offs | Yash Mahadik",
  description: "A dated strategy analysis of collaboration-led distribution and monetization choices, without claiming Figma's internal reasoning or current pricing.",
}

const sections = [["mechanism", "The adoption mechanism"], ["tradeoffs", "Monetization choices"], ["measurement", "What to measure"], ["decision", "What would change the choice"]]

export default function FigmaCaseStudyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto w-full max-w-[1600px] px-5 pb-16 pt-24 md:px-8 md:pt-28 lg:px-12">
        <article className="mx-auto max-w-6xl">
          <Link href="/case-studies" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><ArrowLeft aria-hidden="true" size={16} /> Back to case studies</Link>
          <header className="border-b border-border pb-8 md:pb-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">Strategy essay · Collaboration and monetization</p>
            <h1 className="max-w-4xl text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">Figma&apos;s adoption loop: collaboration, distribution, and monetization trade-offs</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">A product strategy analysis of how collaboration can help a product spread through teams—and how monetization choices can preserve or interrupt that value. This is my framework for the decision, not a claim about Figma&apos;s internal reasoning.</p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">Evidence boundary:</span> Company pricing, user, ARR, valuation, and market-share figures are omitted because the existing page mixes dates and provides no consistent primary-source snapshot.</p>
          </header>
          <div className="grid gap-10 pt-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
            <nav aria-label="On this page" className="h-fit lg:sticky lg:top-24"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">On this page</p><ol className="flex flex-col gap-2 border-l border-border pl-4">{sections.map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{label}</a></li>)}</ol></nav>
            <div className="min-w-0 max-w-[74ch]">
              <section className="mb-8 border-b border-border pb-7"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">60-second read</p><p className="text-lg leading-relaxed text-foreground">The strategic question is not whether a free tier creates growth. It is which collaboration capabilities should remain easy to try, what value is worth paying for, and when a paywall interrupts a team workflow. Decide with team-level activation and retention evidence, not a headline about market capture.</p></section>
              <section id="mechanism" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">01 / Adoption mechanism</p>
                <h2 className="mb-5 font-serif text-3xl">A collaborator can create value for more than one person</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>In a collaborative design workflow, inviting a teammate can make a file more useful to the inviter: feedback arrives in context, handoffs become easier to inspect, and a shared artifact reduces version confusion. The invitee may also discover value without a sales conversation. That is a plausible distribution mechanism, not proof that every additional collaborator creates a durable network effect.</p>
                  <p>The mechanism stops when the invited person has no reason to return, when permissions or performance fail, when the file is not useful outside the originating team, or when licensing rules create friction before collaboration happens. Switching costs, ecosystem effects, and network effects are related but distinct: portability constraints do not automatically mean users receive ongoing value from a larger network.</p>
                </div>
              </section>
              <section id="tradeoffs" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">02 / Monetization choices</p>
                <h2 className="mb-5 font-serif text-3xl">Compare the paywall by workflow role</h2>
                <div className="overflow-x-auto border border-border">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <caption className="sr-only">Independent analysis of collaboration monetization approaches</caption>
                    <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">Approach</th><th scope="col" className="p-3">User benefit</th><th scope="col" className="p-3">Business benefit</th><th scope="col" className="p-3">Risk to test</th></tr></thead>
                    <tbody className="divide-y divide-border text-muted-foreground">
                      <tr><th scope="row" className="p-3 text-foreground">Easy individual trial, paid team administration</th><td className="p-3">Low-friction first collaboration</td><td className="p-3">Charges where shared governance matters</td><td className="p-3">Small teams may hit limits before value is clear</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Role-based paid capabilities</th><td className="p-3">Different workflows can have different value</td><td className="p-3">Closer alignment of price to use</td><td className="p-3">Role confusion and inconsistent team access</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Usage-based collaboration limits</th><td className="p-3">A free path remains available</td><td className="p-3">Revenue can scale with activity</td><td className="p-3">Unpredictable bills may interrupt shared work</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-5 leading-relaxed text-muted-foreground">This is an original decision matrix, not Figma&apos;s internal pricing rationale. Historical pricing should be checked against a dated official plan page before publication. I do not recommend a current tier structure from an undated snapshot.</p>
              </section>
              <section id="measurement" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">03 / Measurement</p>
                <h2 className="mb-5 font-serif text-3xl">Measure activated teams, not invitations alone</h2>
                <p className="mb-5 leading-relaxed text-muted-foreground">An invite sent is not an activated collaborator. A useful sequence measures a team creating a shared file, inviting a teammate, completing a collaborative task, and returning to the shared artifact. Report the eligible team denominator and cohort window; distinguish product use from paid conversion.</p>
                <ul className="list-disc flex flex-col gap-2 pl-5 text-sm leading-relaxed text-muted-foreground"><li>Activated teams and successful collaboration sessions.</li><li>Invited-user activation and time to first contribution.</li><li>Paid conversion and retention by team size, role, and workflow.</li><li>Support contacts, billing friction, permission errors, and abandoned invitations.</li></ul>
              </section>
              <section id="decision" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">04 / Decision</p>
                <h2 className="mb-5 font-serif text-3xl">What would change the monetization choice?</h2>
                <p className="leading-relaxed text-muted-foreground">The best boundary depends on where teams repeatedly realize value and where the business incurs meaningful cost. I would test whether a proposed paywall delays or prevents a successful collaboration, whether paid capabilities map to a buyer&apos;s job, and whether billing remains understandable as teams grow. Without current evidence, this remains a dated strategy analysis, not a current pricing recommendation.</p>
                <Link href="/case-studies/product-strategy-deep-dive" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-primary underline underline-offset-4">Related: choosing a testable product strategy <ArrowUpRight aria-hidden="true" size={15} /></Link>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
