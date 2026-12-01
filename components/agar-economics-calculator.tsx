"use client"

import { useMemo, useState } from "react"

type Assumptions = {
  shots: number
  attemptsPerShot: number
  costPerAttempt: number
  assemblyAudio: number
  otherVariable: number
  price: number
  feePercent: number
  fixedFee: number
  refundFraction: number
}

const base: Assumptions = {
  shots: 8,
  attemptsPerShot: 3,
  costPerAttempt: 0.4,
  assemblyAudio: 2,
  otherVariable: 1,
  price: 12,
  feePercent: 3,
  fixedFee: 0.3,
  refundFraction: 5,
}

const scenarios: { label: string; values: Partial<Assumptions> }[] = [
  { label: "Lower-cost scenario", values: { shots: 5, attemptsPerShot: 2, costPerAttempt: 0.2, assemblyAudio: 1, otherVariable: 0.5, price: 8, refundFraction: 3 } },
  { label: "Base assumptions", values: base },
  { label: "Higher-cost scenario", values: { shots: 12, attemptsPerShot: 5, costPerAttempt: 0.8, assemblyAudio: 4, otherVariable: 2, price: 18, refundFraction: 12 } },
]

const controls: { key: keyof Assumptions; label: string; min: number; max: number; step: number; unit: string }[] = [
  { key: "shots", label: "Shots in one accepted output", min: 1, max: 30, step: 1, unit: "shots" },
  { key: "attemptsPerShot", label: "Generation attempts per shot", min: 1, max: 10, step: 1, unit: "attempts / shot" },
  { key: "costPerAttempt", label: "Cost per generation attempt", min: 0, max: 5, step: 0.05, unit: "currency units / attempt" },
  { key: "assemblyAudio", label: "Assembly and audio cost", min: 0, max: 30, step: 0.25, unit: "currency units / output" },
  { key: "otherVariable", label: "Other variable cost", min: 0, max: 30, step: 0.25, unit: "currency units / output" },
  { key: "price", label: "Price charged", min: 0, max: 100, step: 1, unit: "currency units / output" },
  { key: "feePercent", label: "Payment fee rate", min: 0, max: 15, step: 0.1, unit: "% of retained charge" },
  { key: "fixedFee", label: "Fixed payment fee", min: 0, max: 5, step: 0.05, unit: "currency units / output" },
  { key: "refundFraction", label: "Refunded share of charges", min: 0, max: 100, step: 1, unit: "%" },
]

const currency = new Intl.NumberFormat(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 2 })

function calculate(input: Assumptions) {
  const variableCost = input.shots * input.attemptsPerShot * input.costPerAttempt + input.assemblyAudio + input.otherVariable
  const retainedCharge = input.price * (1 - input.refundFraction / 100)
  const paymentFees = retainedCharge * (input.feePercent / 100) + input.fixedFee
  const netRevenue = retainedCharge - paymentFees
  return { variableCost, retainedCharge, paymentFees, netRevenue, contribution: netRevenue - variableCost }
}

export function AgarEconomicsCalculator() {
  const [inputs, setInputs] = useState<Assumptions>(base)
  const result = useMemo(() => calculate(inputs), [inputs])

  return (
    <section aria-labelledby="agar-calculator-heading" className="border-y border-border py-8">
      <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Illustrative model · editable assumptions</p>
      <h3 id="agar-calculator-heading" className="mt-2 font-serif text-2xl text-foreground">What does one accepted viewing experience cost?</h3>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Scenario inputs are not provider quotes, forecasts, or evidence of demand. The model assumes a full refund returns the price, payment percentage fees apply to retained charges, and the fixed fee is charged once per output. It excludes retries outside the attempts-per-shot input, fixed costs, taxes, support, and refund-processing fees.
      </p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Illustrative cost scenarios">
        {scenarios.map((scenario) => (
          <button key={scenario.label} type="button" onClick={() => setInputs({ ...base, ...scenario.values })} className="min-h-11 rounded-sm border border-border px-3 text-sm text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            {scenario.label}
          </button>
        ))}
        <button type="button" onClick={() => setInputs(base)} className="min-h-11 rounded-sm px-3 text-sm text-muted-foreground underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Reset</button>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
          {controls.map(({ key, label, min, max, step, unit }) => {
            const id = `agar-input-${key}`
            return (
              <div key={key}>
                <div className="flex items-start justify-between gap-2 text-sm">
                  <label htmlFor={id} className="leading-snug text-foreground">{label}</label>
                  <output htmlFor={id} className="shrink-0 tabular-nums text-muted-foreground">{inputs[key]}</output>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">Unit: {unit}</p>
                <input id={id} type="range" min={min} max={max} step={step} value={inputs[key]} onChange={(event) => setInputs((previous) => ({ ...previous, [key]: event.currentTarget.valueAsNumber }))} className="mt-2 h-7 w-full accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" />
              </div>
            )
          })}
        </div>
        <dl className="flex flex-col gap-3 border border-border p-4 text-sm" aria-live="polite">
          <div className="flex justify-between gap-3"><dt>Retained charge</dt><dd className="tabular-nums">{currency.format(result.retainedCharge)}</dd></div>
          <div className="flex justify-between gap-3"><dt>Payment fees (assumed)</dt><dd className="tabular-nums">−{currency.format(result.paymentFees)}</dd></div>
          <div className="flex justify-between gap-3"><dt>Net revenue</dt><dd className="tabular-nums">{currency.format(result.netRevenue)}</dd></div>
          <div className="flex justify-between gap-3"><dt>Estimated generation + variable costs</dt><dd className="tabular-nums">−{currency.format(result.variableCost)}</dd></div>
          <div className="border-t border-border pt-3"><dt className="font-medium">Illustrative contribution</dt><dd className="mt-1 text-2xl font-semibold tabular-nums">{currency.format(result.contribution)}</dd></div>
        </dl>
      </div>
      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">Cost per output is modeled from shots × attempts per shot × cost per attempt, plus assembly/audio and other variable costs. A positive contribution does not validate willingness to pay, acceptable wait, watchability, or a viable business.</p>
    </section>
  )
}
