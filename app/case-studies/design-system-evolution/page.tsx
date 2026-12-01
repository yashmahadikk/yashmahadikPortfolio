import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export const metadata = {
  title: "Design systems as an internal product: adoption, governance, and trust | Yash Mahadik",
  description:
    "An illustrative operating-model proposal for measuring design/code parity, accessibility, adoption, ownership, and migration cost without claiming client outcomes.",
}

const contents = [
  ["context", "Context & challenge"],
  ["diagnosis", "What is really broken"],
  ["north-star", "North star & principles"],
  ["operating-model", "Operating model"],
  ["roadmap", "Evolution roadmap"],
  ["measurement", "Measuring progress"],
  ["risks", "Risks & trade-offs"],
  ["takeaways", "What this teaches"],
]

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string
  eyebrow: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-border py-10 md:py-14">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">{eyebrow}</p>
      <h2 className="mb-6 font-serif text-3xl tracking-tight text-foreground md:text-4xl">{title}</h2>
      <div className="flex flex-col gap-5 text-base leading-relaxed text-muted-foreground">{children}</div>
    </section>
  )
}

function Point({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-l-2 border-primary pl-5">
      <h3 className="mb-2 font-semibold text-foreground">{title}</h3>
      <p>{children}</p>
    </div>
  )
}

export default function DesignSystemEvolutionPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />
      <article className="mx-auto w-full max-w-6xl px-5 pb-16 pt-28 md:px-8 md:pt-36">
        <Link href="/case-studies" className="mb-10 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft size={16} aria-hidden="true" /> Back to Case Studies
        </Link>

        <header className="grid gap-10 border-b border-border pb-12 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-16">
          <div>
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-primary">Design systems / Product infrastructure</p>
            <h1 className="max-w-4xl text-balance font-serif text-4xl leading-tight tracking-tight md:text-6xl">
              Design systems as an internal product: adoption, governance, and trust
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              A design system is not a folder of reusable buttons. It is a product shared by designers and engineers, with users, service expectations, adoption barriers, and a roadmap of its own. This case study lays out how to evolve a useful-but-fragmented component library into dependable infrastructure without turning governance into a bottleneck.
            </p>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Framing note: this is a strategic case study and proposed operating model, not a claim of measured client delivery. The targets below are hypotheses to validate against a team&apos;s baseline.
            </p>
          </div>
          <aside className="flex flex-col gap-5 border-t border-border pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0" aria-label="Case study details">
            <div><p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Focus</p><p className="mt-2 text-sm">Design systems, platform strategy, adoption</p></div>
            <div><p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Audience</p><p className="mt-2 text-sm">Product, design, engineering leaders</p></div>
            <div><p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Read sections</p><p className="mt-2 text-sm">8-part strategy narrative</p></div>
          </aside>
        </header>

        <div className="grid gap-12 py-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
          <nav aria-label="Case study contents" className="h-fit lg:sticky lg:top-28">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">On this page</p>
            <ol className="flex flex-col gap-2 border-l border-border pl-4">
              {contents.map(([id, label]) => <li key={id}><a className="text-sm text-muted-foreground transition-colors hover:text-foreground" href={`#${id}`}>{label}</a></li>)}
            </ol>
          </nav>

          <div className="min-w-0">
            <Section id="context" eyebrow="01 / Context" title="The library was growing. Confidence was not.">
              <p>Imagine a product organization with several squads, multiple customer-facing surfaces, and a shared component library that started as a practical shortcut. In its early life, the library helped teams move quickly. Over time, each product developed its own conventions: near-identical buttons acquired different names, patterns drifted between design files and production, and teams copied components when the shared version did not meet a real need.</p>
              <p>The visible symptom was inconsistency. The deeper cost was uncertainty. A designer could not tell which component was supported; an engineer could not know whether a change was safe; a product manager could not forecast the consequences of a visual refresh. Teams began to duplicate work, creating more surface area to maintain and making every cross-product change harder.</p>
              <p>Simply adding more components would not solve this. If the system is difficult to discover, slow to change, or disconnected from actual product work, a larger catalog only scales the confusion. The strategy must improve both the quality of the shared assets and the conditions under which teams choose to use them.</p>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="bg-muted p-5"><p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Observed signal</p><p className="mt-3 text-sm text-foreground">Repeated local overrides</p></div>
                <div className="bg-muted p-5"><p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Underlying issue</p><p className="mt-3 text-sm text-foreground">Low trust and unclear ownership</p></div>
                <div className="bg-muted p-5"><p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Strategic response</p><p className="mt-3 text-sm text-foreground">Treat the system as a product</p></div>
              </div>
            </Section>

            <Section id="diagnosis" eyebrow="02 / Diagnosis" title="Start with the workarounds, not the component count.">
              <p>A credible diagnosis combines repository evidence with the day-to-day experience of contributors. The goal is not to audit for compliance; it is to find where the system makes the right thing harder than the local alternative.</p>
              <Point title="Map fragmentation by journey">Sample critical journeys across products. Compare the same interaction—such as form validation, empty states, navigation, or destructive actions—in design files and shipped interfaces. Record where a shared primitive exists, where it is forked, and why teams chose a local solution.</Point>
              <Point title="Interview across the contribution loop">Talk with frequent adopters, occasional users, maintainers, and teams who have opted out. Ask for the last time the system blocked progress. Distinguish a missing component from poor documentation, a release delay, an accessibility gap, or an unresponsive review process.</Point>
              <Point title="Trace the cost of inconsistency">Use small, observable samples: duplicated component variants, design-to-code mismatches, defect patterns, review comments, and time spent rebuilding common flows. Avoid broad claims about productivity until a baseline and measurement method are agreed.</Point>
              <p>The output is a service blueprint: discover a pattern, decide whether it belongs in the system, design and implement it, review it, release it, and support it in products. Every handoff that has no owner or predictable turnaround is a potential adoption failure.</p>
              <div className="border-y border-border py-5">
                <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">Illustrative worked example · form validation</p>
                <p>A hypothetical organization has three validation patterns: errors appear only after submit, inline while typing, or on field blur. Audit each against keyboard use, screen-reader announcement, correction path, design/code parity, and local overrides. A shared pattern should be adopted only if it serves the important flows; an exception should record its rationale, owner, and review date, then be retired or renewed deliberately.</p>
              </div>
              <p>For each sampled component, record whether it is supported, whether design and code match, accessibility findings, eligible usage, local overrides, owner, and migration cost. Package downloads are not adoption; adoption is the share of eligible work using a supported pattern.</p>
            </Section>

            <Section id="north-star" eyebrow="03 / North star" title="Make the reliable path the easiest path.">
              <p>The north star is not maximum reuse. It is teams shipping coherent, accessible experiences with less avoidable reinvention. A strong system makes high-quality defaults easy to find and safe to adopt while allowing teams to extend them when product context genuinely demands it.</p>
              <div className="flex flex-col gap-5">
                <Point title="Useful before exhaustive">Solve the highest-frequency and highest-risk patterns first. A short, reliable set of foundations beats a sprawling catalog that is only partly maintained.</Point>
                <Point title="Accessible by default">Treat keyboard use, semantic structure, focus behavior, contrast, and assistive technology as acceptance criteria—not a later quality pass.</Point>
                <Point title="One source of truth, many clear views">Connect design guidance, implementation, examples, and change history. A consumer should not need to reverse-engineer which file is current.</Point>
                <Point title="Explicit flexibility">Document extension points and supported variations. A system that forces every product into one context-free pattern will produce silent forks.</Point>
                <Point title="Measured through outcomes">Track whether teams can discover, adopt, and contribute successfully, alongside technical quality and accessibility. Downloads alone are not adoption.</Point>
              </div>
            </Section>

            <Section id="operating-model" eyebrow="04 / Operating model" title="Governance should reduce uncertainty, not add ceremony.">
              <p>Ownership works best as a partnership. A small core group maintains foundations and release quality; product teams bring real use cases and participate in decisions. This avoids two failure modes: a central team that cannot keep up with product needs, and a fully decentralized system that recreates fragmentation.</p>
              <div className="overflow-x-auto border border-border">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <caption className="sr-only">Proposed ownership model for design system work</caption>
                  <thead className="bg-muted text-foreground"><tr><th className="p-4 font-semibold">Work</th><th className="p-4 font-semibold">Accountable owner</th><th className="p-4 font-semibold">Partner contribution</th></tr></thead>
                  <tbody className="divide-y divide-border text-muted-foreground">
                    <tr><th scope="row" className="p-4 font-medium text-foreground">Foundations and releases</th><td className="p-4">System team</td><td className="p-4">Product engineering</td></tr>
                    <tr><th scope="row" className="p-4 font-medium text-foreground">Pattern proposals</th><td className="p-4">Requesting product team</td><td className="p-4">Design system maintainers</td></tr>
                    <tr><th scope="row" className="p-4 font-medium text-foreground">Accessibility standards</th><td className="p-4">Shared quality owner</td><td className="p-4">Design, engineering, QA</td></tr>
                    <tr><th scope="row" className="p-4 font-medium text-foreground">Exceptions and migration</th><td className="p-4">Product team</td><td className="p-4">System team advises</td></tr>
                  </tbody>
                </table>
              </div>
              <p>Every contribution should have a lightweight path: a clear request template, a named reviewer, decision criteria, and expected next step. Publish a decision log so teams can understand not only what was decided, but why. For exceptions, record the context and revisit date instead of letting temporary divergence become permanent by accident.</p>
            </Section>

            <Section id="roadmap" eyebrow="05 / Roadmap" title="Sequence the evolution around trust.">
              <p>The roadmap is deliberately staged. Each phase earns the next by reducing uncertainty and validating the operating model in real product work.</p>
              <div className="flex flex-col gap-6">
                <Point title="Phase A — Establish the baseline">Inventory patterns across the highest-traffic flows, assess accessibility and technical health, identify duplicated work, and interview teams. Select a small pilot group with different levels of system maturity. Deliver an agreed baseline and a prioritized problem map.</Point>
                <Point title="Phase B — Stabilize the foundations">Clarify tokens, naming, component status, versioning, and support ownership. Fix the defects that repeatedly push teams into workarounds. Improve search and examples for the most-used patterns before expanding the catalog.</Point>
                <Point title="Phase C — Prove the end-to-end contribution loop">Choose a real product journey and take it from request through design, implementation, documentation, release, and adoption. Measure cycle time and capture where review or tooling slows the work. Turn pilot learnings into contributor guidance.</Point>
                <Point title="Phase D — Migrate by value, not by mandate">Prioritize migrations where customer impact, accessibility risk, or maintenance cost is high. Provide codemods or migration recipes when appropriate. Keep teams informed about breaking changes, deprecation windows, and supported alternatives.</Point>
                <Point title="Phase E — Expand with evidence">Grow into adjacent patterns only when owners and quality checks are sustainable. Review the roadmap with consumers regularly; retire unused or confusing patterns rather than treating every published component as permanent.</Point>
              </div>
            </Section>

            <Section id="measurement" eyebrow="06 / Measurement" title="Measure adoption, quality, and the cost of change.">
              <p>Targets should be set after a baseline and treated as directional hypotheses. A balanced scorecard helps avoid optimizing for component reuse at the expense of product quality.</p>
              <ul className="list-disc flex flex-col gap-3 pl-5 marker:text-primary">
                <li><strong className="text-foreground">Adoption:</strong> share of eligible new work using maintained patterns; active teams using current releases; time-to-first-success for a new consumer.</li>
                <li><strong className="text-foreground">Experience:</strong> contributor satisfaction, search success, documentation usefulness, and the reasons teams choose to fork.</li>
                <li><strong className="text-foreground">Quality:</strong> accessibility defects, visual regressions, component bug rate, and parity between design guidance and implementation.</li>
                <li><strong className="text-foreground">Flow:</strong> lead time from proposal to usable release, review turnaround, migration effort, and time spent on repeated implementation.</li>
                <li><strong className="text-foreground">Sustainability:</strong> maintenance capacity, stale documentation, unowned patterns, and the ratio of new work to upkeep.</li>
              </ul>
              <p>Use both quantitative signals and short qualitative reviews. A sudden rise in adoption may mean teams found value—or that a policy forced usage. The metric only becomes useful when paired with the question it is meant to answer.</p>
            </Section>

            <Section id="risks" eyebrow="07 / Risks & trade-offs" title="The system can become a product bottleneck too.">
              <Point title="Over-centralization">If all decisions wait for a small team, delivery stalls. Mitigate with clear decision rights, shared maintainership, and documented extension rules.</Point>
              <Point title="Premature standardization">Abstracting too early can encode assumptions that do not fit multiple products. Pilot patterns across different contexts and keep scope small until the shared need is proven.</Point>
              <Point title="Migration without value">A mandate to replace everything creates churn without customer benefit. Prioritize changes by risk, customer impact, and ongoing cost; let stable legacy patterns wait.</Point>
              <Point title="Vanity adoption metrics">Downloads or imports can rise while teams remain dissatisfied. Pair telemetry with interviews, quality checks, and direct observation of real delivery.</Point>
              <p>The central trade-off is consistency versus local fit. The answer is not to maximize one side, but to make the boundaries explicit: which foundations are firm, which patterns are adaptable, and which cases deserve a local solution.</p>
            </Section>

            <Section id="takeaways" eyebrow="08 / Takeaways" title="A design system is an organizational capability.">
              <p>Healthy design systems are built through reliable service as much as through polished components. Teams adopt the system when it is understandable, responsive, and credible in the situations that matter to them. The work therefore spans strategy, documentation, engineering quality, accessibility, release management, and relationship-building.</p>
              <p>The most important shift is from asking, “How many components can we publish?” to asking, “Can a product team solve a customer problem with less avoidable effort and greater confidence because this system exists?” That question keeps the roadmap connected to users and makes the system accountable to outcomes.</p>
              <div className="border-y border-border py-6"><p className="font-serif text-2xl leading-snug text-foreground">A system succeeds when teams choose it because it helps them do better work—not because a checklist says they must.</p></div>
              <p>For a real engagement, the next step would be to validate the diagnosis with the organization&apos;s own repository, product journeys, accessibility findings, and team interviews, then set targets against a transparent baseline.</p>
              <Link href="/case-studies" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground hover:text-primary">Explore more case studies <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </Section>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  )
}
