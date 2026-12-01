import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export const metadata = {
  title: "From competing opportunities to a testable product strategy | Yash Mahadik",
  description:
    "An illustrative methodology essay about choosing one product bet under a fixed capacity constraint, sequencing evidence, and defining stop/scale rules.",
}

const contents = [
  ["brief", "The strategy brief"],
  ["framing", "Frame the real problem"],
  ["evidence", "Build an evidence base"],
  ["choices", "Make the strategic choices"],
  ["bets", "Connect bets to outcomes"],
  ["roadmap", "Sequence the learning"],
  ["operating", "Make execution part of strategy"],
  ["evaluation", "Evaluate and adapt"],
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

export default function ProductStrategyDeepDivePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />
      <article className="mx-auto w-full max-w-6xl px-5 pb-16 pt-28 md:px-8 md:pt-36">
        <Link href="/case-studies" className="mb-10 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft size={16} aria-hidden="true" /> Back to Case Studies
        </Link>

        <header className="grid gap-10 border-b border-border pb-12 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-16">
          <div>
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-primary">Product strategy / Opportunity to execution</p>
            <h1 className="max-w-4xl text-balance font-serif text-4xl leading-tight tracking-tight md:text-6xl">
              From competing opportunities to a testable product strategy
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              This methodology essay follows one fictional B2B collaboration product through a fixed next-quarter capacity constraint: one product squad can pursue one major bet while protecting reliability work. The example compares core activation, recurring use, and an adjacent segment, then makes the trade-offs and evidence thresholds explicit.
            </p>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Framing note: this is an illustrative strategy deep dive, not a claim about a named company or achieved business results. Metrics and experiments are examples to adapt and validate with real customer and market data.
            </p>
          </div>
          <aside className="flex flex-col gap-5 border-t border-border pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0" aria-label="Case study details">
            <div><p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Focus</p><p className="mt-2 text-sm">Product strategy, discovery, prioritization</p></div>
            <div><p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Audience</p><p className="mt-2 text-sm">Product teams and company leaders</p></div>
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
            <Section id="brief" eyebrow="01 / Strategy brief" title="A strategy is not a longer list of priorities.">
              <p>Organizations rarely lack ideas. They lack agreement about which opportunities deserve scarce time, what evidence would change the decision, and how the work will create value for both customers and the business. Under pressure, a strategy document often becomes a catalogue of initiatives: everything is important, success is described in broad terms, and delivery teams are left to infer the actual trade-offs.</p>
              <p>This case uses a deliberately generic product context: a team has a valuable existing product, growth is becoming less predictable, customer requests are piling up, and leadership is considering several paths—improve the core experience, expand to an adjacent audience, or add a new monetization layer. The strategy challenge is to find a coherent choice, not to endorse all three.</p>
              <p>The process begins by defining a decision window. What must be true in the next planning horizon? Which customer or business outcome is underperforming? What decisions are reversible, and which ones would create significant long-term cost? These questions set the boundaries for discovery and prevent research from becoming an open-ended exercise.</p>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="bg-muted p-5"><p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Customer value</p><p className="mt-3 text-sm text-foreground">A meaningful job gets easier</p></div>
                <div className="bg-muted p-5"><p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Business value</p><p className="mt-3 text-sm text-foreground">A durable outcome improves</p></div>
                <div className="bg-muted p-5"><p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Strategic focus</p><p className="mt-3 text-sm text-foreground">Trade-offs are explicit</p></div>
              </div>
            </Section>

            <Section id="framing" eyebrow="02 / Problem framing" title="Choose a problem before choosing a solution.">
              <p>Start with the customer and the moment of friction. A useful problem statement names who is struggling, what they are trying to do, what prevents progress, and why solving that friction matters now. It should not prescribe the feature in its wording.</p>
              <Point title="Separate symptoms from causes">A decline in repeat use is a signal, not an explanation. Possible causes may include weak first value, poor reliability, an audience mismatch, limited recurring need, or a competing alternative. Each explanation implies different product work.</Point>
              <Point title="Name the segment and context">“Our users” is too broad to guide a choice. Specify the audience, experience level, job frequency, constraints, and context. A segment is useful when it predicts distinct needs or behavior—not merely when it is easy to describe demographically.</Point>
              <Point title="Define the opportunity without pitching a feature">Use a customer-centered formulation such as: people in a particular situation need to accomplish a job but encounter a specific barrier. This leaves room for multiple solution paths and makes interviews less leading.</Point>
              <p>Translate the problem into a small set of competing opportunity hypotheses. For each, describe the customer evidence that would support it, the business mechanism that could make it valuable, and the assumptions that remain unproven. This gives the team something concrete to investigate before committing to a build.</p>
            </Section>

            <Section id="evidence" eyebrow="03 / Evidence" title="Combine what customers say with what behavior shows.">
              <p>Good strategy uses multiple evidence types because no single source answers every question. Quantitative data can reveal where behavior changes; qualitative research can explain the circumstances and meaning behind it; market analysis can show how customers meet the need today and what alternatives are emerging.</p>
              <div className="overflow-x-auto border border-border">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <caption className="sr-only">Evidence sources and the strategic questions they help answer</caption>
                  <thead className="bg-muted text-foreground"><tr><th className="p-4 font-semibold">Evidence source</th><th className="p-4 font-semibold">Useful for</th><th className="p-4 font-semibold">Watch out for</th></tr></thead>
                  <tbody className="divide-y divide-border text-muted-foreground">
                    <tr><th scope="row" className="p-4 font-medium text-foreground">Behavioral analytics</th><td className="p-4">Finding friction, frequency, and cohort differences</td><td className="p-4">Confusing correlation with cause</td></tr>
                    <tr><th scope="row" className="p-4 font-medium text-foreground">Customer interviews</th><td className="p-4">Understanding jobs, context, and workarounds</td><td className="p-4">Treating stated intent as proven demand</td></tr>
                    <tr><th scope="row" className="p-4 font-medium text-foreground">Support and sales signals</th><td className="p-4">Surfacing unmet needs and buying friction</td><td className="p-4">Over-weighting the loudest account</td></tr>
                    <tr><th scope="row" className="p-4 font-medium text-foreground">Market and competitor review</th><td className="p-4">Understanding alternatives and shifting expectations</td><td className="p-4">Copying features without the underlying context</td></tr>
                  </tbody>
                </table>
              </div>
              <p>Triangulate before you conclude. If interviews suggest high urgency but behavior shows little follow-through, investigate barriers such as access, switching cost, or a mismatch between the sample and the broader audience. Record evidence quality and confidence beside each strategic belief; uncertainty should be visible rather than hidden inside polished slides.</p>
            </Section>

            <Section id="choices" eyebrow="04 / Strategic choices" title="State where to play, how to win, and what not to do.">
              <p>A coherent strategy makes linked choices. It identifies the customer arena, a distinctive value proposition, the capabilities required to deliver it, and the activities that reinforce the advantage. If those pieces do not fit, the roadmap becomes a collection of unrelated bets.</p>
              <Point title="Where to play">Select an initial segment and use case where the need is important, the product can credibly help, and the team can reach customers. Boundaries are a strength: they focus learning and keep early execution tractable.</Point>
              <Point title="How to win">Describe why the chosen audience would prefer this product over its current workaround or alternative. The answer may be speed, trust, workflow fit, quality, lower effort, or a combination—but it must matter to the target segment and be deliverable by the organization.</Point>
              <Point title="Capabilities to build">Identify the product, operational, technical, and go-to-market capabilities that make the promise real. Capabilities are not a generic list of competencies; they are the specific things the company must reliably do better.</Point>
              <Point title="What to defer">Write down attractive opportunities the team will not pursue in this horizon, and why. This reduces hidden commitments and provides a principled response when new requests appear.</Point>
              <p>A useful strategy can be stated in a few testable sentences. If a team cannot explain the choice without relying on slogans, the work is not finished. Invite dissent early, surface conflicting assumptions, and distinguish evidence-based disagreement from differences in risk tolerance.</p>
              <Point title="Illustrative choice under fixed capacity">In the fictional example, prioritize core activation because the assumed capacity is one major bet and the team cannot yet support a second audience. Defer recurring-use mechanics until a real recurring job is evidenced; defer the adjacent segment until service needs and willingness to switch are understood. This is an example of reasoning, not an employer roadmap.</Point>
              <div className="border-y border-border py-5">
                <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">Decision log template · illustrative entry</p>
                <p><strong className="text-foreground">Choice:</strong> improve core activation. <strong className="text-foreground">Assumption:</strong> target users fail to reach first value because one reversible step is unclear. <strong className="text-foreground">Evidence needed:</strong> task observation and baseline completion by eligible cohort. <strong className="text-foreground">Review rule:</strong> stop or reframe if the friction is not present or the treatment harms completion quality.</p>
              </div>
              <p>Evidence that would reverse the choice: research showing activation is already reliable while a distinct, frequent recurring job is poorly served and customers have a credible reason to return. The choice is intentionally revisable rather than hidden inside a weighted score.</p>
            </Section>

            <Section id="bets" eyebrow="05 / Strategic bets" title="Connect initiatives to a chain of value.">
              <p>Each proposed bet should connect a customer problem to behavior change and then to a business outcome. This chain makes assumptions legible and helps teams choose leading indicators that can be observed before lagging results arrive.</p>
              <div className="border-y border-border py-6"><p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Value chain to test</p><p className="mt-4 font-serif text-xl leading-relaxed text-foreground md:text-2xl">Customer friction → useful intervention → changed behavior → customer outcome → business outcome</p></div>
              <Point title="Bet A — Improve the core journey">Hypothesis: removing a high-friction step for the target segment will help more people reach first value. Test with moderated prototypes and a measured product experiment. Observe task completion, time-to-value, and downstream return—not just clicks on the new affordance.</Point>
              <Point title="Bet B — Strengthen a recurring use case">Hypothesis: a more complete workflow will give customers a reason to return naturally. Validate the recurrence pattern with cohort analysis and interviews before investing in reminders or engagement mechanics.</Point>
              <Point title="Bet C — Explore an adjacent segment">Hypothesis: a nearby audience shares enough of the core job to be served with bounded product changes. Start with discovery and a concierge or prototype test; avoid building a second product before demand and service requirements are understood.</Point>
              <p>These are example bets rather than recommendations for a particular company. The correct portfolio depends on evidence, strategic intent, capacity, risk, and the cost of being wrong. Every bet should have a clear owner, a learning question, a decision date, and an explicit stop-or-scale rule.</p>
            </Section>

            <Section id="roadmap" eyebrow="06 / Roadmap" title="Sequence decisions so each step earns the next.">
              <p>A roadmap should express outcomes and learning, not pretend that uncertain feature delivery can be predicted precisely. Sequence work by what must be learned first, dependencies that are truly necessary, and the cost of delaying a decision.</p>
              <div className="flex flex-col gap-6">
                <Point title="Horizon 1 — Reduce uncertainty">Resolve the highest-risk assumptions with interviews, data analysis, prototypes, and small feasibility spikes. Time-box discovery; make the next investment decision explicit rather than treating research as an endless phase.</Point>
                <Point title="Horizon 2 — Prove a valuable behavior">Build the narrowest end-to-end experience that can test the intended customer behavior with an appropriate audience. Instrument it before launch and include support, operations, and reliability in the definition of done.</Point>
                <Point title="Horizon 3 — Scale what works">Expand audience, depth, or automation only after evidence supports repeatable value. Monitor performance across segments and cohorts so early success does not hide a poor fit elsewhere.</Point>
                <Point title="Continuous — Protect the core">Reserve capacity for reliability, accessibility, compliance, and product quality. New growth initiatives should not silently increase the cost or risk of the existing customer experience.</Point>
              </div>
              <p>Keep committed work distinct from options. A roadmap can show themes and decision points without implying certainty about every feature or date. When assumptions change, make the change visible and explain how new evidence altered the sequence.</p>
            </Section>

            <Section id="operating" eyebrow="07 / Operating model" title="Strategy becomes real in the weekly decisions.">
              <p>Strategy is not complete when leadership approves a document. It becomes operational through product reviews, funding choices, team goals, discovery habits, and the decisions people make when trade-offs appear. Without those links, teams can execute every planned feature and still move the business in the wrong direction.</p>
              <ul className="list-disc flex flex-col gap-3 pl-5 marker:text-primary">
                <li><strong className="text-foreground">Share the narrative:</strong> explain the customer problem, strategic choices, evidence, and intentional exclusions—not just a set of targets.</li>
                <li><strong className="text-foreground">Give teams decision space:</strong> align on outcomes and guardrails, then let teams choose local solutions and surface new evidence.</li>
                <li><strong className="text-foreground">Keep a decision log:</strong> record key choices, owner, evidence, assumptions, and review date so the strategy can be challenged constructively.</li>
                <li><strong className="text-foreground">Align incentives and capacity:</strong> avoid asking teams to focus on one outcome while rewarding unrelated activity or reserving no time for the work.</li>
                <li><strong className="text-foreground">Make dependencies explicit:</strong> assign owners for platform, data, legal, service, and go-to-market work that crosses team boundaries.</li>
              </ul>
              <p>Leadership reviews should ask what has been learned, what customer or business behavior changed, and whether the original assumptions still hold. A status meeting focused only on percent complete encourages output reporting and delays the uncomfortable but valuable conversation about whether a bet is working.</p>
            </Section>

            <Section id="evaluation" eyebrow="08 / Evaluation" title="Treat strategy as a durable direction, not a fixed script.">
              <p>Define a small measurement tree. Start with a lagging business outcome, identify customer outcomes that plausibly drive it, and choose leading indicators that are both observable and actionable. Add quality guardrails to ensure growth is not purchased through degraded trust, reliability, or accessibility.</p>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="border border-border p-5"><p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Leading signals</p><p className="mt-3 text-sm text-foreground">Activation, task success, repeated use, time-to-value, and successful completion by target segment.</p></div>
                <div className="border border-border p-5"><p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Outcome signals</p><p className="mt-3 text-sm text-foreground">Retention, customer expansion, sustainable revenue, lower service cost, or another business goal tied to the strategy.</p></div>
                <div className="border border-border p-5"><p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Guardrails</p><p className="mt-3 text-sm text-foreground">Reliability, customer trust, accessibility, support burden, and unintended impact across cohorts.</p></div>
                <div className="border border-border p-5"><p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Learning cadence</p><p className="mt-3 text-sm text-foreground">A regular review of evidence, confidence, decisions, and whether the next investment still makes sense.</p></div>
              </div>
              <p>Before each experiment, write down the hypothesis, audience, expected behavior, success threshold, guardrails, and decision that follows. If results are inconclusive, do not massage the metric into a win; improve the test, gather a different kind of evidence, or decide that the uncertainty is acceptable.</p>
              <p>The final strategy should be compact enough to remember and detailed enough to guide trade-offs. Its quality is visible when teams can explain what they are optimizing for, what they are not doing, and what new evidence would cause them to change course.</p>
              <Link href="/case-studies" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground hover:text-primary">Explore more case studies <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </Section>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  )
}
