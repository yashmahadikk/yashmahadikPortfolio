"use client"

import Link from "next/link"
import { ArrowUpRight, FileText, PanelsTopLeft } from "lucide-react"
import { HomePortfolioCover } from "@/components/home-portfolio-cover"
import { trackPortfolioEvent } from "@/lib/portfolio-analytics"

const featuredProjects = [
  {
    id: "saleshandy-import-list",
    category: "SALESHANDY · LEAD FINDER",
    title: "Lead Finder — Import List",
    description: "Designed the Import New List experience for teams moving from tools like Apollo, Lusha, or Clay. Users can bring existing prospect data into Saleshandy, match it against Lead Finder, and exclude records they already own from future searches—while reusing imported profiles in their CRM and sequences.",
    mobileDescription: "Helped teams import prospect lists, match owned records, and reuse profiles across their CRM and sequences.",
    href: "/work/saleshandy-import-list",
    prototype: "https://csvelf.vercel.app",
    prd: "/work/saleshandy-import-list/prd",
    caseStudy: "/case-studies/csv-import-activation",
  },
  {
    id: "saleshandy-email-lookup",
    category: "SALESHANDY · LEAD FINDER",
    title: "Email Lookup",
    description: "Designed first-party identity matching from work-email clues. The project targeted at least 97% matching precision, but no evaluation dataset or results are available here; lookup is distinct from deliverability verification.",
    mobileDescription: "First-party email-to-person matching; 97% is a target, not a verified result, and this is not deliverability verification.",
    href: "/work/saleshandy-email-lookup",
    prototype: "https://emaillookup.vercel.app",
    prd: "/work/saleshandy-email-lookup/prd",
    caseStudy: "/case-studies/email-lookup-confidence",
  },
]

export function HomeSelectedWorkSection() {
  return (
    <section className="border-b border-border px-5 py-10 lg:px-6 lg:py-24">
      <div className="mx-auto max-w-4xl">
        <header className="mb-6 lg:mb-8">
          <h2 className="mb-3 text-3xl font-semibold text-foreground lg:text-4xl">Selected Work</h2>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            A selection of products and features I've worked on, from problem discovery to execution.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
          {featuredProjects.map((project) => (
            <article key={project.id} className="group relative flex h-full flex-col overflow-hidden rounded-md border border-border bg-card transition-colors hover:border-primary/60">
              <Link
                href={project.href}
                aria-label={`Explore project: ${project.title}`}
                onClick={() => trackPortfolioEvent("project_card_click", { project: project.id })}
                className="absolute inset-0 z-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
              <div className="pointer-events-none">
                <HomePortfolioCover id={project.id} title={project.title} />
              </div>
              <div className="pointer-events-none relative z-10 flex flex-1 flex-col gap-4 p-4 lg:p-6">
                <div>
                  <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground">{project.category}</p>
                  <h3 className="text-xl font-serif text-foreground transition-colors group-hover:text-primary lg:text-2xl">{project.title}</h3>
                </div>
                <p className="hidden flex-1 text-sm leading-relaxed text-muted-foreground lg:block">{project.description}</p>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground lg:hidden">{project.mobileDescription}</p>
                <span className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary">
                  Explore project
                  <ArrowUpRight aria-hidden="true" size={16} />
                </span>
              </div>
              <div className="relative z-20 mx-4 mt-0 flex flex-wrap gap-x-4 gap-y-2 border-t border-border pt-3 lg:mx-6">
                <a
                  href={project.prototype}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackPortfolioEvent("prototype_click", { project: project.id })}
                  className="inline-flex min-h-11 items-center gap-1 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <PanelsTopLeft aria-hidden="true" size={15} /> Prototype
                </a>
                <Link
                  href={project.prd}
                  onClick={() => trackPortfolioEvent("prd_click", { project: project.id })}
                  className="inline-flex min-h-11 items-center gap-1 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <FileText aria-hidden="true" size={15} /> PRD
                </Link>
                <Link
                  href={project.caseStudy}
                  onClick={() => trackPortfolioEvent("case_study_card_click", { study: project.id })}
                  className="inline-flex min-h-11 items-center gap-1 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <FileText aria-hidden="true" size={15} /> Case study
                </Link>
              </div>
            </article>
          ))}
        </div>

        <Link href="/work" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          View all work
          <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </section>
  )
}
