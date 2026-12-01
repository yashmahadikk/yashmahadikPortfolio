"use client"

import Link from "next/link"
import { useState } from "react"

const defaultAssumptions = {
  basket: 250,
  itemMargin: 18,
  platformDiscount: 25,
  pickAndPack: 16,
  deliveryFee: 10,
  baseRiderPay: 25,
  distance: 2,
  distanceRate: 12,
  avoidableShare: 70,
  pickupHandoff: 7,
  pickupCredit: 0,
  dailyPickupCost: 300,
  dailyPickups: 60,
  switchedShare: 60,
}

type Assumptions = typeof defaultAssumptions

function calculatePickupEconomics(inputs: Assumptions) {
  const merchandiseContribution = inputs.basket * inputs.itemMargin / 100
  const baseContribution = merchandiseContribution - inputs.platformDiscount - inputs.pickAndPack

  // The illustrative base payout includes the first kilometre.
  const distancePay = Math.max(0, inputs.distance - 1) * inputs.distanceRate
  const riderPayout = inputs.baseRiderPay + distancePay
  const avoidedRiderCost = riderPayout * inputs.avoidableShare / 100
  const retainedRiderCost = riderPayout - avoidedRiderCost
  const hasVolume = inputs.dailyPickups > 0
  const pickupSiteCost = hasVolume ? inputs.dailyPickupCost / inputs.dailyPickups : 0
  const extraPickupCost = inputs.pickupHandoff + inputs.pickupCredit + pickupSiteCost

  const deliveryContribution = baseContribution + inputs.deliveryFee - riderPayout
  const newPickupContribution = baseContribution - extraPickupCost
  const switchedPickupLift = avoidedRiderCost - inputs.deliveryFee - extraPickupCost

  // A switched order is compared with the delivery it replaces. A new order is compared with no order.
  const switchedFraction = inputs.switchedShare / 100
  const blendedLift = switchedFraction * switchedPickupLift + (1 - switchedFraction) * newPickupContribution

  return {
    merchandiseContribution,
    distancePay,
    riderPayout,
    avoidedRiderCost,
    retainedRiderCost,
    pickupSiteCost,
    deliveryContribution,
    newPickupContribution,
    switchedPickupLift,
    blendedLift,
    hasVolume,
    dailyFixedCost: inputs.dailyPickupCost,
    dailyLift: hasVolume ? blendedLift * inputs.dailyPickups : -inputs.dailyPickupCost,
  }
}

function describeBreakEvenMix(switchedLift: number, newContribution: number) {
  if (switchedLift >= 0 && newContribution >= 0) return "Breaks even at any mix."
  if (switchedLift < 0 && newContribution < 0) return "Break-even is out of reach at any mix."

  const threshold = 100 * -newContribution / (switchedLift - newContribution)
  if (switchedLift > newContribution) return `Needs at least ${Math.ceil(threshold)}% switched orders to break even.`
  return `Needs at most ${Math.floor(threshold)}% switched orders to break even.`
}

type Control = {
  key: keyof Assumptions
  label: string
  min: number
  max: number
  step: number
  unit: "money" | "percent" | "distance" | "orders"
}

const groups: { label: string; controls: Control[] }[] = [
  {
    label: "Basket and discounts",
    controls: [
      { key: "basket", label: "Average order value before discounts", min: 100, max: 1500, step: 10, unit: "money" },
      { key: "itemMargin", label: "Merchandise contribution before discounts", min: 5, max: 40, step: 1, unit: "percent" },
      { key: "platformDiscount", label: "Swiggy-funded discount", min: 0, max: 100, step: 1, unit: "money" },
      { key: "pickAndPack", label: "Picking, packing and payment cost", min: 0, max: 50, step: 1, unit: "money" },
    ],
  },
  {
    label: "Delivery",
    controls: [
      { key: "deliveryFee", label: "Net delivery fee Swiggy keeps", min: 0, max: 50, step: 1, unit: "money" },
      { key: "baseRiderPay", label: "Base rider payout for the first kilometre", min: 0, max: 70, step: 1, unit: "money" },
      { key: "distance", label: "Rider distance per order", min: 0.5, max: 5, step: 0.5, unit: "distance" },
      { key: "distanceRate", label: "Rider payout per extra kilometre", min: 0, max: 30, step: 1, unit: "money" },
      { key: "avoidableShare", label: "Rider cost saved when delivery switches to pickup", min: 0, max: 100, step: 1, unit: "percent" },
    ],
  },
  {
    label: "Pickup and dark-store capacity",
    controls: [
      { key: "pickupHandoff", label: "Staging and handoff cost per pickup", min: 0, max: 40, step: 1, unit: "money" },
      { key: "pickupCredit", label: "Extra pickup incentive", min: 0, max: 50, step: 1, unit: "money" },
      { key: "dailyPickupCost", label: "Extra daily site cost", min: 0, max: 3000, step: 50, unit: "money" },
      { key: "dailyPickups", label: "Completed pickups per store per day", min: 0, max: 300, step: 5, unit: "orders" },
      { key: "switchedShare", label: "Pickups that would have ordered delivery", min: 0, max: 100, step: 1, unit: "percent" },
    ],
  },
]

const scenarios = [
  { label: "Low-volume top-ups", values: { basket: 150, dailyPickups: 15, switchedShare: 35 } },
  { label: "Heavy discounts", values: { platformDiscount: 65, pickupCredit: 10 } },
  { label: "High rider savings", values: { distance: 3, avoidableShare: 100, dailyPickups: 100 } },
] satisfies { label: string; values: Partial<Assumptions> }[]

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2, minimumFractionDigits: 0 })
const number = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 1 })

function money(amount: number, showGain = false) {
  const rounded = Math.round(amount * 100) / 100
  const sign = rounded < 0 ? "−" : rounded > 0 && showGain ? "+" : ""
  return `${sign}${rupees.format(Math.abs(rounded))}`
}

function displayValue(value: number, unit: Control["unit"]) {
  if (unit === "money") return money(value)
  if (unit === "percent") return `${value}%`
  if (unit === "distance") return `${number.format(value)} km`
  return number.format(value)
}

function PickupCalculator() {
  const [inputs, setInputs] = useState(defaultAssumptions)
  const result = calculatePickupEconomics(inputs)
  const breakEven = result.hasVolume
    ? describeBreakEvenMix(result.switchedPickupLift, result.newPickupContribution)
    : "No completed pickups: fixed site cost remains and per-order break-even is undefined."
  const outcomes = [
    { label: "Delivery contribution", value: result.deliveryContribution, detail: "Per delivery order" },
    { label: "New pickup contribution", value: result.newPickupContribution, detail: "Per order Instamart would otherwise miss" },
    { label: "Lift when delivery switches", value: result.switchedPickupLift, detail: "Per pickup replacing a delivery" },
  ]

  return (
    <div className="mt-6 rounded-2xl border border-border bg-card p-4 sm:p-6">
      <p className="text-sm leading-relaxed text-muted-foreground" id="pickup-model-assumptions">
        Illustrative assumptions. The same basket and Swiggy-funded discount apply to both modes. Rider pay stays flat for the first kilometre, then increases at the rate you set. The saved share can be lower if the rider still makes the trip or payouts are guaranteed.
      </p>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Example scenarios">
        {scenarios.map(({ label, values }) => (
          <button key={label} type="button" className="border border-border inline-flex min-h-8 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" onClick={() => setInputs({ ...defaultAssumptions, ...values })}>
            {label}
          </button>
        ))}
        <button type="button" className="inline-flex min-h-8 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" onClick={() => setInputs(defaultAssumptions)}>
          Reset assumptions
        </button>
      </div>

      <div aria-hidden="true" className="sticky top-2 z-10 mt-5 flex items-center justify-between gap-2 rounded-lg border border-border bg-background px-3 py-2 shadow-sm md:hidden">
        <span className="text-xs font-medium text-muted-foreground">Change in contribution per pickup</span>
        <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{result.hasVolume ? money(result.blendedLift, true) : "Not defined"}</span>
      </div>

      <div className="mt-6 grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.86fr)]">
        <aside className="rounded-xl border border-border bg-background p-4 md:sticky md:top-8 md:col-start-2 md:row-start-1">
          <div aria-live="polite" aria-atomic="true">
            <h3 className="text-sm font-medium text-muted-foreground">Change in contribution per pickup</h3>
            <p className="mt-1 text-3xl font-semibold tabular-nums text-foreground" data-pickup-result="blended">{result.hasVolume ? money(result.blendedLift, true) : "Not defined"}</p>
            <p className="mt-1 text-sm text-muted-foreground">{money(result.dailyLift, true)} per store per day{result.hasVolume ? " at this volume" : " with no completed pickups and fixed site cost still incurred"}.</p>
            <p className="mt-2 text-sm text-muted-foreground">{breakEven}</p>
          </div>

          <dl className="mt-4 divide-y divide-border border-y border-border">
            {outcomes.map(({ label, value, detail }) => (
              <div key={label} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2 py-3 text-sm">
                <dt className="font-medium text-foreground">
                  {label}
                  <span className="block text-xs font-normal text-muted-foreground">{!result.hasVolume && label !== "Delivery contribution" ? "Per potential pickup; fixed site cost is not allocated at zero volume" : detail}</span>
                </dt>
                <dd className="font-semibold tabular-nums text-foreground">{money(value, true)}</dd>
              </div>
            ))}
          </dl>

          <details className="mt-4 text-sm text-muted-foreground">
            <summary className="cursor-pointer font-medium text-foreground">See the cost breakdown</summary>
            <dl className="mt-3 space-y-2 tabular-nums">
              <div className="flex justify-between gap-3"><dt>Merchandise contribution</dt><dd>{money(result.merchandiseContribution)}</dd></div>
              <div className="flex justify-between gap-3"><dt>Distance part of rider pay</dt><dd>{money(result.distancePay)}</dd></div>
              <div className="flex justify-between gap-3"><dt>Modeled rider payout</dt><dd>{money(result.riderPayout)}</dd></div>
              <div className="flex justify-between gap-3"><dt>Avoided when switched</dt><dd>{money(result.avoidedRiderCost)}</dd></div>
              <div className="flex justify-between gap-3"><dt>Rider cost still incurred after a switch</dt><dd>{money(result.retainedRiderCost)}</dd></div>
              <div className="flex justify-between gap-3"><dt>Daily site cost per pickup</dt><dd>{result.hasVolume ? money(result.pickupSiteCost) : "Not defined at zero volume"}</dd></div>
              {!result.hasVolume && <div className="flex justify-between gap-3"><dt>Fixed site cost still incurred per day</dt><dd>{money(result.dailyFixedCost)}</dd></div>}
            </dl>
          </details>
        </aside>

        <div className="space-y-5 md:col-start-1 md:row-start-1" aria-describedby="pickup-model-assumptions">
          {groups.map(({ label, controls }) => (
            <fieldset key={label} className="rounded-xl border border-border px-4 pb-3">
              <legend className="px-1 text-sm font-semibold text-foreground">{label}</legend>
              {controls.map(({ key, label: controlLabel, min, max, step, unit }) => {
                const id = `pickup-input-${key}`
                const formattedValue = displayValue(inputs[key], unit)
                return (
                  <div key={key} className="mt-3">
                    <div className="flex items-start justify-between gap-2 text-sm">
                      <label className="leading-snug text-foreground" htmlFor={id}>{controlLabel}</label>
                      <output className="shrink-0 font-semibold tabular-nums text-foreground" htmlFor={id} aria-live="off">{formattedValue}</output>
                    </div>
                    <input
                      className="h-7 w-full cursor-pointer accent-primary focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      id={id}
                      type="range"
                      min={min}
                      max={max}
                      step={step}
                      value={inputs[key]}
                      aria-valuetext={formattedValue}
                      onChange={(event) => {
                        const value = event.currentTarget.valueAsNumber
                        setInputs((previous) => ({ ...previous, [key]: value }))
                      }}
                    />
                  </div>
                )
              })}
            </fieldset>
          ))}
        </div>
      </div>

      <p className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">
        More pickups spread the extra site cost across more orders. If staging gets crowded or rider handoff slows, raise the handoff or site cost to see the impact. The model holds costs steady within each scenario and assumes completed pickups, with queues and no-shows to be measured separately.
      </p>
    </div>
  )
}

const sources = {
  gurugram: "https://indianexpress.com/article/cities/delhi/instamart-moves-from-virtual-space-opens-first-offline-store-in-gurgaon-10436254/",
  niq: "https://nielseniq.com/wp-content/uploads/sites/4/2026/04/The-Commerce-Revolution_NIQ_April-2026_FINAL.pdf",
  dmartApp: "https://play.google.com/store/apps/details?hl=en_IN&id=in.dmart",
  dmart2024: "https://api.dmartindia.com/corporate/content/file/v1/2/nxWmnRKchjDixyjyLNUUq0wp1722949766/Transcript%20of%20Analyst%20Institutional%20Investor%20Call%20-%2030.07.2024.pdf",
  dmart2025: "https://nsearchives.nseindia.com/corporate/DMART_06082025182522_ASLTranscriptIntimation06082025.pdf",
  swiggyFY26: "https://www.swiggy.com/corporate/wp-content/uploads/2026/05/Q4-FY2026-Shareholder-letter.pdf",
  swiggyQ2: "https://www.swiggy.com/corporate/wp-content/uploads/2026/10/Covering-Letter_Press-Release-Signed.pdf",
  darkStore: "https://www.moneycontrol.com/news/business/startup/inside-blinkit-zepto-and-instamart-s-speed-engine-how-your-quick-commerce-orders-really-arrive-in-10-minutes-13774927.html",
  riderPay: "https://www.livemint.com/industry/darkstore-boom-speeds-up-deliveries-but-shrinks-quick-commerce-rider-pay-11754816776059.html",
  journal: "https://doi.org/10.1177/0022242920960430",
  wri: "https://wri-india.org/sites/default/files/2025-09/WRI%20Safer%20Streets%20FINAL.pdf",
}

const sourceLink = "font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
const sectionHeading = "mb-4 font-serif text-3xl leading-tight text-foreground sm:text-4xl"
const subheading = "text-xl font-semibold text-foreground"

const sections = [
  ["pickup-problem", "Problem and alternatives"],
  ["pickup-evidence", "What secondary research supports and leaves open"],
  ["pickup-objections", "Business-model trade-off"],
  ["pickup-calculator", "Unit economics simulator"],
  ["pickup-operations", "Dark-store operations"],
  ["pickup-test", "Validation plan"],
  ["pickup-decision", "Decision and evidence needed"],
] as const

function PickupCover() {
  return (
    <svg className="block h-auto w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 432" role="img" aria-labelledby="instamart-cover-title instamart-cover-description" fontFamily="system-ui, sans-serif">
      <title id="instamart-cover-title">Dark-store delivery and pickup</title>
      <desc id="instamart-cover-description">An order is picked and packed at a dark store. A blue route shows a rider taking it to a doorstep, and an orange route shows the shopper collecting it at the store counter.</desc>
      <defs>
        <linearGradient id="instamart-cover-background" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#101e37"/>
          <stop offset="1" stopColor="#080f21"/>
        </linearGradient>
        <pattern id="instamart-cover-dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#94accd" opacity=".18"/>
        </pattern>
        <linearGradient id="instamart-cover-store" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#2d5075"/>
          <stop offset="1" stopColor="#192b48"/>
        </linearGradient>
        <marker id="instamart-cover-delivery-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="m0 0 8 4.5L0 9Z" fill="#8fd8ff"/>
        </marker>
        <marker id="instamart-cover-pickup-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="m0 0 8 4.5L0 9Z" fill="#ffbd85"/>
        </marker>
      </defs>

      <rect width="800" height="432" fill="url(#instamart-cover-background)"/>
      <rect width="800" height="432" fill="url(#instamart-cover-dots)"/>
      <path d="M0 366h330L439 78h361M256 432l90-238h64l90 238M0 82h260l40-82" fill="none" stroke="#466486" strokeWidth="1" opacity=".23"/>

      <g fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M300 218h69" stroke="#8ba9ce"/>
        <path d="M369 218c42 0 39-107 91-107h24" stroke="#8fd8ff" markerEnd="url(#instamart-cover-delivery-arrow)"/>
        <path d="M369 218c42 0 39 107 91 107h24" stroke="#ffbd85" markerEnd="url(#instamart-cover-pickup-arrow)"/>
      </g>
      <circle cx="369" cy="218" r="9" fill="#142541" stroke="#b2cbe9" strokeWidth="2"/>
      <circle cx="369" cy="218" r="3" fill="#d5e7ff"/>

      <g>
        <ellipse cx="182" cy="295" rx="127" ry="15" fill="#060b16" opacity=".65"/>
        <path d="m68 165 113-44 112 44v114l-112 24-113-24z" fill="#101d33" stroke="#6788ae" strokeWidth="2"/>
        <path d="m68 165 113-44 112 44-112 39z" fill="#406187" stroke="#6788ae" strokeWidth="2"/>
        <path d="m68 165 113 39v99L68 279z" fill="url(#instamart-cover-store)" stroke="#6788ae" strokeWidth="2"/>
        <path d="m181 204 112-39v114l-112 24z" fill="#1a3554" stroke="#6788ae" strokeWidth="2"/>
        <path d="m86 197 70 23v41l-70-17z" fill="#0c1c32" stroke="#7399be" strokeWidth="2"/>
        <path d="m94 225 54 16m-36-34v43m17-38v42" fill="none" stroke="#50779f" strokeWidth="2"/>
        <path d="m209 207 59-20v81l-59 14z" fill="#0a172a" stroke="#80a6ca" strokeWidth="2"/>
        <path d="m218 222 41-14m-41 31 41-12m-41 28 41-11" fill="none" stroke="#4e779e" strokeWidth="2"/>
        <path d="M104 154l77 27 79-27m-140-6 76 27" fill="none" stroke="#a4c4e4" strokeWidth="2" opacity=".37"/>
        <path d="m236 258 17-5 16 5v14l-16 5-17-5zm0 0 17 5 16-5m-16 5v14" fill="#c99567" stroke="#ffd4a9" strokeWidth="1.5" strokeLinejoin="round"/>
        <text x="182" y="348" fill="#edf5ff" fontSize="28" fontWeight="650" textAnchor="middle">Dark store</text>
        <text x="182" y="374" fill="#a8bddb" fontSize="17" textAnchor="middle">Pick and pack</text>
      </g>

      <g>
        <rect x="488" y="41" width="271" height="150" rx="18" fill="#112a45" stroke="#49799f"/>
        <path d="M508 174h226" stroke="#6da8ce" strokeWidth="1" opacity=".36"/>
        <g fill="none" stroke="#a5dcff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m521 101 25-21 25 21m-45-3v30h40V98m-24 30v-18h10v18"/>
          <circle cx="526" cy="152" r="8"/>
          <circle cx="565" cy="152" r="8"/>
          <path d="M526 152h20l12-19h-11m-1 19-7-14h-9m28-5 7 19m-45-14h-8"/>
        </g>
        <text x="589" y="112" fill="#edfbff" fontSize="24" fontWeight="650">Delivery</text>
        <text x="589" y="141" fill="#a5d7f6" fontSize="16">Rider to doorstep</text>
      </g>

      <g>
        <rect x="488" y="245" width="271" height="150" rx="18" fill="#30243a" stroke="#9f6f65"/>
        <path d="M508 378h226" stroke="#d89c78" strokeWidth="1" opacity=".36"/>
        <g fill="none" stroke="#ffca9f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M516 360v-59h42v59m-42-41h42m-35 28h29m-12-28v-18m-12 18v-18m23 18v-18"/>
          <path d="M524 327h12v13h-12zm0 3h12"/>
          <circle cx="570" cy="316" r="6"/>
          <path d="M568 333v13l-5 15m5-15 8 15m-8-28 8 10m-8-10-10 6"/>
        </g>
        <text x="589" y="317" fill="#fff3ea" fontSize="24" fontWeight="650">Store pickup</text>
        <text x="589" y="346" fill="#f6c8a8" fontSize="16">Shopper to counter</text>
      </g>
    </svg>
  )
}

export default function InstamartPickupCaseStudyPage() {
  return (
    <main className="min-h-screen bg-background px-6 pb-20 text-foreground">
      <title>Should Instamart offer store pickup? | Yash Mahadik</title>
      <meta name="description" content="The case against general-purpose Instamart pickup and the evidence that could justify an exception in Mumbai." />
      <article className="mx-auto max-w-4xl pt-8 sm:pt-12">
        <Link href="/case-studies" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <span aria-hidden="true" className="text-lg leading-none">←</span>
          Back to Case Studies
        </Link>

        <header className="border-b border-border pb-10 pt-10 sm:pb-14 sm:pt-16">
          <p className="mb-4 text-sm font-medium text-primary">Yash Mahadik · Independent product research · Mumbai · November 2026</p>
          <h1 className="max-w-3xl font-serif text-4xl leading-tight italic sm:text-6xl">Should Instamart offer store pickup?</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Pickup asks customers to make the trip Instamart usually saves them. Would reserved stock and a predictable handoff give them a good enough reason to go?
          </p>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border sm:mt-10">
            <PickupCover />
          </figure>
        </header>

        <nav aria-label="In this case study" className="mt-8 border-b border-border pb-8">
          <h2 className="mb-3 text-sm font-semibold text-foreground">In this case study</h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {sections.map(([id, label]) => <li key={id}><a className={sourceLink} href={`#${id}`}>{label}</a></li>)}
          </ul>
        </nav>

        <div className="space-y-14 pt-10 leading-relaxed text-muted-foreground">
          <section id="pickup-problem" aria-labelledby="pickup-problem-heading" className="scroll-mt-8 space-y-5">
            <h2 id="pickup-problem-heading" className={sectionHeading}>The problem behind the pickup idea</h2>
            <p>
              Suppose you realise on the way home that you need milk and bread for tomorrow. The kirana on your route is quick if it has both items. Ordering from Instamart lets you check the assortment and get an ETA, but the total at checkout or the wait can feel disproportionate for a small basket. A third option is to postpone the purchase until you have more to buy. Each workaround has a cost: time spent walking or waiting, uncertainty about stock, or a purchase that gets deferred.
            </p>
            <p>
              The customer problem to validate is a <strong className="text-foreground">recurring top-up trip where the available choices do a poor job of balancing cost, speed and stock certainty</strong>. The business problem is whether Instamart can win enough of those purchases or fulfill existing ones more cheaply. The proposed intervention is an app order reserved and packed for collection at a designated entrance in Mumbai. One customer may value it because it saves a wasted stop. Another may see the same pickup as a new errand.
            </p>
            <dl className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-border p-4"><dt className="font-semibold text-foreground">On the way home</dt><dd className="mt-1 text-sm">Compare the extra detour with the kirana already on the route and delivery after arrival.</dd></div>
              <div className="rounded-lg border border-border p-4"><dt className="font-semibold text-foreground">Already at home</dt><dd className="mt-1 text-sm">Compare the full round trip with a nearby shop and the actual delivery fee after membership or waivers.</dd></div>
              <div className="rounded-lg border border-border p-4"><dt className="font-semibold text-foreground">Delivery ETA spikes</dt><dd className="mt-1 text-sm">Compare doorstep ETA with time to walk, find the entrance and collect. A long app ETA can coincide with a busy store or bad weather.</dd></div>
            </dl>
            <p className="text-sm">Methods used so far include public company filings, market research, academic research and reported retail precedents. The customer journey examples are hypotheses. Interviews, store audits and a controlled pilot are proposed below.</p>
          </section>

          <section id="pickup-evidence" aria-labelledby="pickup-evidence-heading" className="scroll-mt-8 space-y-6">
            <h2 id="pickup-evidence-heading" className={sectionHeading}>What secondary research supports and leaves open</h2>
            <div className="space-y-2">
              <h3 className={subheading}>Top-ups are a real occasion. Pickup demand is still an open question.</h3>
              <p>NIQ’s 2026 report lists top-ups at 36% in its India quick-commerce shopping-trip mix. That makes replenishment a sensible occasion to study. The figure includes existing quick-commerce behaviour across India. Mumbai could have a different mix, and the finding gives us no estimate of how many shoppers would switch their preferred mode or what they would pay. <a className={sourceLink} href={sources.niq}>NIQ, The Commerce Revolution</a></p>
            </div>
            <div className="space-y-2">
              <h3 className={subheading}>Swiggy already made choices about unprofitable small orders.</h3>
              <p>In its FY26 shareholder letter, Swiggy said it moved away from an unprofitable low-order-value cohort and roughly halved that cohort’s share of orders over the period discussed. For the September 2026 quarter, Swiggy reported ₹9,230 crore in Instamart gross order value, a contribution margin of −1.0% of gross order value and 1,240 dark stores. The filing establishes the scale of the operation and its reported aggregate contribution. To make a pickup decision, we would still need contribution by basket and the cost actually avoidable for a given dispatch. <a className={sourceLink} href={sources.swiggyFY26}>FY26 shareholder letter</a> · <a className={sourceLink} href={sources.swiggyQ2}>Q2 FY27 results</a></p>
            </div>
            <div className="space-y-2">
              <h3 className={subheading}>Gurugram supports co-location. DMart tests the pickup business case.</h3>
              <p>In December 2025, <em>The Indian Express</em> reported that an Instamart-branded walk-in store opened beside a dark store in Gurugram. Shoppers bought products over the counter. That shows a customer-facing outlet can share a site with dark-store inventory in one location. Whether Instamart offered prepaid app collection, how much repeat demand there was, and whether other sites could support it remain open. <a className={sourceLink} href={sources.gurugram}>The Indian Express</a></p>
              <p>DMart Ready previously offered free online order collection at designated points. Avenue Supermarts said in July 2024 it had closed 232 locations to improve operating leverage. Management reported in 2025 that most business from closed pickup points moved to home delivery. The important question for Instamart is what a customer would do if the pickup option disappeared. DMart’s results reflect its own network and shopping occasions. <a className={sourceLink} href={sources.dmartApp}>DMart Ready app listing</a> · <a className={sourceLink} href={sources.dmart2024}>2024 investor call</a> · <a className={sourceLink} href={sources.dmart2025}>2025 AGM</a></p>
            </div>
            <div className="space-y-2">
              <h3 className={subheading}>The entrance and the trip are part of the product.</h3>
              <p>A study of French grocery retailers found different spending effects for in-store, nearby and standalone collection. Its formats included car-oriented pickup, so its estimates should stay with that setting. In Mumbai, route audits should measure the detour and inspect crossings, lighting, shelter and step-free access. Two customers the same distance from a site can face quite different trips. <a className={sourceLink} href={sources.journal}>Journal of Marketing</a> · <a className={sourceLink} href={sources.wri}>WRI India, Safer Streets in Mumbai</a></p>
            </div>
          </section>

          <section id="pickup-objections" aria-labelledby="pickup-objections-heading" className="scroll-mt-8 space-y-5">
            <h2 id="pickup-objections-heading" className={sectionHeading}>Why this challenges Instamart’s business model</h2>
            <p>A supermarket needs a location people will visit. Its layout supports browsing, deciding what to buy and checking out. A dark store is organised around the delivery catchment, inventory, picking and rider dispatch. Opening a pickup counter changes what counts as a good site. A back entrance that riders know well may be easy to miss on foot. A store with space to pack orders quickly may have nowhere convenient to hold bags for customers arriving later. <a className={sourceLink} href={sources.darkStore}>Moneycontrol’s dark-store workflow reporting</a></p>
            <div className="overflow-hidden rounded-xl border border-border">
              <table className="w-full table-fixed border-collapse text-left text-sm">
                <caption className="sr-only">Comparison of grocery fulfillment models</caption>
                <thead className="bg-muted text-foreground"><tr><th scope="col" className="w-[27%] p-3">Model</th><th scope="col" className="p-3">Customer benefit</th><th scope="col" className="p-3">What has to work</th></tr></thead>
                <tbody className="divide-y divide-border">
                  <tr><th scope="row" className="p-3 align-top text-foreground">Delivery</th><td className="p-3 align-top">Essentials arrive at the door.</td><td className="p-3 align-top">Fast picking and reliable dispatch across the catchment.</td></tr>
                  <tr><th scope="row" className="p-3 align-top text-foreground">Walk-in retail</th><td className="p-3 align-top">Shoppers can browse, inspect and choose on the spot.</td><td className="p-3 align-top">Accessible storefront, assortment, staffing and checkout.</td></tr>
                  <tr><th scope="row" className="p-3 align-top text-foreground">Prepaid pickup</th><td className="p-3 align-top">Known items are reserved for a predictable handoff.</td><td className="p-3 align-top">Accurate stock, short detour, ready order and usable entrance.</td></tr>
                </tbody>
              </table>
            </div>
            <p>Pickup’s strongest point of difference is a bag ready before the customer arrives. A commuter who already passes the site might value that. If the proposition needs display shelves and a staffed checkout to draw a visit, it becomes an offline retail investment with its own economics. A general pickup toggle would also compete for engineering and operations time with fixing checkout fees, ETA reliability or stock accuracy.</p>
          </section>

          <section id="pickup-calculator" aria-labelledby="pickup-calculator-heading" className="scroll-mt-8 space-y-5">
            <h2 id="pickup-calculator-heading" className={sectionHeading}>Unit economics you can stress-test</h2>
            <p>The calculator compares pickup with the purchase it replaces. A delivery that switches to pickup gives up delivery-fee revenue and may avoid some rider cost. An order that Instamart would otherwise miss starts from zero contribution. Swiggy-funded discounts reduce basket contribution in either mode. The same merchandise discount cancels out when comparing an otherwise identical switched order. A pickup-specific credit still reduces the gain.</p>
            <p>At the defaults, a ₹250 basket at an 18% merchandise contribution rate generates ₹45 before discounts. After ₹25 in Swiggy-funded discounts and ₹16 for picking, packing and payment, ₹4 remains. Delivery adds a ₹10 fee and incurs ₹37 in modeled rider pay, for <strong className="text-foreground">−₹23</strong> per delivery. Pickup adds ₹7 for handoff and ₹5 in site cost per completed order, giving <strong className="text-foreground">−₹8</strong> for a newly won pickup.</p>
            <p>For a switched order, the model assumes 70% of the ₹37 rider payout is avoidable. From the ₹25.90 saved, subtract the lost ₹10 fee and ₹12 in pickup costs. The resulting <strong className="text-foreground">₹3.90 contribution lift</strong> improves the outcome from −₹23 to −₹19.10 after accounting for the rider cost still incurred. At a 60% switched mix, the modeled change is <strong className="text-foreground">−₹0.86 per pickup</strong>. The mix reaches break-even at 68% switched orders when the slider moves in whole percentages.</p>
            <PickupCalculator />
            <h3 className={subheading}>Three ways to read the simulator</h3>
            <ol className="list-decimal space-y-3 pl-5">
              <li><strong className="text-foreground">Separate the discount from the rider saving.</strong> Increase the Swiggy-funded discount from ₹25 to ₹35. New pickup contribution drops another ₹10. The lift on a switched order stays the same because the original delivery would have carried the same discount. Try raising the pickup credit separately to see it affect both pickup outcomes.</li>
              <li><strong className="text-foreground">Challenge the assumption that the trip disappears.</strong> Set the rider cost saved to 100% for a fully avoided dispatch, then set it to zero for a trip that still runs and costs the same. At the defaults, that slider alone moves the switched outcome from +₹15 to −₹22. The distance rate starts at ₹12 per kilometre beyond the first as an editable assumption. Actual earnings structures vary with incentives and location. <a className={sourceLink} href={sources.riderPay}>Mint’s reporting on quick-commerce rider pay</a></li>
              <li><strong className="text-foreground">Price the extra handoff capacity.</strong> With ₹300 in extra daily site cost, 60 completed pickups carry ₹5 each. At 15 completed pickups that becomes ₹20 each. Higher volume spreads fixed cost, but it can also bring more queueing, waste and staffing. Those pressures would raise costs beyond the constant assumptions in this model.</li>
            </ol>
            <p className="text-sm">The inputs are illustrative and there is no Instamart payout schedule or store cost data in the model. It holds basket and assortment constant, treats completed pickups as either switched or new, and excludes longer-term changes such as orders pulled forward, future retention and delivery capacity redeployed to other customers. Measure those effects over a longer window before comparing business outcomes.</p>
          </section>

          <section id="pickup-operations" aria-labelledby="pickup-operations-heading" className="scroll-mt-8 space-y-5">
            <h2 id="pickup-operations-heading" className={sectionHeading}>Can a dark store actually absorb pickup?</h2>
            <p>A pickup order changes the time between packing and handoff. Bags need to wait somewhere. A customer can arrive early, miss the pickup window or show up while riders are queueing. The operating question is how much effort a store needs per completed pickup, especially at the same peak when the option might appeal to commuters.</p>
            <ol className="list-decimal space-y-3 pl-5">
              <li><strong className="text-foreground">Before checkout.</strong> Show the total price, walking route to the public entrance, ready time and collection window. Release capacity in time blocks so the promise matches the available staff and staging space.</li>
              <li><strong className="text-foreground">After payment.</strong> Verify inventory, reserve items and notify the customer when the bag is ready. Start with easy-to-carry shelf-stable items. Include perishables after defining holding limits and how delayed orders are handled.</li>
              <li><strong className="text-foreground">At handoff.</strong> Use a collection code at a clearly marked, step-free entrance with a route separated from rider traffic. Measure arrival-to-handoff time and observe whether the counter slows dispatch.</li>
              <li><strong className="text-foreground">If something goes wrong.</strong> Define what happens when an item is unavailable, the customer arrives early or misses the window. Include support contacts, refunds and wasted stock in the cost of collection.</li>
            </ol>
            <p>Idle capacity is specific to the store and time of day. Audit candidate sites during quiet hours and the evening rush. Record staging occupancy and staff time, run practice handoffs, and exclude a site if customers would need to queue in the dispatch area. If operations need a full-time associate to support a small pickup volume, include the shift cost in the decision.</p>
          </section>

          <section id="pickup-test" aria-labelledby="pickup-test-heading" className="scroll-mt-8 space-y-5">
            <h2 id="pickup-test-heading" className={sectionHeading}>What I’d validate before building it</h2>
            <div className="space-y-2">
              <h3 className={subheading}>Start with the last real trip</h3>
              <p>Recruit kirana regulars, frequent delivery shoppers, and customers who recently abandoned a small basket. Have them describe the last replenishment trip before showing pickup. Capture what they needed, what they did, the total paid or shown in checkout, whether the item was in stock, and the time they spent. A short diary can show if the same problem repeats. With operator access, check cart-to-order conversion when people see fees and ETAs. Compare by basket size, membership and time of day, and account for stock changes before attributing drop-off to price.</p>
            </div>
            <div className="space-y-2">
              <h3 className={subheading}>Test a real choice in an accessible catchment</h3>
              <p>Choose a site shoppers already pass and compare the actual time and price of pickup with delivery and their usual shop. Use a map pin at the entrance and a credible ready-by time. To distinguish lasting demand from a promotional response, start with ordinary pricing and assess repeat use. If customers repeatedly say the total is the issue while continuing to choose doorstep delivery, compare an all-in pricing or delivery timing improvement before opening a counter.</p>
            </div>
            <div className="space-y-2">
              <h3 className={subheading}>If the early evidence holds, run a controlled pilot</h3>
              <p>Use matched store catchments assigned to pickup availability or delivery-only control when shared capacity makes customer-level assignment unsuitable. Limit pickup slots to protect delivery and log all costs. Use contribution per eligible customer across both modes as the primary outcome. Include people who never choose pickup and measure order frequency, as a pickup order can replace a delivery that would have happened later. Set the minimum detectable improvement and acceptable delivery impact using baseline data before the test.</p>
              <ul className="list-disc space-y-2 pl-5">
                <li><strong className="text-foreground">Demand.</strong> Completed collection and repeat collection at ordinary prices, by trip occasion and walking detour.</li>
                <li><strong className="text-foreground">Economics.</strong> Actual dispatch cost avoided, foregone fee revenue, site cost and incremental contribution inclusive of pickup and delivery.</li>
                <li><strong className="text-foreground">Service.</strong> Ready-by accuracy, customer handoff time, no-shows and refunds, rider wait and delivery time, especially in the slowest stretches of peak hours.</li>
              </ul>
            </div>
          </section>

          <section id="pickup-decision" aria-labelledby="pickup-decision-heading" className="scroll-mt-8 space-y-5 border-t border-border pt-8">
            <h2 id="pickup-decision-heading" className={sectionHeading}>Decision and what would change it</h2>
            <p><strong className="text-foreground">The evidence supports holding off on a general rollout.</strong> We have evidence that top-ups happen and small-order contribution matters. The open questions are whether pickup makes a repeat trip better, which cost it actually removes, and whether the store has enough space and staff to protect delivery performance. The case for reopening is a specific on-route occasion with a usable entrance and measured demand at ordinary prices.</p>
            <ul className="space-y-3">
              <li><strong className="text-foreground">Close the idea</strong> if recent trips show delivery and nearby shops already serve the occasion well.</li>
              <li><strong className="text-foreground">Fix delivery</strong> if checkout totals or ETA reliability explain the pain. Measure whether that change improves conversion and contribution.</li>
              <li><strong className="text-foreground">Research an on-route exception</strong> if stock certainty repeatedly matters on a route shoppers already take. A pilot earns further investment only if normal-price repeat use and contribution improve while delivery service holds up.</li>
            </ul>
          </section>
        </div>
      </article>
    </main>
  )
}
