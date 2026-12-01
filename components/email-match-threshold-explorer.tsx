"use client"

import { useMemo, useState } from "react"

const syntheticCandidates = [
  { id: "SYN-01", label: "Exact email + matching profile", score: 0.97, correct: true },
  { id: "SYN-02", label: "Name and company domain align", score: 0.88, correct: true },
  { id: "SYN-03", label: "Initials match; two plausible people", score: 0.84, correct: false },
  { id: "SYN-04", label: "Partial name + former employer", score: 0.73, correct: false },
  { id: "SYN-05", label: "Name and active company align", score: 0.69, correct: true },
  { id: "SYN-06", label: "Shared mailbox; identity unclear", score: 0.58, correct: false },
]

export function EmailMatchThresholdExplorer() {
  const [threshold, setThreshold] = useState(0.75)
  const returned = useMemo(
    () => syntheticCandidates.filter((candidate) => candidate.score >= threshold),
    [threshold],
  )
  const correct = returned.filter((candidate) => candidate.correct).length
  const incorrect = returned.length - correct

  return (
    <section aria-labelledby="threshold-explorer-heading" className="border-y border-border py-8">
      <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Demonstration only · fixed synthetic examples</p>
      <h3 id="threshold-explorer-heading" className="mt-2 font-serif text-2xl text-foreground">Explore the abstention trade-off</h3>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        These six invented candidates are not a benchmark or a model. Moving the cutoff changes how many illustrative candidates would be returned; it does not identify a production threshold.
      </p>
      <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1fr)_240px]">
        <div>
          <label htmlFor="match-threshold" className="flex items-center justify-between gap-4 text-sm font-medium text-foreground">
            <span>Minimum illustrative score</span>
            <output htmlFor="match-threshold" className="tabular-nums">{Math.round(threshold * 100)}%</output>
          </label>
          <input
            id="match-threshold"
            type="range"
            min="0.5"
            max="0.99"
            step="0.01"
            value={threshold}
            onChange={(event) => setThreshold(event.currentTarget.valueAsNumber)}
            className="mt-3 h-7 w-full accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            aria-valuetext={`${Math.round(threshold * 100)} percent illustrative threshold`}
          />
          <ul className="mt-5 divide-y divide-border border-y border-border">
            {syntheticCandidates.map((candidate) => {
              const isReturned = candidate.score >= threshold
              return (
                <li key={candidate.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                  <span className="min-w-0">
                    <span className="mr-2 font-mono text-xs text-muted-foreground">{candidate.id}</span>
                    {candidate.label}
                  </span>
                  <span className="shrink-0 tabular-nums text-muted-foreground">
                    {Math.round(candidate.score * 100)}% · {isReturned ? (candidate.correct ? "illustrative correct" : "illustrative wrong") : "abstain"}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
        <dl className="grid grid-cols-2 content-start gap-4 border border-border p-4 md:grid-cols-1">
          <div><dt className="text-xs text-muted-foreground">Returned</dt><dd className="mt-1 text-2xl font-semibold tabular-nums text-foreground">{returned.length}</dd></div>
          <div><dt className="text-xs text-muted-foreground">Correct in synthetic set</dt><dd className="mt-1 text-2xl font-semibold tabular-nums text-foreground">{correct}</dd></div>
          <div><dt className="text-xs text-muted-foreground">Incorrect in synthetic set</dt><dd className="mt-1 text-2xl font-semibold tabular-nums text-foreground">{incorrect}</dd></div>
          <div><dt className="text-xs text-muted-foreground">Abstained</dt><dd className="mt-1 text-2xl font-semibold tabular-nums text-foreground">{syntheticCandidates.length - returned.length}</dd></div>
        </dl>
      </div>
    </section>
  )
}
