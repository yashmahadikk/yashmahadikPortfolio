import type { Metadata } from "next"
import { SaleshandyFeaturePage } from "@/components/saleshandy-feature-page"

export const metadata: Metadata = {
  title: "Email Lookup | Yash Mahadik",
  description: "A Saleshandy Lead Finder concept for matching a prospect to an email using Saleshandy's own profile database.",
}

export default function EmailLookupPage() {
  return (
    <SaleshandyFeaturePage
      title="Email Lookup"
      subtitle="Find the person behind an email address using Saleshandy’s own profile data—not third-party vendor lookups."
      description="Email Lookup was designed to help sales teams resolve work-email-only lists directly in Lead Finder and Data Enrichment. The approach checks for an exact stored email, then evaluates name and supported company-domain clues, including partial-name patterns. The project target was at least 97% matching accuracy; no benchmark dataset, denominator, or result is supplied here. Identity lookup does not establish that an address is deliverable."
      prototypeUrl="https://emaillookup.vercel.app"
      prdUrl="/work/saleshandy-email-lookup/prd"
      caseStudyUrl="/case-studies/email-lookup-confidence"
      caseStudyLabel="Read the confidence and abstention study"
      highlights={[
        "Search for people from a single email or a bulk list in Lead Finder’s People search.",
        "Use the email as a standalone mapped field for People enrichment.",
        "Check Saleshandy’s own profile database first; do not send lookups to external data vendors.",
        "Resolve names and company domains from email patterns, using n-gram matching for ambiguous or partial names.",
      ]}
    />
  )
}
