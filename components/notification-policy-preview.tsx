"use client"

import { useState } from "react"

const exampleMessages: Record<string, string> = {
  offer: "Example only: A price change on an item you saved is available today. View details or mute offers.",
  restock: "Example only: Your selected staple may be running low. Review your reminder or dismiss it.",
  quiet: "Promotional messages are paused. You can change this preference any time.",
}

export function NotificationPolicyPreview() {
  const [offers, setOffers] = useState(true)
  const [reminders, setReminders] = useState(false)
  const [frequency, setFrequency] = useState("weekly")
  const preview = !offers ? "quiet" : reminders ? "restock" : "offer"

  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Concept interaction · preferences stay in control</p>
      <h2 className="mt-2 font-serif text-2xl text-foreground">Preview a notification policy</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">This is a local concept, not a live campaign or evidence of user behavior. Essential order updates are separate and are never included in a promotional holdout.</p>
      <div className="mt-5 grid gap-6 md:grid-cols-2">
        <fieldset className="flex flex-col gap-4">
          <legend className="mb-1 text-sm font-semibold text-foreground">Promotional preferences</legend>
          <label className="flex min-h-11 items-center gap-3 text-sm text-foreground"><input type="checkbox" checked={offers} onChange={(event) => setOffers(event.currentTarget.checked)} className="size-4 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" />Occasional relevant offers</label>
          <label className="flex min-h-11 items-center gap-3 text-sm text-foreground"><input type="checkbox" checked={reminders} onChange={(event) => setReminders(event.currentTarget.checked)} className="size-4 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" />Reminders I selected</label>
          <label htmlFor="promo-frequency" className="flex flex-col gap-2 text-sm font-medium text-foreground">Maximum promotional frequency
            <select id="promo-frequency" value={frequency} onChange={(event) => setFrequency(event.currentTarget.value)} className="min-h-11 rounded-sm border border-border bg-background px-3 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              <option value="weekly">At most once a week</option>
              <option value="twice">At most twice a week</option>
              <option value="none">Pause promotional messages</option>
            </select>
          </label>
          <p className="text-xs leading-relaxed text-muted-foreground">Frequency is a user preference in this demo. The product must still respect platform permission and current operational limits.</p>
        </fieldset>
        <div className="border border-border p-4">
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Sample message</p>
          <p className="mt-3 text-sm leading-relaxed text-foreground">{frequency === "none" ? exampleMessages.quiet : exampleMessages[preview]}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground"><span>View details</span><span>Dismiss</span><span>Change preferences</span></div>
        </div>
      </div>
    </div>
  )
}
