import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export const metadata: Metadata = {
  title: "Project Uday: evaluating a hypothetical Chase retail expansion in India | Yash Mahadik",
  description: "An independent strategy concept comparing partner-led learning, a narrower proposition, a full-bank path, and deferral under regulatory and unit-economic uncertainty.",
}

const sections = [["question", "Strategic question"], ["segments", "Two different customer jobs"], ["options", "Entry paths"], ["economics", "Illustrative arithmetic"], ["constraints", "Regulation and operating constraints"], ["decision", "Evidence before entry"]]

export default function ProjectUdayCaseStudy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto w-full max-w-[1600px] px-5 pb-16 pt-24 md:px-8 md:pt-28 lg:px-12">
        <article className="mx-auto max-w-6xl">
          <Link href="/case-studies" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><ArrowLeft aria-hidden="true" size={16} /> Back to case studies</Link>
          <header className="border-b border-border pb-8 md:pb-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">Independent strategy concept · India financial services</p>
            <h1 className="max-w-4xl text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">Project Uday: evaluating a hypothetical Chase retail expansion in India</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">This is an independent product strategy concept by Yash Mahadik—not an official J.P. Morgan or Chase plan. It asks whether a partner-led learning path, a narrower proposition, a full-bank route, or deferral is justified by evidence and operating constraints.</p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">Evidence boundary:</span> Reported interviews and survey inputs are author-reported. Financial scenarios below use the original illustrative assumptions and do not represent validated revenue, profit, AUM, licensing, or regulatory approval.</p>
          </header>
          <section className="mt-8 border border-border p-3" aria-label="Original Project Uday video">
            <div className="aspect-video"><iframe src="https://www.youtube.com/embed/M0GaCSBFvS4" title="Project Uday strategy concept video" className="h-full w-full" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div>
            <p className="pt-3 text-xs text-muted-foreground">Video from the original case-study page. <a href="https://www.youtube.com/watch?v=M0GaCSBFvS4" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Open directly on YouTube</a>.</p>
          </section>
          <div className="grid gap-10 pt-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
            <nav aria-label="On this page" className="h-fit lg:sticky lg:top-24"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">On this page</p><ol className="flex flex-col gap-2 border-l border-border pl-4">{sections.map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{label}</a></li>)}</ol></nav>
            <div className="min-w-0 max-w-[74ch]">
              <section className="mb-8 border-b border-border pb-7"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">60-second read</p><p className="text-lg leading-relaxed text-foreground">A dual-segment strategy may be attractive on paper but combines different regulatory, distribution, funding, and service models. Learn through partnership or a narrower proposition before committing to a full-bank path. Do not assume salary-account distribution is free, affluent migration is automatic, or a regulatory workaround is approved.</p></section>
              <section id="question" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">01 / Strategic question</p>
                <h2 className="mb-5 font-serif text-3xl">What evidence would justify entering a market with a different operating model?</h2>
                <p className="leading-relaxed text-muted-foreground">The concept combines a hypothetical Chase consumer proposition with a J.P. Morgan private-wealth relationship. The strategy should not confuse a customer&apos;s salary with investable assets, or assume that a retail relationship automatically converts into wealth management. Existing J.P. Morgan activities in India are distinct from a hypothetical consumer-banking expansion and need current primary-source verification before being described.</p>
              </section>
              <section id="segments" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">02 / Customer jobs</p>
                <h2 className="mb-5 font-serif text-3xl">Retail banking and private wealth are not one segment</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="border border-border p-4"><h3 className="font-semibold text-foreground">Retail banking hypothesis</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">A customer values a reliable salary, payment, savings, and service experience. Employer distribution may lower discovery cost but requires negotiated access, employee consent, onboarding, KYC, service capacity, and a compelling reason to switch.</p></div>
                  <div className="border border-border p-4"><h3 className="font-semibold text-foreground">Wealth relationship hypothesis</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">A client values advice, access, and stewardship for investable assets. Eligibility, trust, adviser capacity, licensing, and service model are different from mass retail. A future wealth relationship cannot be counted as an automatic outcome of salary acquisition.</p></div>
                </div>
              </section>
              <section id="options" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">03 / Entry paths</p>
                <h2 className="mb-5 font-serif text-3xl">Choose a learning path before a launch commitment</h2>
                <div className="overflow-x-auto border border-border">
                  <table className="w-full min-w-[650px] text-left text-sm">
                    <caption className="sr-only">Independent entry-path analysis</caption>
                    <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">Path</th><th scope="col" className="p-3">What it can teach</th><th scope="col" className="p-3">What must be resolved</th></tr></thead>
                    <tbody className="divide-y divide-border text-muted-foreground">
                      <tr><th scope="row" className="p-3 text-foreground">Partner-led learning</th><td className="p-3">Customer demand and service needs through an existing institution</td><td className="p-3">Partner economics, data rights, customer consent, and control of experience</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Narrow proposition</th><td className="p-3">One customer job with bounded operations</td><td className="p-3">Distribution, servicing, eligibility, and repeat value</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Full-bank path</th><td className="p-3">Broader product and balance-sheet opportunity</td><td className="p-3">Licensing, capital, compliance, risk, service, and time to operate</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Defer</th><td className="p-3">Preserves capital while evidence develops</td><td className="p-3">May forgo a viable option; define signals that would reopen the decision</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>
              <section id="economics" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">04 / Illustrative arithmetic</p>
                <h2 className="mb-5 font-serif text-3xl">Correct the units, then keep assumptions visible</h2>
                <div className="overflow-x-auto border border-border">
                  <table className="w-full min-w-[680px] text-left text-sm">
                    <caption className="sr-only">Recomputed arithmetic using the earlier illustrative inputs</caption>
                    <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">Model</th><th scope="col" className="p-3">Recalculation</th><th scope="col" className="p-3">Limit</th></tr></thead>
                    <tbody className="divide-y divide-border text-muted-foreground">
                      <tr><th scope="row" className="p-3 text-foreground">Retail contribution</th><td className="p-3">5,000,000 × ₹190 × 12 = ₹11.4B = ₹1,140 crore/year</td><td className="p-3">Contribution definition and all cost coverage need validation</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Wealth AUM</th><td className="p-3">35,000 × ₹6.5 crore = ₹227,500 crore (₹2.275 lakh crore)</td><td className="p-3">Client count and average AUM are illustrative</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">AUM fee revenue</th><td className="p-3">₹227,500 crore × 0.85% = ₹1,933.75 crore/year</td><td className="p-3">Not profit; fee basis, mix, and realized rate need evidence</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Channel-weighted acquisition</th><td className="p-3">60%×₹0 + 20%×₹180 + 12%×₹850 + 8%×₹400 = ₹170</td><td className="p-3">Excludes onboarding, sales, employer integration, KYC, incentives, support, and overhead</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-5 flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>If AUM is rounded to ₹230,000 crore, a 0.85% fee is ₹1,955 crore per year. An earlier profit assumption of ₹4.75 lakh per wealth client yields ₹1,662.5 crore/year for 35,000 clients, but adding that to retail contribution is not meaningful without comparable definitions and included costs. These are not validated operating profits.</p>
                  <p>The stated ₹45,000 average balance × 2.4% annual spread ÷ 12 equals ₹90 per month, but arithmetic does not validate the spread. At an illustrative ₹310 CAC and ₹190 monthly contribution, simple payback is 1.63 months before activation ramp, attrition, and cost timing. Do not call it a record or an efficient launch.</p>
                  <p>The earlier strategy also used raw RICE values across retail and private-banking bets. The stated formula produces about 131.14, 29.33, 4.2, and 0.09 for the four original rows, but the scoring does not make unlike customer-reach units strategically comparable or turn the result into objective evidence. I would not use those totals to select a market-entry strategy.</p>
                </div>
              </section>
              <section id="constraints" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">05 / Operating and regulatory constraints</p>
                <h2 className="mb-5 font-serif text-3xl">Treat permissions and operating capacity as gates</h2>
                <p className="leading-relaxed text-muted-foreground">The concept should be reviewed against current official RBI, NPCI, SEBI, company, and partner sources before any claim about licensing, payment roles, fees, exemptions, account creation, or regulatory timelines. Bank-led UPI operations and third-party application provider roles are not interchangeable; UPI is not ordinary card interchange. Do not assume a branch can be relabeled to bypass a rule or that any workaround has been approved.</p>
              </section>
              <section id="decision" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">06 / Decision</p>
                <h2 className="mb-5 font-serif text-3xl">Require evidence before recommending entry</h2>
                <p className="leading-relaxed text-muted-foreground">The next step is not a five-year revenue headline. It is to verify the regulatory path, interview authorized target customers, test distribution economics with employee consent, and compare partner-led learning with a narrow product proposition. Include funding needs, attrition, service capacity, costs, and plausible competitor responses. Defer the full-bank path until the customer job and operating model justify it.</p>
                <aside className="mt-5 border-l-2 border-primary bg-muted/60 px-4 py-3 text-sm leading-relaxed text-foreground">What would change this decision? Current primary-source confirmation of a feasible operating route, evidence of a reachable customer segment, and a fully loaded unit model that remains attractive under downside scenarios.</aside>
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
