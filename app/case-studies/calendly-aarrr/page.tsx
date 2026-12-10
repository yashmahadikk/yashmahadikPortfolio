import type { Metadata } from "next"
import CalendlyAARRRCaseStudy from "@/components/case-studies/calendly-aarrr"

export const metadata: Metadata = {
  title: "Calendly AARRR Growth Loop | Yash Mahadik",
  description: "An independent AARRR growth case study of Calendly's guest-to-host conversion loop.",
}

export default function CalendlyAARRRPage() {
  return <CalendlyAARRRCaseStudy />
}
