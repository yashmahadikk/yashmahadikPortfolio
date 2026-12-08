import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export const metadata: Metadata = {
  title: "The Hindu: testing whether a better next read builds a subscription habit | Yash Mahadik",
  description: "An independent product study proposing a focused article-end discovery experiment, with explicit evidence limits and corrected illustrative subscription arithmetic.",
}

const sections = [
  ["problem", "The reader's job"],
  ["evidence", "What is known—and not known"],
  ["choice", "The product choice"],
  ["journey", "A reader journey worth continuing"],
  ["operating-model", "Editorial operating model"],
  ["experiment", "A test that respects editorial trust"],
  ["measurement", "Measurement plan and decision rules"],
  ["economics", "Illustrative arithmetic, not a forecast"],
  ["decision", "Decision and what would change it"],
]

export default function TheHinduCaseStudy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto w-full max-w-[1600px] px-5 pb-16 pt-24 md:px-8 md:pt-28 lg:px-12">
        <article className="mx-auto max-w-6xl">
          <Link href="/case-studies" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            <ArrowLeft aria-hidden="true" size={16} /> Back to case studies
          </Link>
          <header className="border-b border-border pb-8 md:pb-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">Independent product research · Digital news</p>
            <h1 className="max-w-4xl text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">The Hindu: testing whether a better next read builds a subscription habit</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">A reader finishing one article may already have achieved their goal. I would test whether a relevant, editorially sound next-read choice helps readers who want to continue—not assume that every single-article visit is a failure.</p>
            <dl className="mt-6 grid gap-4 border-y border-border py-4 text-sm sm:grid-cols-2">
              <div><dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Stage</dt><dd className="mt-1">Product analysis and experiment proposal</dd></div>
              <div><dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Evidence boundary</dt><dd className="mt-1 leading-relaxed text-muted-foreground">Traffic, bounce, audience segments, and conversion assumptions from the earlier case materials have no raw dataset or verified denominator in this project.</dd></div>
            </dl>
          </header>

          <div className="grid gap-10 pt-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
            <nav aria-label="On this page" className="h-fit lg:sticky lg:top-24">
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">On this page</p>
              <ol className="flex flex-col gap-2 border-l border-border pl-4">{sections.map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{label}</a></li>)}</ol>
            </nav>

            <div className="min-w-0 max-w-[74ch]">
              <section className="mb-8 border-b border-border pb-7">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">60-second read</p>
                <p className="text-lg leading-relaxed text-foreground">Start with one article-end recommendation experiment for readers who have just finished an eligible article. Measure useful subsequent reading and later return, while guarding editorial trust and subscription outcomes. Do not build a traffic or revenue forecast from an unverified visits-as-users denominator.</p>
              </section>

              <section id="problem" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">01 / Reader need</p>
                <h2 className="mb-5 font-serif text-3xl">A next read is useful only when it serves the reader&apos;s intent</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>A person arriving from search may want one answer and leave satisfied. A returning reader may be looking for a second perspective, a related development, or a deeper explanation. Treating both sessions as identical makes a raw bounce rate a poor proxy for product failure. The product question is narrower: can the article-end moment help a willing reader continue without making the publication feel like it is optimizing for clicks over journalism?</p>
                  <p>The strongest first surface is the end of an article. The reader has context, the editorial team can explain why a story is relevant, and the next step does not require restructuring the entire home page or paywall. A next-read choice can support discovery, but a click is not the same as comprehension, satisfaction, or subscription intent.</p>
                </div>
              </section>

              <section id="evidence" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">02 / Evidence</p>
                <h2 className="mb-5 font-serif text-3xl">Separate audit observations from behavior claims</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>The earlier analysis used web-traffic estimates and segment assumptions, but it treated 32 million monthly visits as if they were unique people and then applied audience percentages to that number. Visits, visitors, registered readers, subscribers, and households are different units. Without a verified analytics export and a defined period, that funnel cannot support audience sizing or a subscription projection.</p>
                  <p>Product observations can still guide a test: a recommendation may be old, only loosely related, or hidden below the end of the article. Those are interface and content-quality risks, not proof that readers leave because recommendations are weak. Competitor review also cannot validate willingness to subscribe or establish a causal effect on retention.</p>
                  <p>Accordingly, the page does not retain the earlier market-share comparisons, bounce estimates, monthly active-day targets, or claims that engagement gaps are entirely fixable without editorial change. Those questions need current, scoped data and editorial input.</p>
                </div>
              </section>

              <section id="choice" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">03 / Product choice</p>
                <h2 className="mb-5 font-serif text-3xl">Test one coherent article-end experience first</h2>
                <p className="mb-5 leading-relaxed text-muted-foreground">I would compare a small set of options before committing to a full engagement layer. Continue Watching and other existing primary actions should remain prominent where they help returning readers; discovery-first placement should be tested for sessions with discovery intent rather than imposed on everyone.</p>
                <div className="overflow-x-auto border border-border">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <caption className="sr-only">Article-end product alternatives and trade-offs</caption>
                    <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">Option</th><th scope="col" className="p-3">Potential value</th><th scope="col" className="p-3">Trade-off</th></tr></thead>
                    <tbody className="divide-y divide-border text-muted-foreground">
                      <tr><th scope="row" className="p-3 text-foreground">Editorially selected next read</th><td className="p-3">Clear relevance and context</td><td className="p-3">Requires editor workflow and useful inventory</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Related-story module</th><td className="p-3">Scales across a broader catalog</td><td className="p-3">Can surface stale or weakly related items</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Subscription prompt</th><td className="p-3">Makes paid value visible</td><td className="p-3">Can interrupt a reader who has not seen the offer&apos;s value</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">No additional module</th><td className="p-3">Protects a focused reading experience</td><td className="p-3">Leaves an intentional continuation moment unused</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section id="journey" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">04 / Reader journey</p>
                <h2 className="mb-5 font-serif text-3xl">Design for a meaningful continuation, not an endless scroll</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>The continuation moment begins before a module is visible. The article should make it clear when a reader has reached the end, preserve a comfortable reading rhythm, and offer a small number of options that answer different needs. A reader who wants background should see an explainer; a reader following a live story should see the latest development; a reader who has finished should be able to leave without friction.</p>
                  <p>The recommendation itself should state its editorial rationale in plain language: for example, why this is the next development, the key background, or a contrasting perspective. That explanation gives the reader a way to assess relevance before clicking and gives editors a concrete quality standard beyond click-through rate.</p>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <div className="border border-border p-4"><p className="font-mono text-xs uppercase tracking-widest text-primary">Context</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">What has the reader just completed, and which topic or format is in view?</p></div>
                  <div className="border border-border p-4"><p className="font-mono text-xs uppercase tracking-widest text-primary">Choice</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Can the recommendation explain its relevance, freshness, and editorial role?</p></div>
                  <div className="border border-border p-4"><p className="font-mono text-xs uppercase tracking-widest text-primary">Outcome</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Did the reader engage with the next story in a way that suggests it was useful?</p></div>
                </div>
              </section>

              <section id="operating-model" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">05 / Operating model</p>
                <h2 className="mb-5 font-serif text-3xl">Recommendation quality needs editorial ownership</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>A useful product surface needs a practical operating rhythm. Editors should be able to define eligible stories, retire recommendations when a development changes, and flag sensitive contexts where automated adjacency is not appropriate. Product and engineering should make those choices visible rather than hiding them in a ranking rule.</p>
                  <p>The first release can use a small, deliberate inventory instead of attempting universal personalization. A short weekly review of surfaced stories, expired links, topic diversity, and reader feedback would make it possible to improve the underlying recommendation criteria before scaling the surface.</p>
                </div>
                <ul className="mt-5 list-disc flex flex-col gap-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                  <li>Define who can publish, approve, and retire a recommendation.</li>
                  <li>Set freshness expectations by content type rather than applying one time limit to every article.</li>
                  <li>Record editorial exceptions and sensitive-story exclusions so they can be audited later.</li>
                  <li>Review a sample of recommendations alongside their stated rationale, not only their click rate.</li>
                </ul>
              </section>

              <section id="experiment" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">06 / Proposed experiment</p>
                <h2 className="mb-5 font-serif text-3xl">Measure useful reading, not clicks alone</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>Define eligible readers and articles before random assignment. Compare the existing article-end experience with one focused recommendation treatment. Log exposure and assignment at the reader level where consent and platform rules permit, and account for repeat visits so a person does not silently cross between variants. The sample size and duration should follow a power calculation, baseline variance, business cycles, and the minimum meaningful effect—not an arbitrary two-week window.</p>
                  <p>The primary outcome should combine a qualified next-read action with evidence that the reader consumed enough of the next article to count as useful reading. Later return is a separate outcome with an explicit cohort and observation window. Secondary outcomes can include subscription starts, but an experiment should not assume that more articles automatically create more paid intent.</p>
                </div>
                <ul className="mt-5 list-disc flex flex-col gap-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                  <li>Guardrails: editorial trust, content diversity, page performance, subscription cancellations, and accessibility.</li>
                  <li>Separate reader-selected next steps from autoplay or accidental starts.</li>
                  <li>Allow an easy exit; do not treat a reader&apos;s completed goal as abandonment.</li>
                  <li>Review results by article topic and acquisition context without overfitting small segments.</li>
                </ul>
              </section>

              <section id="measurement" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">07 / Measurement plan</p>
                <h2 className="mb-5 font-serif text-3xl">Make the result interpretable before the first reader sees it</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>Before launch, write a measurement brief that fixes the unit of analysis, eligibility criteria, attribution window, and the definition of qualified reading. This prevents a late shift from reader-level outcomes to more flattering session metrics. It also makes clear how consented identity, anonymous sessions, and repeat visits are handled.</p>
                  <p>The team should precommit to a small set of decision rules. A recommendation module is worth expanding only when the confidence interval supports a practically meaningful improvement in qualified continuation or later return and guardrails stay within agreed limits. If the result is inconclusive, the next question is whether the intervention, the audience, or the measurement design needs to change—not whether to report the most favorable cut.</p>
                </div>
                <div className="mt-6 overflow-x-auto border border-border">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <caption className="sr-only">Proposed metrics for the article-end recommendation experiment</caption>
                    <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">Measure</th><th scope="col" className="p-3">Decision use</th><th scope="col" className="p-3">Interpretation risk</th></tr></thead>
                    <tbody className="divide-y divide-border text-muted-foreground">
                      <tr><th scope="row" className="p-3 text-foreground">Qualified next read</th><td className="p-3">Primary evidence of useful continuation</td><td className="p-3">Needs a transparent consumption threshold</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Later return</th><td className="p-3">Signals whether the surface supports a reading habit</td><td className="p-3">Can be influenced by news cycles and acquisition source</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Editorial and trust guardrails</th><td className="p-3">Protects the publication&apos;s long-term reader relationship</td><td className="p-3">Requires a mix of qualitative and behavioral signals</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section id="economics" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">08 / Illustrative arithmetic</p>
                <h2 className="mb-5 font-serif text-3xl">Correct arithmetic does not validate its assumptions</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>The earlier model used 4.6 million eligible readers and a movement from 0.4% to 0.9% conversion. That difference is 0.5 percentage points. Under those stated assumptions, 4.6 million × 0.5 percentage points yields 23,000 incremental subscribers. At ₹750 per subscriber per year, the simple gross subscription revenue is ₹17,250,000, or ₹1.725 crore for one modeled year.</p>
                  <p>This is illustrative gross revenue before churn, discounting, payment costs, timing, and attribution. The 4.6 million eligible population and conversion change are not verified. The earlier ad model multiplied people by an RPM without specifying monetized impressions, fill, period, or denominator; I have removed it rather than turn visits into ad revenue. No combined year-one or year-two uplift is claimed.</p>
                </div>
              </section>

              <section id="decision" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">09 / Decision</p>
                <h2 className="mb-5 font-serif text-3xl">Proceed only when reader value and editorial fit are visible</h2>
                <p className="leading-relaxed text-muted-foreground">The recommended next step is a scoped article-end test after confirming the audience denominator, eligibility rule, editorial ownership, and instrumentation. Expand only if readers find the next story useful and trust does not worsen. Stop or redesign if the treatment drives shallow clicks, narrows topic diversity, slows pages, or pressures editors to optimize for a metric that conflicts with reader value.</p>
                <aside className="mt-5 border-l-2 border-primary bg-muted/60 px-4 py-3 text-sm leading-relaxed text-foreground">What would change this decision? Verified event-level data showing a meaningful reader segment with unmet continuation intent, and a recommendation workflow that can meet editorial quality standards.</aside>
              </section>

              <section className="border-t border-border py-8">
                <h2 className="mb-3 font-serif text-2xl">Source note</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">This is a corrected analysis of the earlier case materials. The original traffic, audience, and subscription assumptions were not accompanied by raw analytics or a primary research record in this project. External market facts have been omitted rather than presented as current.</p>
                <Link href="/case-studies/product-strategy-deep-dive" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-primary underline underline-offset-4">Read the strategy methodology <ArrowUpRight aria-hidden="true" size={15} /></Link>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
