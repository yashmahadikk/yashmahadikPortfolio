import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Is OpenAI an AI company or a product company? The ChatGPT case | Yash Mahadik",
  description:
    "A product manager traces ChatGPT from an MKBHD reveal to a research, design and release decision.",
  openGraph: {
    title: "Is OpenAI an AI company or a product company? The ChatGPT case",
    description:
      "A product manager traces ChatGPT from an MKBHD reveal to a research, design and release decision.",
    images: ["/case-studies/openai-chatgpt-cover.png"],
    type: "article",
  },
}

export default function OpenAIChatGPTProductCaseStudyPage() {
  return (
    <main className="h-dvh overflow-hidden bg-background">
      <h1 className="sr-only">
        Is OpenAI an AI company or a product company? The ChatGPT case
      </h1>
      <iframe
        src="/case-studies/openai-chatgpt-product-case-study.html"
        title="OpenAI and ChatGPT product strategy case study"
        className="block h-full w-full border-0"
      />
    </main>
  )
}
