"use client"

import { Film, Kanban, Scan, Workflow, Bot, Package } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    id: "agar",
    category: "AI ENTERTAINMENT",
    title: "Agar",
    subtitle: "AI Movies/Web Series Creation",
    description: "AGAR is an AI-native cinema concept at MVP-stage exploration. The current feasibility question is which short, complete viewing experience can balance story quality, generation cost, retries, and user wait.",
    icon: Film,
    metrics: ["Generative AI", "Content Creation", "Visual Storytelling"],
    bgColor: "bg-cyan-100",
    company: "Devanagari Ventures",
    status: "MVP in Development",
    pptLink: "https://canva.link/rwk5uu8nrkfhuu1",
    waitlistLink: "https://forms.gle/YH1cJnupbnoYiS1BA",
  },
  {
    id: "sprintup",
    category: "AI PRODUCTIVITY",
    title: "SprintUp",
    subtitle: "AI Project Manager",
    description: "SprintUp explored draft action extraction from meetings with source links and human approval. The project account attributes the stop decision to overlap with incumbent bundled capabilities; this retrospective examines that decision without claiming verified causality.",
    icon: Kanban,
    metrics: ["Meeting capture", "Reviewable task drafts", "Postmortem"],
    bgColor: "bg-amber-100",
    company: "Devanagari Ventures",
    statusTag: "Shut down · ClickUp replicated core feature and went free",
  },
  {
    id: "measureai",
    category: "COMPUTER VISION",
    title: "MeasureAI",
    subtitle: "AI Dimension Mapper",
    description: "A computer-vision dimension-mapping concept. The existing record does not define the samples and timing boundaries needed to reconcile capture time, inference time, end-to-end task time, and accuracy.",
    icon: Scan,
    metrics: ["Computer vision", "Measurement scope unresolved", "Evaluation needed"],
    bgColor: "bg-emerald-100",
    company: "Devanagari Ventures",
  },
  {
    id: "dataflow",
    category: "DATA AUTOMATION",
    title: "DataFlow",
    subtitle: "Enterprise Automation Platform",
    description: "A data-automation platform for large-scale operations. The reported throughput, processing improvement, and uptime figures lack the workload, baseline, or SLA context needed to present them as verified results.",
    icon: Workflow,
    metrics: ["Pipeline automation", "Benchmark scope unavailable", "SLA not verified"],
    bgColor: "bg-rose-100",
    company: "Devanagari Ventures",
  },
  {
    id: "agileshift",
    category: "TRANSFORMATION",
    title: "AgileShift",
    subtitle: "Organization Transformation Framework",
    description: "A transformation framework with unresolved population counts between archive and detail materials. Adoption and time-to-market outcomes are omitted until scope, baseline, and measurement definitions can be reconciled.",
    icon: Bot,
    metrics: ["Transformation framework", "Population scope unresolved", "Outcome definitions needed"],
    bgColor: "bg-violet-100",
    company: "QAI",
  },
  {
    id: "electronic-soundbook",
    category: "PHYSICAL PRODUCT",
    title: "Electronic Soundbook",
    subtitle: "Screen-Free Learning for Toddlers",
    description: "A physical-product journey from parent research through hardware, manufacturing, and market planning. The deck reports a $7 BOM target and later-stage figures; satisfaction and certification claims remain author-reported unless supporting records are available.",
    icon: Package,
    metrics: ["$7 BOM target", "Multi-market planning", "Deck-reported outcomes"],
    bgColor: "bg-teal-100",
    company: "Funspire",
    pptLink: "https://canva.link/5pkm57zpt9t04qt",
  },
]

export function PortfolioSection() {
  return (
    <section id="work" className="py-24 px-6 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-0 right-10 w-64 h-64 opacity-5 dark:opacity-3 pointer-events-none hidden md:block">
        <img 
          src="/illustrations/growth-abstract.png" 
          alt="" 
          className="w-full h-full object-contain"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-12">
          <p className="text-primary text-sm font-semibold tracking-wider mb-2">WORK</p>
          <h2 className="text-4xl md:text-6xl font-serif italic text-foreground mb-6">
            Product work and concepts
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            A portfolio of transformative projects spanning AI, automation, and organizational transformation. Each project demonstrates strategic vision and execution excellence.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => {
            const Icon = project.icon
            return (
              <div
                key={project.id}
                className={`${project.bgColor} dark:bg-card p-8 rounded-lg h-full flex flex-col justify-between hover:shadow-lg transition-all duration-300 group`}
              >
                <Link
                  href={project.id === "electronic-soundbook" ? `/case-studies/electronic-soundbook` : project.id === "sprintup" ? `/case-studies/sprintup-postmortem` : `/work/${project.id}`}
                  className="no-underline flex flex-col flex-1 hover:scale-105 transition-transform"
                >
                  {/* Header */}
                  <div className="mb-4">
                    <div className="flex items-start gap-3 mb-4">
                      <Icon size={28} className="text-foreground flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                      <div className="flex-1">
                        <p className="text-primary text-xs font-semibold tracking-wider mb-1">
                          {project.category}
                        </p>
                        <h3 className="text-xl font-serif text-foreground group-hover:text-primary transition-colors">{project.title}</h3>
                        <p className="text-xs text-muted-foreground mt-1">{project.subtitle}</p>
                        {project.company && (
                          <p className="text-xs text-muted-foreground mt-2 font-medium">for {project.company}</p>
                        )}
                        {project.status && (
                          <p className="text-xs text-primary mt-2 font-semibold">{project.status}</p>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Metrics */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-black/10 dark:border-white/10 mb-4">
                    {project.metrics.map((metric, i) => (
                      <span key={i} className="px-2 py-1 bg-white/60 dark:bg-white/10 text-xs font-medium text-foreground rounded">
                        {metric}
                      </span>
                    ))}
                    {project.statusTag && (
                      <span className="px-2 py-1 bg-amber-200/40 dark:bg-amber-900/30 text-xs font-medium text-foreground rounded">
                        {project.statusTag}
                      </span>
                    )}
                  </div>

                  {/* Learn More Link */}
                  <div className="pt-4 border-t border-black/10 dark:border-white/10">
                    <span className="inline-flex items-center text-primary font-medium group-hover:underline underline-offset-2 text-sm">
                      Learn more
                      <span className="ml-2 group-hover:translate-x-1 transition-transform">&gt;</span>
                    </span>
                  </div>
                </Link>

                {/* Action Buttons */}
                <div className="flex flex-col gap-1 mt-3">
                  {project.pptLink && (
                    <button
                      onClick={() => window.open(project.pptLink, '_blank')}
                      className="inline-flex items-center text-primary font-medium hover:underline underline-offset-2 text-sm bg-transparent border-0 cursor-pointer p-0 appearance-none text-left"
                    >
                      View the deck
                      <span className="ml-2">&gt;</span>
                    </button>
                  )}
                  {project.waitlistLink && (
                    <a
                      href={project.waitlistLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center text-primary font-medium hover:underline underline-offset-2 text-sm"
                    >
                      Join Waitlist
                      <span className="ml-2">→</span>
                    </a>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
