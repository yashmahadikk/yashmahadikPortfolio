import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export const metadata = {
  title: "YEEZY and intentional friction: where brand desire and usability diverge | Yash Mahadik",
  description: "A critical brand and experience-design essay distinguishing scarcity, cultural demand, and distribution from interface usability.",
}

const sections = [["scope", "Scope and context"], ["explanations", "Why demand may persist"], ["friction", "Friction is not one thing"], ["limits", "Where this does not transfer"], ["decision", "What this analysis can support"]]

export default function YeezyCaseStudyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto w-full max-w-[1600px] px-5 pb-16 pt-24 md:px-8 md:pt-28 lg:px-12">
        <article className="mx-auto max-w-6xl">
          <Link href="/case-studies" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><ArrowLeft aria-hidden="true" size={16} /> Back to case studies</Link>
          <header className="border-b border-border pb-8 md:pb-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">Strategy essay · Brand and experience analysis</p>
            <h1 className="max-w-4xl text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">YEEZY and intentional friction: where brand desire and usability diverge</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">A critical analysis of the difference between an experience that intentionally creates scarcity or ambiguity and a product interface that prevents a person from completing a task. Commercial demand alone does not prove that poor usability caused success.</p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">Evidence boundary:</span> The previous page mixed fashion seasons, sneaker releases, later resale observations, and company revenue. This revision avoids a single unsupported financial snapshot and removes the unreproducible 1.7/10 UX score.</p>
          <a href="https://www.youtube.com/watch?v=Drm2SC5aMQw" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4">Open the original YEEZY case-study video</a>
          </header>
          <div className="grid gap-10 pt-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-14">
            <nav aria-label="On this page" className="h-fit lg:sticky lg:top-24"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">On this page</p><ol className="flex flex-col gap-2 border-l border-border pl-4">{sections.map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{label}</a></li>)}</ol></nav>
            <div className="min-w-0 max-w-[74ch]">
              <section className="mb-8 border-b border-border pb-7"><p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">60-second read</p><p className="text-lg leading-relaxed text-foreground">Scarcity, cultural meaning, distribution, celebrity demand, resale markets, and product usability can all shape a purchase. This essay treats them as competing explanations, not proof that friction caused commercial success. Intentional artistic ambiguity is different from an inaccessible or broken checkout.</p></section>
              <section id="scope" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">01 / Scope and context</p>
                <h2 className="mb-5 font-serif text-3xl">Keep the analysis to what the record can support</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>The earlier case mixed YEEZY fashion seasons with sneaker products, framed around one date range while using observations from later resale periods. Those are not interchangeable units. This revision treats the subject as a qualitative brand and experience-design analysis and does not infer sales, sell-through, or customer behavior from a blended timeline.</p>
                  <p>The analysis also needs concise ethical context. Public controversies and harmful conduct around the brand can affect partners, workers, and customers; they should not be reduced to a clever design lesson or used as unsupported causal financial claims. The question here is limited to how product and commerce experiences work—not an endorsement of the public figures associated with the brand.</p>
                </div>
              </section>
              <section id="explanations" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">02 / Competing explanations</p>
                <h2 className="mb-5 font-serif text-3xl">Demand can persist for reasons beyond interface quality</h2>
                <p className="mb-5 leading-relaxed text-muted-foreground">A product can be difficult to obtain and still attract demand. Possible explanations include cultural relevance, design distinctiveness, celebrity attention, constrained supply, distribution choices, resale expectations, and the appeal of participating in a release moment. These factors can interact. None demonstrates that poor usability itself creates value.</p>
                <div className="overflow-x-auto border border-border">
                  <table className="w-full min-w-[600px] text-left text-sm">
                    <caption className="sr-only">Possible mechanisms and evidence needed to distinguish them</caption>
                    <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">Possible mechanism</th><th scope="col" className="p-3">Observable question</th><th scope="col" className="p-3">What it cannot prove alone</th></tr></thead>
                    <tbody className="divide-y divide-border text-muted-foreground">
                      <tr><th scope="row" className="p-3 text-foreground">Scarcity or limited distribution</th><td className="p-3">How do access and availability affect demand?</td><td className="p-3">That confusing checkout improves the product</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Cultural or design meaning</th><td className="p-3">What do buyers value about the product and story?</td><td className="p-3">That every season or category performs alike</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Resale and speculation</th><td className="p-3">Who captures value after the primary sale?</td><td className="p-3">That retail customers had a good experience</td></tr>
                      <tr><th scope="row" className="p-3 text-foreground">Commerce usability</th><td className="p-3">Can an interested buyer understand and complete the intended task?</td><td className="p-3">Why demand exists across the whole brand</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>
              <section id="friction" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">03 / Experience design</p>
                <h2 className="mb-5 font-serif text-3xl">Distinguish expressive friction from accidental friction</h2>
                <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                  <p>An unusual presentation, limited information, or a slow reveal can be part of an artistic experience when the audience has chosen that context. A checkout flow has a different job: explain stock, price, sizing, accessibility, and order status so a willing customer can complete a purchase. The same ambiguity can be evocative in a campaign and harmful in a transaction.</p>
                  <p>Usability heuristics should be applied to the actual interaction. A visual composition that withholds narrative information is not automatically a violation of “system status.” A memorable ending is not necessarily a bad ending. Accessibility, scarcity, and exclusivity are distinct dimensions; one cannot be used to excuse another.</p>
                </div>
              </section>
              <section id="limits" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">04 / Where this does not transfer</p>
                <h2 className="mb-5 font-serif text-3xl">Do not romanticize friction in essential services</h2>
                <p className="leading-relaxed text-muted-foreground">Intentional friction may be acceptable in a chosen artistic or collectible context only when the user understands the terms and can leave. It does not transfer to banking, health, safety, public services, accessibility-critical tasks, or any flow where friction blocks an intended action or hides a material cost. In those settings, clarity and reliable completion are core product value.</p>
              </section>
              <section id="decision" className="scroll-mt-28 border-t border-border py-9">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">05 / Decision</p>
                <h2 className="mb-5 font-serif text-3xl">The defensible lesson is to test the job, not worship convention</h2>
                <p className="leading-relaxed text-muted-foreground">A product team can question default conventions when a deliberate experience serves a clear audience and preserves informed choice. It still needs evidence about who values the design, what alternatives explain demand, and where barriers cause harm. Without a reproducible rubric and scored sample, a numerical UX grade obscures more than it communicates.</p>
                <aside className="mt-5 border-l-2 border-primary bg-muted/60 px-4 py-3 text-sm leading-relaxed text-foreground">This is an essay, not a delivered product outcome. What would change the analysis is a dated, category-specific evidence set that separates product usability from scarcity, distribution, cultural demand, and resale behavior.</aside>
                <Link href="/case-studies/figma" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-primary underline underline-offset-4">Related: collaboration and distribution strategy <ArrowUpRight aria-hidden="true" size={15} /></Link>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
