import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export const metadata: Metadata = {
  title: "Contextual AI in a workspace: value, trust, and cost of completing a task | Yash Mahadik",
  description: "A strategy and evaluation essay comparing manual retrieval, keyword search, and contextual AI for authorized workspace knowledge.",
}

const sections = [["task", "Choose a narrow task"], ["alternatives", "Compare the paths"], ["trust", "Trust and permissions"], ["evaluation", "Evaluate task completion"], ["economics", "Price the value unit"]]

export default function NotionCaseStudyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto w-full max-w-[1600px] px-5 pb-16 pt-24 md:px-8 md:pt-28 lg:px-12">
        <article className="mx-auto max-w-6xl">
          <Link href="/case-studies" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><ArrowLeft aria-hidden="true" size={16} /> Back to case studies</Link>
          <header className="border-b border-border pb-8 md:pb-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">Strategy essay · Workspace AI</p>
            <h1 className="max-w-4xl text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">Contextual AI in a workspace: value, trust, and cost of completing a task</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">An AI answer is useful only when it helps someone finish work using information they are authorized to see. This analysis compares manual retrieval, keyword search, and contextual AI for a narrow task rather than attributing company outcomes to a broad feature strategy.</p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">Evidence boundary:</span> Historical product details and pricing need dated sources. No internal Notion roadmap, AI-credit policy, revenue, usage, or evaluation result is asserted here.</p>
          </header>
          <div className="grid gap-10 pt-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
            <nav aria-label="On this page" className="h-fit lg:sticky lg:top-24"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">On this page</p><ol className="flex flex-col gap-2 border-l border-border pl-4">{sections.map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{label}</a></li>)}</ol></nav>
            <div className="min-w-0 max-w-[74ch]">
              <section className="mb-8 border-b border-border pb-7"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">60-second read</p><p className="text-lg leading-relaxed text-foreground">Start with a question across a user-authorized project space, cite the source passages, and let the user correct or open them. Compare against manual retrieval and keyword search. Measure task correctness, source faithfulness, correction burden, and cost—not feature clicks or company-level financial claims.</p></section>

              <section id="task" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">01 / Product task</p>
                <h2 className="mb-5 font-serif text-3xl">Answer one question from notes the user can already access</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>A bounded example is: “What decision did the project team make about the launch date, and where is it recorded?” The user can find the answer manually, search project notes with keywords, or ask an assistant to retrieve relevant context and summarize it. The job is to reach a correct, attributable answer with less effort—not to generate text for its own sake.</p>
                  <p>This narrow task makes the failure modes observable. A summary may omit a qualification. A search result may miss a paraphrase. An AI answer may blend two decisions, rely on a stale note, or cite a document that no longer reflects the current plan. If a simple retrieval task is not reliable, adding general writing features will not repair the trust gap.</p>
                </div>
              </section>

              <section id="alternatives" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">02 / Alternatives</p>
                <h2 className="mb-5 font-serif text-3xl">Use AI only when it improves the whole task</h2>
                <div className="overflow-x-auto border border-border">
                  <table className="w-full min-w-[600px] text-left text-sm">
                    <caption className="sr-only">Workspace retrieval approach trade-offs</caption>
                    <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">Approach</th><th scope="col" className="p-3">Strength</th><th scope="col" className="p-3">Limit</th></tr></thead>
                    <tbody className="divide-y divide-border text-muted-foreground">
                      <tr><th scope="row" className="p-3 text-foreground">Manual retrieval</th><td className="p-3">Direct control and source inspection</td><td className="p-3">Can require substantial navigation</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Keyword search</th><td className="p-3">Fast, inspectable, lower generation cost</td><td className="p-3">May miss paraphrase or relationships</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Contextual AI</th><td className="p-3">Can synthesize multiple relevant passages</td><td className="p-3">Adds hallucination, latency, and permission risks</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section id="trust" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">03 / Trust and permissions</p>
                <h2 className="mb-5 font-serif text-3xl">A useful answer cannot widen access</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>Retrieval must honor the user&apos;s existing document and workspace permissions at the moment of the request. A model should not receive content the user could not open, and a generated summary should not reveal restricted notes through a citation or paraphrase. If permission changes during indexing or generation, the system needs a clear policy for stale access.</p>
                  <p>Show source links close to claims, identify when evidence is missing or contradictory, and let users correct a wrong answer. Stale content, duplicate notes, and ambiguous decisions should be visible limitations—not silently merged into a confident narrative. Latency, model cost, and failure recovery also belong in the product decision.</p>
                </div>
              </section>

              <section id="evaluation" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">04 / Proposed evaluation</p>
                <h2 className="mb-5 font-serif text-3xl">Score correctness and provenance separately</h2>
                <p className="mb-5 leading-relaxed text-muted-foreground">Create a consented evaluation set of realistic questions and authorized source documents. Define a correctness rubric before review: whether the answer matches the documented decision, preserves important qualifications, and cites the supporting passage. Include unanswerable questions, conflicting notes, stale content, and documents the user cannot access. Use independent reviewers for ambiguous cases.</p>
                <ul className="list-disc flex flex-col gap-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                  <li>Task completion and time to a correct answer, compared with manual and keyword baselines.</li>
                  <li>Claim-level source support, omission rate, and unsupported-answer rate.</li>
                  <li>User correction time, answer abandonment, and latency percentiles.</li>
                  <li>Permission leakage tests and performance on unavailable or contradictory evidence.</li>
                </ul>
              </section>

              <section id="economics" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">05 / Value and cost</p>
                <h2 className="mb-5 font-serif text-3xl">Price the completed task, not an unverified feature story</h2>
                <p className="leading-relaxed text-muted-foreground">Compare the value of a correctly completed task with inference, retrieval, storage, support, and correction costs. Do not invent company margins or assume that contextual AI can be priced as an add-on without evidence. Historical product pricing belongs with a date and source. A helpful answer is not proof of incremental ARR or lower churn.</p>
              </section>

              <section id="decision" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">06 / Decision</p>
                <h2 className="mb-5 font-serif text-3xl">What would change this recommendation?</h2>
                <p className="leading-relaxed text-muted-foreground">I would expand the scope only if a bounded set of authorized tasks shows a meaningful improvement over search, with source-faithful answers, manageable correction time, acceptable latency and cost, and no permission leakage. If keyword search is already enough, keep it simple. If the answer is wrong or untraceable, do not conceal that with a more polished interface.</p>
                <aside className="mt-5 border-l-2 border-primary bg-muted/60 px-4 py-3 text-sm leading-relaxed text-foreground">The product strategy here is an evaluation proposal, not an account of Notion&apos;s internal strategy or a measured feature outcome.</aside>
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
