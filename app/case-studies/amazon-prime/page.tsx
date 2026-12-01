import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export const metadata: Metadata = {
  title: "Prime Video discovery: helping viewers choose with less uncertainty | Yash Mahadik",
  description: "A concept-design study for availability clarity, intent-led discovery, and recovery from empty search. No shipped change or measured lift is claimed.",
}

const screens = [
  "Home", "Contextual search", "Filtered search with availability", "Empty search", "Browse", "Title detail", "Poster onboarding", "Mood onboarding", "Episode-end playback", "Movie-end playback", "Watchlist", "Notifications", "Player", "Decide for Me",
]

export default function AmazonPrimeCaseStudy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto w-full max-w-[1600px] px-5 pb-16 pt-24 md:px-8 md:pt-28 lg:px-12">
        <article className="mx-auto max-w-6xl">
          <Link href="/case-studies" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><ArrowLeft aria-hidden="true" size={16} /> Back to case studies</Link>
          <header className="border-b border-border pb-8 md:pb-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">Product concept · Prime Video discovery</p>
            <h1 className="max-w-4xl text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">Prime Video discovery: helping viewers choose with less uncertainty</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">I explored how availability clarity, intent-led browsing, and better recovery could help a viewer choose a title without forcing a discovery-first journey on people who simply want to resume watching.</p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">Evidence boundary:</span> The designs are concept screens, not shipped changes. The supplied project prompt summarizes two overlapping deck exports; the PDFs and visual source screens were not attached here, so no screen gallery is recreated.</p>
            <a href="https://canva.link/3wroonm1t092k4x" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">View the full concept deck <ArrowUpRight aria-hidden="true" size={15} /></a>
          </header>

          <div className="grid gap-10 pt-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
            <nav aria-label="On this page" className="h-fit lg:sticky lg:top-24">
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">On this page</p>
              <ol className="flex flex-col gap-2 border-l border-border pl-4">
                {[["decision", "60-second read"], ["uncertainty", "The decision problem"], ["concepts", "Fourteen screens, one scope"], ["tradeoffs", "Alternatives and guardrails"], ["measurement", "How I would test"], ["economics", "Economic discipline"], ["reconsider", "What would change the choice"]].map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{label}</a></li>)}
              </ol>
            </nav>

            <div className="min-w-0 max-w-[74ch]">
              <section id="decision" className="mb-8 border-b border-border pb-7"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">60-second read</p><p className="text-lg leading-relaxed text-foreground">Start with availability clarity and one discovery-intent experiment. Keep Continue Watching prominent for returning viewers. Treat recommendations as hypotheses that need task-based usability work before an online test; do not use browse time or autoplay as a proxy for successful viewing.</p></section>

              <section id="uncertainty" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">01 / Problem framing</p>
                <h2 className="mb-5 font-serif text-3xl">The costly moment is uncertainty, not the existence of a large catalog</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>A viewer may be unsure whether a title is included, whether it fits the time available, whether a recommendation is relevant, or what to do after a search returns no result. Each uncertainty suggests a different interface response. A badge that reveals an extra rental price addresses entitlement uncertainty; a mood filter addresses intent; an empty-state recovery action addresses search failure.</p>
                  <p>The original deck describes a UX audit and competitor review. Those can expose design risks, but they do not establish why a viewer abandoned a session or validate causal churn claims. The old claims of a 97% decision-time reduction, 40% engagement growth, and 40% lower abandonment are unsupported by supplied test results and are removed. No fixed “average browse time” is presented as a measured baseline.</p>
                  <p>Returning viewers have a different job. Continue Watching should remain a strong primary path when resumption is the goal. A discovery-first arrangement should be tested only for sessions that indicate discovery intent, not applied to every home visit.</p>
                </div>
              </section>

              <section id="concepts" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">02 / Concept coverage</p>
                <h2 className="mb-5 font-serif text-3xl">Fourteen screens describe concept coverage, not fourteen validated features</h2>
                <p className="mb-5 leading-relaxed text-muted-foreground">The project summary identifies fourteen screens. The deck introduction reportedly says ten surfaces; I use “fourteen screens” consistently here. Each screen should be read as a response to a particular uncertainty, not as evidence that users requested or successfully used the feature.</p>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {screens.map((screen, index) => <li key={screen} className="flex gap-3 border-b border-border py-2 text-sm"><span className="w-6 shrink-0 font-mono text-xs tabular-nums text-muted-foreground">{String(index + 1).padStart(2, "0")}</span><span>{screen}</span></li>)}
                </ul>
                <div className="mt-6 flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>Availability before a click reduces avoidable dead ends. Intent and mood filters should help narrow the set without pretending to read emotion. Recommendation labels should explain a real signal in ordinary language—“Because you watched…”—rather than display an uncalibrated “94% Match.” Search should offer useful alternatives when a query has no result. Watchlist sorting should use known save dates or verified expiry information, not inferred intent.</p>
                  <p>Onboarding should preserve skip and opt-out through every step. Player and end-of-title flows need explicit controls. “Decide for Me” should constrain picks to actual availability and time, and repeated passes should lead to refined constraints, a fresh set, or an exit—not forced playback. Twelve visible posters are a recognition interface, not a short-term-memory test, so the 7±2 principle does not justify a fixed poster count.</p>
                </div>
              </section>

              <section id="tradeoffs" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">03 / Alternatives and guardrails</p>
                <h2 className="mb-5 font-serif text-3xl">Make the first bet smaller than the concept set</h2>
                <div className="overflow-x-auto border border-border">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <caption className="sr-only">Prime Video concept alternatives and product trade-offs</caption>
                    <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">Choice</th><th scope="col" className="p-3">Benefit</th><th scope="col" className="p-3">Risk to test</th></tr></thead>
                    <tbody className="divide-y divide-border text-muted-foreground">
                      <tr><th scope="row" className="p-3 text-foreground">Availability clarity</th><td className="p-3">Avoids starting a journey for unavailable or separately paid content</td><td className="p-3">Entitlement copy and catalog freshness</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Intent-led browse</th><td className="p-3">Helps a viewer express a task or time budget</td><td className="p-3">Extra controls can slow a simple choice</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Recommendation explanations</th><td className="p-3">Makes a suggestion easier to assess</td><td className="p-3">Reason text may imply unsupported personalization</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Autoplay after repeated passes</th><td className="p-3">Removes a choice step</td><td className="p-3">Conflicts with user autonomy; rejected</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section id="measurement" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">04 / Proposed validation</p>
                <h2 className="mb-5 font-serif text-3xl">Test the comprehension task before the engagement hypothesis</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>First run task-based usability sessions with viewers using the relevant device controls. Ask them to find something included in their plan, choose a title for a stated time budget, recover from an empty search, and resume a show. Include keyboard, remote-control, touch, loading, error, and accessibility paths. Record comprehension and observed task completion; do not call a heuristic review a validation study.</p>
                  <p>If those tasks are clear, a discovery-intent experiment can compare the existing experience with availability clarity plus one focused discovery change. Define eligible sessions and intentional play in advance. Browse-and-leave rate can be diagnostic, but pair it with satisfactory viewing and avoid rewarding accidental starts. Time-to-first-play is secondary, not the goal.</p>
                </div>
                <ul className="mt-5 list-disc flex flex-col gap-2 pl-5 text-sm text-muted-foreground">
                  <li>Guardrails: early exits, resumption success, entitlement comprehension, accessibility, paid-content conversion, and later retention.</li>
                  <li>Separate a viewer choice from autoplay and measure whether the title was actually watched intentionally.</li>
                  <li>Size and duration depend on the baseline, assignment unit, minimum effect, power, and business cycle.</li>
                </ul>
              </section>

              <section id="economics" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">05 / Economics</p>
                <h2 className="mb-5 font-serif text-3xl">Do not turn a broken bridge into an impact headline</h2>
                <p className="leading-relaxed text-muted-foreground">The earlier deck multiplies 6.2 million by 4% and $18 to reach $4.464 million, not $40 million. More importantly, it then connects a global membership revenue figure to Prime Video ARR without a valid attribution bridge. I have removed that bridge. A future retention model would need eligible annual memberships, an attributable annual value, a defined retention effect, and evidence that the experience caused it. Subscription price is not lifetime value without a lifetime model.</p>
              </section>

              <section id="reconsider" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">06 / Decision</p>
                <h2 className="mb-5 font-serif text-3xl">What would change the scope?</h2>
                <p className="leading-relaxed text-muted-foreground">I would expand beyond availability clarity only if task research shows a specific discovery uncertainty, the proposed interaction helps viewers resolve it, and the measured result improves intentional viewing without harming resumption, accessibility, or trust. The source deck remains available for visual inspection. Its PDF exports were not attached to this project, so the screens are not embedded here.</p>
                <Link href="/case-studies/how-i-work" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-primary underline underline-offset-4">How I work <ArrowUpRight aria-hidden="true" size={15} /></Link>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
