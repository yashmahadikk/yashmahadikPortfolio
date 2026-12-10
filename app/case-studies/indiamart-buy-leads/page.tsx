import type { Metadata } from "next"
import IndiaMARTBuyLeadCaseStudy from "@/components/case-studies/indiamart-buy-leads"

export const metadata: Metadata = {
  title: "IndiaMART Buy Leads | Yash Mahadik",
  description: "An independent case study of buyer trust, supplier access, and lead-marketplace trade-offs.",
}

export default function IndiaMARTBuyLeadsPage() {
  return <IndiaMARTBuyLeadCaseStudy />
}
