import type { Metadata } from "next"
import ClaudeCodeVsCodexStudy from "@/components/case-studies/claude-code-vs-codex"

export const metadata: Metadata = {
  title: "Claude Code vs OpenAI Codex | Yash Mahadik",
  description: "An independent product case study comparing coding-agent workflows through billing and review decisions.",
}

export default function ClaudeCodeVsCodexPage() {
  return <ClaudeCodeVsCodexStudy />
}
