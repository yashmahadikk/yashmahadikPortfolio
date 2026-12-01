import type { Metadata } from "next"
import { SaleshandyFeaturePage } from "@/components/saleshandy-feature-page"

export const metadata: Metadata = {
  title: "Lead Finder: Import List | Yash Mahadik",
  description: "A Saleshandy Lead Finder import experience for bringing in existing prospect data and excluding owned records from future searches.",
}

export default function ImportListPage() {
  return (
    <SaleshandyFeaturePage
      title="Lead Finder: Import List"
      subtitle="Bring your existing prospect data into Saleshandy—and avoid paying twice for leads you already own."
      description="Import List is designed for teams moving an existing prospect list into Saleshandy. The useful outcome is not a successful upload alone: users need to map and review rows, reconcile matches and errors, avoid buying records they already own, and reach a useful downstream prospecting action. The current product brief says import and matching are free; this page does not reinstate earlier credit calculations."
      prototypeUrl="https://csvelf.vercel.app"
      prdUrl="/work/saleshandy-import-list/prd"
      caseStudyUrl="/case-studies/csv-import-activation"
      caseStudyLabel="Read the activation case study"
      highlights={[
        "Import existing CSV prospect lists as part of a platform migration or team onboarding.",
        "Match imported records against Lead Finder and exclude them from future searches to prevent repurchasing data.",
        "Make imported profiles reusable across prospecting, CRM, and sequence workflows.",
        "Keep importing and matching free, with no credits charged during the import flow.",
      ]}
    />
  )
}
