import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export const metadata: Metadata = {
  title: "Electronic Soundbook: designing reliable toddler interaction within a $7 cost target | Yash Mahadik",
  description: "A physical-product case spanning small-sample parent research, hardware and manufacturing trade-offs, safety gates, content, and unit economics. Deck outcomes are author-reported unless supported by records.",
}

const sections = [["problem", "Product problem"], ["research", "Research and its limits"], ["design", "Hardware trade-offs"], ["economics", "BOM and channel economics"], ["execution", "Manufacturing and safety gates"], ["outcomes", "Reported outcomes"], ["decision", "What remains to verify"]]

const bom = [
  ["Sound chip", "$1.20"],
  ["Speaker and limiter", "$0.85"],
  ["Casing and tooling amortization", "$0.90"],
  ["Touch sheet", "$0.70"],
  ["PCB and battery", "$1.15"],
  ["Pages and binding", "$0.95"],
  ["Assembly and QC", "$0.75"],
  ["Packaging", "$0.50"],
]

export default function ElectronicSoundbookPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto w-full max-w-[1600px] px-5 pb-16 pt-24 md:px-8 md:pt-28 lg:px-12">
        <article className="mx-auto max-w-6xl">
          <Link href="/case-studies" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><ArrowLeft aria-hidden="true" size={16} /> Back to case studies</Link>
          <header className="border-b border-border pb-8 md:pb-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">Physical product · Product development</p>
            <h1 className="max-w-4xl text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">Electronic Soundbook: designing reliable toddler interaction within a $7 cost target</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">A screen-free electronic book asked a difficult product question: could immediate audio feedback and durable page interaction make a parent-approved product compelling enough for a toddler, while keeping unit cost and safety requirements visible from the first design choices?</p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">Evidence boundary:</span> The project deck reports research, production stages, satisfaction, and repeat-purchase figures. They are author-reported here; raw records, test reports, and detailed denominators were not attached. Small samples are not generalized to all families.</p>
            <a href="https://canva.link/5pkm57zpt9t04qt" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">View the full product deck <ArrowUpRight aria-hidden="true" size={15} /></a>
          </header>

          <div className="grid gap-10 pt-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
            <nav aria-label="On this page" className="h-fit lg:sticky lg:top-24"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">On this page</p><ol className="flex flex-col gap-2 border-l border-border pl-4">{sections.map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{label}</a></li>)}</ol></nav>
            <div className="min-w-0 max-w-[74ch]">
              <section className="mb-8 border-b border-border pb-7"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">60-second read</p><p className="text-lg leading-relaxed text-foreground">Design around the physical interaction, safety gates, and cost target together. The source reports a $7 BOM target, but the commercial case depends on channel costs beyond BOM. Keep safety non-negotiable, distinguish a child touching a page from sustained independent use, and treat deck outcomes as author-reported until their measures can be reviewed.</p></section>

              <section id="problem" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">01 / Product problem</p>
                <h2 className="mb-5 font-serif text-3xl">Compete with a screen without making a developmental claim</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>The brief came from parents trying to occupy a toddler without handing over a phone. A physical book had to offer immediate, rewarding interaction while surviving imprecise small hands. “Screen-free” described the product format; it did not prove that the product replaced phone time, supported language development, or held attention for a defined period.</p>
                  <p>The actual product question was more concrete: can a child trigger a meaningful sound from a page with low effort, and can the object survive handling at an affordable price? A successful touch response, an independent session, sustained engagement, displacement of a phone, and a learning outcome are five different measures.</p>
                </div>
              </section>

              <section id="research" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">02 / Research and limits</p>
                <h2 className="mb-5 font-serif text-3xl">Use the small samples to shape questions, not universal claims</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>The deck reports observation in 22 households and interviews with 38 parents. It also describes an audit of 14 products and more than 1,000 reviews. These counts may overlap; I do not add 22 households and 38 parents to claim 60 unique participants. The deck reports 14 multilingual families among the 38 parents, 11 of those using screen-based language apps, and nine expressing willingness to buy at $25. Those are small-sample signals and stated willingness—not population estimates or purchases.</p>
                  <p>The research helped define constraints: multilingual content mattered to some families, price sensitivity was real, and interaction quality had to compete with the immediacy of a phone. A repeat touch within ten seconds is evidence of immediate response, not proof of fifteen minutes of independent use. The study should separately observe a child initiating, remaining with, and returning to the product while a caregiver is not directing the interaction.</p>
                </div>
              </section>

              <section id="design" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">03 / Hardware and content choices</p>
                <h2 className="mb-5 font-serif text-3xl">Choose the mechanism that works on a page, not the one that sounds most advanced</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>The deck describes a choice between membrane switches and a carbon sheet, and between masked ROM and flash. The reported decision favored a carbon touch sheet over discrete membrane switches and a masked-ROM sound chip over flash memory. Those choices make the product more constrained to manufacture and update, so the content roadmap and quality-control process need to account for locked content. I have not inferred a specific sensing mechanism from the words “carbon touch sheet”; technical documentation is needed before describing capacitance or universal touch behavior.</p>
                  <p>The speaker and battery compartment are product-quality and safety decisions, not features to trade away in a prioritization score. A single wattage or sound-level figure does not prove vocal clarity or regulatory compliance across age groups, test distances, toy classifications, and jurisdictions. The actual design should be judged against the applicable test plan and dated lab reports.</p>
                  <p>Content decisions also shape the product. The website records an author-reported decision to cancel Shlokas content; that should be described as a product/channel-fit choice, not as proof that religious inclusion is impossible. Clarify which titles shipped, were prototyped, or remained on a roadmap before drawing conclusions about a content platform.</p>
                </div>
              </section>

              <section id="economics" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">04 / Unit economics</p>
                <h2 className="mb-5 font-serif text-3xl">A $7 BOM is a component target, not contribution margin</h2>
                <p className="mb-5 leading-relaxed text-muted-foreground">The source BOM adds to $7.00. At a $25 DTC retail price, gross profit before other costs is $18.00 and gross margin is 72%. At a $12.50 wholesale price, gross profit is $5.50 and gross margin is 44%. A retailer buying at $12.50 and selling at $25 has a 50% gross margin before its own operating costs. These are different channel economics, not “50% margin throughout the chain.”</p>
                <div className="overflow-x-auto border border-border">
                  <table className="w-full min-w-[480px] text-left text-sm">
                    <caption className="sr-only">Author-reported Soundbook bill of materials totaling seven US dollars</caption>
                    <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">BOM line</th><th scope="col" className="p-3">Deck amount</th></tr></thead>
                    <tbody className="divide-y divide-border text-muted-foreground">{bom.map(([label, amount]) => <tr key={label}><th scope="row" className="p-3 text-foreground">{label}</th><td className="p-3 tabular-nums">{amount}</td></tr>)}<tr className="bg-muted/50"><th scope="row" className="p-3 text-foreground">Total BOM target</th><td className="p-3 font-semibold tabular-nums text-foreground">$7.00</td></tr></tbody>
                  </table>
                </div>
                <p className="mt-5 leading-relaxed text-muted-foreground">Freight, duties, fulfillment, returns, customer acquisition, payment fees, channel support, and fixed costs are outside this bridge. Twenty-five seeded units at $7 cost $175 to manufacture before delivery; $625 is their retail value, not their production expense. Expansion titles need a content, tooling, assembly, inventory, and fulfillment model; a reusable module does not create “near-pure margin.”</p>
              </section>

              <section id="execution" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">05 / Execution and safety</p>
                <h2 className="mb-5 font-serif text-3xl">Treat release gates as a sequence, not a completed certification claim</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>The deck refers to a 50-unit beta, PVT at roughly 300 units, and an initial 1,000-unit DTC run. These are author-reported stages; production records were not attached. It also contains a timing tension between “no production tooling before all certification” and DVT using production-intent tooling. Without the actual build history, I present a proposed gate sequence rather than invent a chronology: design review, pre-compliance checks, prototype or production-intent builds, certification samples, tooling release, and production verification.</p>
                  <p>For a product used by toddlers, safety requirements are release gates, not tradeable feature priorities. Compliance should be tied to the actual product classification, appropriate lab reports, and dated jurisdictional requirements. A single volume-limiter specification does not establish compliance everywhere. Keep battery access, materials, small parts, drop and abuse testing, and supply-chain documentation in the product plan, with qualified specialists reviewing the applicable requirements.</p>
                </div>
              </section>

              <section id="outcomes" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">06 / Reported outcomes</p>
                <h2 className="mb-5 font-serif text-3xl">Keep author-reported results attached to their measurement limits</h2>
                <p className="leading-relaxed text-muted-foreground">The deck reports parent satisfaction above 85%, repeat purchase of 18%, durability complaints of 1.1%, gifting at 25%, and no redesign after DVT. Without the denominator, survey instrument, cohort, return window, complaint definition, and underlying records, these remain statements reported by the project deck—not independently verified outcomes. The day-14 survey shown does not clearly include an overall-satisfaction item, despite the overall satisfaction claim. A follow-up should ask a direct overall-satisfaction question with a defined scale and denominator; a standard NPS question uses a 0–10 response scale, not 1–10.</p>
                <p className="mt-4 leading-relaxed text-muted-foreground">Early durability feedback cannot demonstrate eighteen-month durability. Repeat purchase should distinguish a household buying another unit from a gift, replacement, or additional title. A “zero redesign” statement needs a defined product scope and a record of what counted as a redesign.</p>
              </section>

              <section id="decision" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">07 / Decision</p>
                <h2 className="mb-5 font-serif text-3xl">What remains to verify</h2>
                <ul className="list-disc flex flex-col gap-2 pl-5 leading-relaxed text-muted-foreground"><li>Reconcile interview and household samples and retain the recruiting method and dates.</li><li>Separate immediate touch response from independent use, sustained engagement, phone displacement, and learning outcomes.</li><li>Review technical sensing documentation, safety test reports, and the actual manufacturing sequence.</li><li>Reconcile the reported satisfaction question and define denominators for post-launch metrics.</li><li>Clarify which titles shipped and how additional content affects BOM, fulfillment, and product compatibility.</li></ul>
                <aside className="mt-5 border-l-2 border-primary bg-muted/60 px-4 py-3 text-sm leading-relaxed text-foreground">The deck remains linked above. Its 26-page PDF was not attached to this project, so this page uses the supplied extracts and preserves the deck link rather than claiming a visual review.</aside>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
