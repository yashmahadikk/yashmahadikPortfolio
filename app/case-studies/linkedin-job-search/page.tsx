import type { Metadata } from "next"
import LinkedInClassicJobSearchStudy from "@/components/case-studies/linkedin-job-search"

export const metadata: Metadata = {
  title: "LinkedIn Job Search | Yash Mahadik",
  description: "An independent case study of job discovery, monitoring, and search-result relevance.",
}

export default function LinkedInJobSearchPage() {
  return <LinkedInClassicJobSearchStudy />
}
