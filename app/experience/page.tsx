import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ExperienceAccordion } from "@/components/experience-accordion"
import { experiences } from "@/lib/experience-data"

export const metadata = {
  title: "Experience | Yash Mahadik",
  description: "My professional experience in product management and operations.",
}

export default function ExperiencePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="px-4 pb-10 pt-6 md:px-6 md:pb-24 md:pt-32">
        <div className="mx-auto max-w-4xl">
          <header className="mb-8">
            <div className="flex items-center gap-2">
              <Link href="/" aria-label="Back to home" className="inline-flex size-11 shrink-0 items-center justify-center rounded text-primary transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <ArrowLeft aria-hidden="true" size={18} />
              </Link>
              <h1 className="text-3xl font-serif font-semibold text-foreground md:font-sans md:text-5xl">Experience</h1>
            </div>
            <p className="ml-13 text-base leading-relaxed text-muted-foreground md:text-lg">
              My professional journey in product management, strategy, and operations.
            </p>
          </header>

          <ExperienceAccordion experiences={experiences} />
        </div>
      </div>
      <Footer />
    </main>
  )
}
