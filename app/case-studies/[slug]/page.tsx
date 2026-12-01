import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { NewCaseStudyPage } from "@/components/new-case-study-page"
import { getNewCaseStudy, newCaseStudySlugs } from "@/lib/new-case-studies"

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return newCaseStudySlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const study = getNewCaseStudy(slug)
  if (!study) return { title: "Case study not found | Yash Mahadik" }

  return {
    title: `${study.title} | Yash Mahadik`,
    description: study.description,
    openGraph: {
      title: study.title,
      description: study.description,
      type: "article",
    },
  }
}

export default async function CaseStudySlugPage({ params }: PageProps) {
  const { slug } = await params
  const study = getNewCaseStudy(slug)
  if (!study) notFound()

  return <NewCaseStudyPage study={study} />
}
