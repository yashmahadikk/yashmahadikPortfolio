import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export const metadata: Metadata = {
  title: "SprintUp: turning meeting commitments into reviewable tasks | Yash Mahadik",
  description: "The original SprintUp product definition narrows meeting intelligence to draft actions, source timestamps, human review, and approved task creation.",
}

const sections = [["problem", "The product problem"], ["scope", "First release"], ["flow", "Trustworthy execution"], ["architecture", "Build and buy"], ["measurement", "Evaluation"], ["risks", "Risks and decision"]]

export default function SprintUpPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto w-full max-w-[1600px] px-5 pb-16 pt-24 md:px-8 md:pt-28 lg:px-12">
        <article className="mx-auto max-w-6xl">
          <Link href="/case-studies" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><ArrowLeft aria-hidden="true" size={16} /> Back to case studies</Link>
          <header className="border-b border-border pb-8 md:pb-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">Product concept · Original PRD</p>
            <h1 className="max-w-4xl text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">SprintUp: turning meeting commitments into reviewable tasks</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">The first release should capture or import a meeting, draft action items with source timestamps, and require human review before creating tasks in a team&apos;s existing project tool. Autonomous project management and predictive sprint modeling are later bets, not prerequisites.</p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">Evidence boundary:</span> This page describes a product definition. The PRD includes productivity and capture targets without a visible sample, denominator, or measurement record; they are not presented as results.</p>
            <a href="https://docs.google.com/document/d/1FiJ5XTT9VRfQ_OwUkULP6cbIpZL1zYyEOLrXMsoo36Q/edit?usp=sharing" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Read the original PRD <ArrowUpRight aria-hidden="true" size={15} /></a>
          </header>
          <div className="grid gap-10 pt-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
            <nav aria-label="On this page" className="h-fit lg:sticky lg:top-24"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">On this page</p><ol className="flex flex-col gap-2 border-l border-border pl-4">{sections.map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{label}</a></li>)}</ol></nav>
            <div className="min-w-0 max-w-[74ch]">
              <section className="mb-8 border-b border-border pb-7"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">60-second read</p><p className="text-lg leading-relaxed text-foreground">Meetings create context, decisions, and commitments that are easy to lose when someone must re-enter them manually. SprintUp should first make extraction reviewable and reversible. A confidence score should route work to a person, never silently authorize a task assignment.</p></section>
              <section id="problem" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">01 / Product problem</p>
                <h2 className="mb-5 font-serif text-3xl">Bridge the gap between conversation and the project board</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>A person says they will investigate an issue, another teammate offers to follow up, and someone mentions a blocker. Those statements are not necessarily tasks. Turning them into work requires context: who owns the action, whether a date was actually agreed, which project it belongs to, and whether the speaker intended a commitment or was only discussing an option.</p>
                  <p>The product opportunity is to preserve the source and reduce transcription effort, not to claim that all project tools require manual entry or that automation can infer intent perfectly. SprintUp is scoped as a product definition at a particular stage; a prototype or PRD does not validate the workflow or business.</p>
                </div>
              </section>
              <section id="scope" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">02 / First-release scope</p>
                <h2 className="mb-5 font-serif text-3xl">A narrow loop with a human decision point</h2>
                <ol className="flex flex-col gap-4">
                  <li className="border-l-2 border-primary pl-4"><h3 className="font-semibold text-foreground">Capture or import with consent</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">Explain what is recorded, who can access it, and how deletion works. Support a text or transcript import when live audio is not appropriate.</p></li>
                  <li className="border-l-2 border-primary pl-4"><h3 className="font-semibold text-foreground">Draft candidate actions</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">Extract only statements with evidence of an action. Preserve a timestamp or source excerpt so the reviewer can reopen the relevant moment.</p></li>
                  <li className="border-l-2 border-primary pl-4"><h3 className="font-semibold text-foreground">Review and correct</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">Let a person edit title, description, assignee, and date. Leave ambiguous fields blank instead of inventing values.</p></li>
                  <li className="border-l-2 border-primary pl-4"><h3 className="font-semibold text-foreground">Create only approved tasks</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">Check permissions, avoid duplicates, and confirm the destination before writing into the connected project tool.</p></li>
                </ol>
              </section>
              <section id="flow" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">03 / Trustworthy execution</p>
                <h2 className="mb-5 font-serif text-3xl">Preserve provenance and safe recovery</h2>
                <p className="mb-5 leading-relaxed text-muted-foreground">The system should distinguish extracted text from a confirmed task. Each draft retains source timestamps and a review state. On creation, use idempotency so retries do not create duplicate tickets. If permissions are revoked or an integration fails, preserve the reviewed draft and explain what did not happen.</p>
                <div className="overflow-x-auto border border-border">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <caption className="sr-only">SprintUp failure modes and safe product responses</caption>
                    <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">Failure mode</th><th scope="col" className="p-3">Product response</th></tr></thead>
                    <tbody className="divide-y divide-border text-muted-foreground"><tr><th scope="row" className="p-3 text-foreground">False action item</th><td className="p-3">Keep as an editable draft; reviewer can discard it</td></tr><tr><th scope="row" className="p-3 text-foreground">Wrong owner or date</th><td className="p-3">Require confirmation; do not silently assign</td></tr><tr><th scope="row" className="p-3 text-foreground">Sensitive meeting content</th><td className="p-3">Consent, access controls, retention, and deletion are explicit</td></tr><tr><th scope="row" className="p-3 text-foreground">Duplicate task or retry</th><td className="p-3">Idempotent create and a visible existing-task check</td></tr><tr><th scope="row" className="p-3 text-foreground">Integration failure</th><td className="p-3">Retain approved draft and explain retry state</td></tr></tbody>
                  </table>
                </div>
              </section>
              <section id="architecture" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">04 / Build and buy</p>
                <h2 className="mb-5 font-serif text-3xl">Build the product boundary, buy commodity infrastructure</h2>
                <p className="leading-relaxed text-muted-foreground">A compact architecture needs consented input, transcription, extraction with evidence links, a review surface, task integration, retry/idempotency, and deletion. The team should compare managed transcription and language services with in-house components on data handling, latency, quality, and cost. A small product does not need a fine-tuned model, multiple databases, microservices, or a dedicated GPU fleet by default; add complexity only when measured constraints justify it.</p>
              </section>
              <section id="measurement" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">05 / Evaluation</p>
                <h2 className="mb-5 font-serif text-3xl">Precision, recall, and review time answer different questions</h2>
                <p className="mb-5 leading-relaxed text-muted-foreground">Evaluate on consented, representative meeting material with a defined labeling guide. Measure action-item precision and recall separately; high recall can flood reviewers with false tasks, while high precision can miss important commitments. Report reviewer correction time, successful approved tasks, duplicate rate, wrong-owner/date correction, and integration success.</p>
                <p className="leading-relaxed text-muted-foreground">The PRD reports productivity, velocity, capture, and survey percentages without visible provenance. They remain targets or author-reported claims—not measured outcomes in this portfolio. The next product decision should be based on task quality and reviewer burden before raw extracted text volume.</p>
              </section>
              <section id="risks" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">06 / Decision</p>
                <h2 className="mb-5 font-serif text-3xl">The product is useful only when people can trust the draft</h2>
                <p className="leading-relaxed text-muted-foreground">The first release should stop at approved task creation. Autonomous task management, priority changes, and predictive sprint modeling depend on stronger evidence and trust than a meeting transcript alone can provide. What would change this scope is a measured workflow showing that reviewable drafts save effort while maintaining acceptable precision, recall, correction time, and integration reliability.</p>
                <Link href="/case-studies/sprintup-postmortem" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-primary underline underline-offset-4">Read the later SprintUp postmortem <ArrowUpRight aria-hidden="true" size={15} /></Link>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
