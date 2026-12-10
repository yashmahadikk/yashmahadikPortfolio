import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { NotificationPolicyPreview } from "@/components/notification-policy-preview"
import { Navigation } from "@/components/navigation"

export const metadata: Metadata = {
  title: "Zepto notifications: earning repeat orders without notification fatigue | Yash Mahadik",
  description: "An independent product teardown of promotional notification relevance, user control, and a proposed test of incremental completed orders.",
}

const sections = [["context", "The notification job"], ["audit", "A useful audit"], ["journey", "The customer control loop"], ["options", "Alternatives"], ["policy", "A simple notification policy"], ["experiment", "Proposed experiment"], ["measurement", "Measurement and rollout"], ["decision", "Decision and guardrails"]]

export default function ZeptoCaseStudyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto w-full max-w-[1600px] px-5 pb-16 pt-24 md:px-8 md:pt-28 lg:px-12">
        <article className="mx-auto max-w-6xl">
          <Link href="/case-studies" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><ArrowLeft aria-hidden="true" size={16} /> Back to case studies</Link>
          <header className="border-b border-border pb-8 md:pb-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">Independent product research · Quick commerce</p>
            <h1 className="max-w-4xl text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">Zepto notifications: earning repeat orders without notification fatigue</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">The opportunity is not to send more notifications or maximize opens. It is to help an opted-in customer notice a relevant, useful reason to complete an order—while keeping essential updates reliable and promotional messages easy to control.</p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">Evidence boundary:</span> The earlier page included undated market, order, rider, and user figures, plus illustrative personas. Those are removed as current facts. This is a product teardown and proposed experiment, not an observed campaign result.</p>
          </header>
          <div className="grid gap-10 pt-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
            <nav aria-label="On this page" className="h-fit lg:sticky lg:top-24"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">On this page</p><ol className="flex flex-col gap-2 border-l border-border pl-4">{sections.map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{label}</a></li>)}</ol></nav>
            <div className="min-w-0 max-w-[74ch]">
              <section className="mb-8 border-b border-border pb-7"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">60-second read</p><p className="text-lg leading-relaxed text-foreground">Separate transactional messages from discretionary promotions. Test a simple relevance rule or user-selected reminder before adding learned targeting. Assign opted-in users to a narrowly scoped promotional intervention, measure incremental completed orders and contribution per eligible user, and protect notification controls and customer trust.</p></section>

              <section id="context" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">01 / Product context</p>
                <h2 className="mb-5 font-serif text-3xl">Transactional reliability and promotional relevance are different jobs</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>An order confirmation, substitution request, delivery update, or safety notice supports a transaction already in progress. A promotion, replenishment prompt, or personalized offer is discretionary. A test that suppresses promotional messages must not suppress essential order updates or make it harder to resolve an active order.</p>
                  <p>Quick-commerce moments can be time-sensitive, but relevance should come from a real context the product can explain. A saved item, a user-selected reminder, or a legitimate price change can provide a reason to notify. A model that predicts an open without demonstrating customer value is not the right first investment.</p>
                  <p>The original personas are best treated as illustrative situations, not research participants. One might want a selected household reminder; another might want fewer offers. The product should let a real customer express those preferences instead of assuming they fit a named persona.</p>
                </div>
              </section>

              <section id="audit" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">02 / Audit method</p>
                <h2 className="mb-5 font-serif text-3xl">Audit every message as a decision, not a send event</h2>
                <p className="mb-5 leading-relaxed text-muted-foreground">A useful audit records enough context to understand whether the message earned attention. Use real examples only when they were captured; otherwise mark the example hypothetical. The table below is a proposed schema, not a synthetic campaign-performance chart.</p>
                <div className="overflow-x-auto border border-border">
                  <table className="w-full min-w-[680px] text-left text-sm">
                    <caption className="sr-only">Proposed notification audit fields</caption>
                    <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">Field</th><th scope="col" className="p-3">What to record</th><th scope="col" className="p-3">Why it matters</th></tr></thead>
                    <tbody className="divide-y divide-border text-muted-foreground">
                      <tr><th scope="row" className="p-3 text-foreground">Timestamp and type</th><td className="p-3">When sent; transaction, promotion, reminder, or service notice</td><td className="p-3">Separates essential from optional communication</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Purchase context</th><td className="p-3">Relevant order, saved item, or explicit reminder</td><td className="p-3">Shows the reason the message was sent</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Relevance rationale</th><td className="p-3">Rule or user preference that matched</td><td className="p-3">Makes targeting explainable and auditable</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Action and control</th><td className="p-3">Action offered, frequency, mute, and opt-out state</td><td className="p-3">Connects the prompt to user agency</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section id="journey" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">03 / Customer control loop</p>
                <h2 className="mb-5 font-serif text-3xl">Give the customer a clear say in when a prompt is welcome</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>A notification only works when the customer can understand why it arrived and can change that outcome later. The strongest version of the experience starts in the product: a customer saves an item, chooses a reminder, or opts into a category-specific update. The notification then completes an explicit loop instead of interrupting an unrelated moment.</p>
                  <p>That loop should be visible after the message too. The destination needs to fulfill the promise made in the notification, show the relevant item or basket state, and make the next action obvious. If inventory, price, or delivery availability changes, the experience should disclose that change rather than creating a misleading path from prompt to checkout.</p>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <div className="border border-border p-4"><p className="font-mono text-xs uppercase tracking-widest text-primary">Set intent</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">The customer saves an item or selects a reminder and frequency they understand.</p></div>
                  <div className="border border-border p-4"><p className="font-mono text-xs uppercase tracking-widest text-primary">Earn attention</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">A prompt has a specific, explainable trigger and never replaces an essential service update.</p></div>
                  <div className="border border-border p-4"><p className="font-mono text-xs uppercase tracking-widest text-primary">Close the loop</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">The destination honors the message and leaves a clear path to adjust controls.</p></div>
                </div>
              </section>

              <section id="options" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">04 / Alternatives</p>
                <h2 className="mb-5 font-serif text-3xl">Earn a baseline before investing in ML</h2>
                <div className="overflow-x-auto border border-border">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <caption className="sr-only">Notification targeting alternatives and trade-offs</caption>
                    <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">Approach</th><th scope="col" className="p-3">Advantage</th><th scope="col" className="p-3">Trade-off</th></tr></thead>
                    <tbody className="divide-y divide-border text-muted-foreground">
                      <tr><th scope="row" className="p-3 text-foreground">Rules-based reminder</th><td className="p-3">Simple, explainable, low operational complexity</td><td className="p-3">May miss individual context or inventory changes</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">User-selected reminder</th><td className="p-3">Explicit intent and clear user control</td><td className="p-3">Requires setup and preference maintenance</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Learned send time/content</th><td className="p-3">Can adapt to patterns if enough clean data exists</td><td className="p-3">Adds model, privacy, explainability, and drift risk</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-5 leading-relaxed text-muted-foreground">Start with rules and explicit controls. Consider machine learning only after a stable baseline shows incremental value, data quality is adequate, and targeting does not undermine customer trust.</p>
              </section>

              <section id="policy" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">05 / Notification policy</p>
                <h2 className="mb-5 font-serif text-3xl">Define what the system may send before optimizing it</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>A simple policy creates a safer baseline than a large set of campaign rules. It should state which message classes are transactional, which are optional, who is eligible for each optional class, and the maximum frequency allowed within a meaningful time window. The policy needs to hold even when a promotional goal is urgent.</p>
                  <p>Frequency caps should operate across campaigns rather than letting each team spend from its own separate allowance. When a customer has received a promotional message, suppression logic should consider recent service friction, an existing active order, prior disengagement, and a stated preference to receive fewer prompts.</p>
                </div>
                <ul className="mt-5 list-disc flex flex-col gap-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                  <li>Never bundle promotional copy into an order, payment, safety, or support update.</li>
                  <li>Make promotional categories and pause controls easy to find from the app and the message destination.</li>
                  <li>Use a human-review path for new triggers, sensitive categories, and high-frequency campaigns.</li>
                  <li>Log suppression reasons so the team can distinguish an intentional safeguard from a technical delivery failure.</li>
                </ul>
              </section>

              <section className="scroll-mt-28 border-t border-border py-9">
                <NotificationPolicyPreview />
              </section>

              <section id="experiment" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">06 / Proposed experiment</p>
                <h2 className="mb-5 font-serif text-3xl">Measure incremental completed orders, not opens</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>Enroll eligible, opted-in users and randomize at the user level between the existing promotional strategy and one narrowly defined intervention. Keep transaction messages identical and outside the promotional holdout. Log assignment and exposure so that non-delivery, duplicate sends, and cross-device assignment do not blur the comparison.</p>
                  <p>The primary measure is incremental completed orders per eligible user over a predeclared observation period, paired with contribution per eligible user after discounts and variable costs. Notification opens and sessions are diagnostics, not success. Guardrails include promotional disablement, app uninstall where measurable, complaint rate, discount spend, and repeated-purchase timing effects.</p>
                </div>
              </section>

              <section id="measurement" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">07 / Measurement and rollout</p>
                <h2 className="mb-5 font-serif text-3xl">Treat early delivery as a learning phase, not a campaign launch</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>Run the first intervention in a limited, stable cohort with a defined entry and exit rule. Check delivery integrity before reading commercial outcomes: whether users were assigned correctly, whether eligible messages actually arrived, whether the destination loaded, and whether the control group remained free of the treatment. A promising result is not actionable if the experiment itself is ambiguous.</p>
                  <p>Review results at a cadence that matches the purchase cycle and avoid making a decision from a single high-demand day. The decision should consider contribution after discounts and variable costs, not just completed orders. It should also confirm that benefits are not concentrated in a small group while fatigue increases for everyone else.</p>
                </div>
                <div className="mt-6 overflow-x-auto border border-border">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <caption className="sr-only">Proposed notification experiment measures and actions</caption>
                    <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">Signal</th><th scope="col" className="p-3">Use in review</th><th scope="col" className="p-3">Potential action</th></tr></thead>
                    <tbody className="divide-y divide-border text-muted-foreground">
                      <tr><th scope="row" className="p-3 text-foreground">Completed orders per eligible user</th><td className="p-3">Primary evidence of incremental demand</td><td className="p-3">Expand only when the effect is meaningful and reliable</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Contribution per eligible user</th><td className="p-3">Checks whether the order uplift is economically useful</td><td className="p-3">Redesign or stop if discount and variable costs erase value</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Control and fatigue signals</th><td className="p-3">Protects the long-term communication relationship</td><td className="p-3">Tighten caps or suppress the trigger when guardrails worsen</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section id="decision" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">08 / Decision</p>
                <h2 className="mb-5 font-serif text-3xl">Protect the customer&apos;s control loop</h2>
                <p className="leading-relaxed text-muted-foreground">The recommendation is to establish a message audit, separate transactional delivery from promotional frequency, and test one explainable relevance rule. Expand only if the intervention increases completed orders and contribution per eligible customer without increasing fatigue, complaint, or discount cost beyond an agreed guardrail. No winning variant is claimed because no experiment results are supplied.</p>
                <aside className="mt-5 border-l-2 border-primary bg-muted/60 px-4 py-3 text-sm leading-relaxed text-foreground">What would change this decision? Evidence that user-selected controls or a measured relevance model produce incremental contribution without reducing trust or suppressing important service updates.</aside>
                <Link href="/case-studies/instamart-pickup" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-primary underline underline-offset-4">Related: quick-commerce fulfilment trade-offs <ArrowUpRight aria-hidden="true" size={15} /></Link>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
