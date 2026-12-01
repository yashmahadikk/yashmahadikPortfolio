import { caseStudyEntries } from "@/lib/case-study-data"

export function CaseStudyEvidence({ slug }: { slug: string }) {
  const study = caseStudyEntries.find((entry) => entry.id === slug)
  if (!study) return null

  return (
    <dl className="mt-5 grid gap-3 border-y border-border py-4 text-sm sm:grid-cols-2">
      <div>
        <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Content type and stage</dt>
        <dd className="mt-1 text-foreground">{study.contentType} · {study.projectStage}</dd>
      </div>
      <div>
        <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Evidence boundary</dt>
        <dd className="mt-1 leading-relaxed text-muted-foreground">{study.evidenceNote}</dd>
      </div>
    </dl>
  )
}
