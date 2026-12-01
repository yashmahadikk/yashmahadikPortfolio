import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export const metadata: Metadata = {
  title: "Chase Compass: testing financial task success beyond feature engagement | Yash Mahadik",
  description: "A financial-planning concept focused on user-selected tasks, transparent goal progress, consent, and limits of engagement-based scoring.",
}

const sections = [["problem", "The user job"], ["evidence", "Research and limits"], ["alternatives", "Product options"], ["concept", "A safer concept"], ["economics", "Projection correction"], ["test", "Proposed validation"]]

export default function ChaseCaseStudyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto w-full max-w-[1600px] px-5 pb-16 pt-24 md:px-8 md:pt-28 lg:px-12">
        <article className="mx-auto max-w-6xl">
          <Link href="/case-studies" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><ArrowLeft aria-hidden="true" size={16} /> Back to case studies</Link>
          <header className="border-b border-border pb-8 md:pb-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">Product concept · Independent analysis</p>
            <h1 className="max-w-4xl text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">Chase Compass: testing financial task success beyond feature engagement</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">A proposed planning experience for people with a specific financial job—not a reason to maximize app opens. The goal is to help a person complete a task, understand their progress, and remain in control of their financial data.</p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">Evidence boundary:</span> The source reports a 52-person survey and 12 interviews but does not provide complete recruitment, date, geography, or longitudinal evidence. This is not an official Chase product or measured Chase outcome.</p>
            <a href="https://chasecompass.vercel.app" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">View concept prototype <ArrowUpRight aria-hidden="true" size={15} /></a>
          </header>
          <div className="grid gap-10 pt-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
            <nav aria-label="On this page" className="h-fit lg:sticky lg:top-24"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">On this page</p><ol className="flex flex-col gap-2 border-l border-border pl-4">{sections.map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{label}</a></li>)}</ol></nav>
            <div className="min-w-0 max-w-[74ch]">
              <section className="mb-8 border-b border-border pb-7"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">60-second read</p><p className="text-lg leading-relaxed text-foreground">Low feature count does not necessarily mean failure. A quick balance check or transfer may be exactly what a customer needed. Start with people who have an unmet planning job, compare simple navigation and contextual help with a goal-based concept, and measure task success and comprehension—not app engagement as a proxy for financial health.</p></section>
              <section id="problem" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">01 / User job</p>
                <h2 className="mb-5 font-serif text-3xl">A useful financial task can be brief</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>The initial concept framed low feature engagement as a retention problem. That premise needs testing. A person who opens a banking app, checks a balance, and completes a transfer may have achieved their goal efficiently. More time in a financial app is not inherently better, and low usage should not be scored as poor financial health.</p>
                  <p>A stronger starting segment is someone who has explicitly chosen a planning task—such as preparing for a bill, building a savings goal, or understanding a cash-flow gap—and cannot currently complete it with confidence. The feature should begin with that job rather than infer financial intent from how often someone opens the app.</p>
                </div>
              </section>
              <section id="evidence" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">02 / Evidence</p>
                <h2 className="mb-5 font-serif text-3xl">Treat the reported research as directional</h2>
                <p className="leading-relaxed text-muted-foreground">The source materials report 52 survey participants and 12 interviews. Without recruitment, timing, geography, instrument, and raw records, these counts do not support a population estimate or a three-times twelve-month churn effect. A cross-sectional survey cannot establish longitudinal churn. The earlier claim that a subset of customers uses few features and is therefore likely to leave is a hypothesis, not a validated causal chain.</p>
              </section>
              <section id="alternatives" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">03 / Alternatives</p>
                <h2 className="mb-5 font-serif text-3xl">Compare a lighter intervention before adding an AI layer</h2>
                <div className="overflow-x-auto border border-border">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <caption className="sr-only">Chase Compass product options and trade-offs</caption>
                    <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">Option</th><th scope="col" className="p-3">Potential value</th><th scope="col" className="p-3">Risk or cost</th></tr></thead>
                    <tbody className="divide-y divide-border text-muted-foreground">
                      <tr><th scope="row" className="p-3 text-foreground">Simpler navigation</th><td className="p-3">Helps a customer find an existing tool</td><td className="p-3">Does not solve a missing planning workflow</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Contextual help</th><td className="p-3">Explains a step at the moment of need</td><td className="p-3">Can become intrusive or stale</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Goal-based progress view</th><td className="p-3">Makes a user-selected plan legible</td><td className="p-3">Depends on complete, current data</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">AI planning layer</th><td className="p-3">Can synthesize authorized financial context</td><td className="p-3">Adds consent, accuracy, explainability, and support risk</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>
              <section id="concept" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">04 / Concept refinement</p>
                <h2 className="mb-5 font-serif text-3xl">Show goal progress without inventing a financial-health score</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>A transparent goal-progress view is safer than a 300–900 score that resembles a formal credit score. Show the goal the customer selected, the inputs used, the date they were refreshed, and what is missing. If external accounts are connected, explain consent and data coverage, allow corrections, and provide a path to disconnect. Do not penalize people for low app usage or infer their financial wellbeing from product engagement.</p>
                  <p>Keep a non-AI path for customers who prefer direct navigation. Any recommendation should explain the underlying information, identify uncertainty, and let the user dismiss or correct it. A proposed fairness check is useful but does not itself establish compliance or eliminate unequal outcomes.</p>
                </div>
              </section>
              <section id="economics" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">05 / Projection correction</p>
                <h2 className="mb-5 font-serif text-3xl">Remove the unvalidated revenue claim</h2>
                <p className="leading-relaxed text-muted-foreground">The previous arithmetic of 10.7 million users × $3.50 per month × 12 equals $449.4 million per year, not $1.9 billion. That arithmetic does not validate the assumed 10.7 million converted users, the 40% conversion rate, or whether $3.50 represents revenue or profit. Because the unit and causal assumptions are unresolved, I remove the projection rather than present corrected multiplication as Chase economics.</p>
              </section>
              <section id="test" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">06 / Proposed validation</p>
                <h2 className="mb-5 font-serif text-3xl">Measure the task the customer chose</h2>
                <p className="leading-relaxed text-muted-foreground">Run moderated task research with people who have a stated planning need. Compare existing navigation, contextual guidance, and a goal-progress prototype. Measure successful completion, comprehension, correction, and confidence in the information. Only then consider a controlled product test with a defined eligible cohort and observation window.</p>
                <ul className="mt-5 list-disc flex flex-col gap-2 pl-5 text-sm leading-relaxed text-muted-foreground"><li>Guardrails: task errors, unwanted nudges, score anxiety, opt-outs, support needs, and inaccessible flows.</li><li>Measure durable progress and repeated useful engagement as separate outcomes.</li><li>Keep feature use out of any financial-health inputs.</li></ul>
                <aside className="mt-5 border-l-2 border-primary bg-muted/60 px-4 py-3 text-sm leading-relaxed text-foreground">What would change this decision? Evidence that customers with a specific unmet planning task cannot complete it today, and that a transparent goal view improves success without increasing confusion or anxiety.</aside>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
