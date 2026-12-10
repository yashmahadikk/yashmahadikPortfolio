'use client'

// Independent portfolio case study. The simulator and prototype run locally.
// Mount this default export in a React route. No additional packages or API keys are required.
import { useEffect, useRef } from 'react'

const styles = `.im-study{--im-paper:var(--background,#fffefa);--im-ink:var(--foreground,#252826);--im-muted:var(--muted-foreground,#555f5b);--im-line:var(--border,#d4dad4);--im-green:#265544;--im-card:#eef3ec;--im-slip:#f7f1de;--im-amber:#805a18;--im-inset:#f7f8f4;display:block;max-width:1600px;margin:0 auto;color:var(--im-ink);background:var(--im-paper);font:1.06rem/1.68 var(--font-sans,Figtree),Arial,sans-serif;overflow-wrap:anywhere;color-scheme:light}
.im-study *,.im-study *::after,.im-study *::before{box-sizing:border-box}.im-study p{margin:0 0 1.03em}.im-study a{color:var(--im-green);text-decoration:underline;text-underline-offset:.18em}.im-study :is(a,select,summary,button):focus-visible{outline:3px solid var(--im-green);outline-offset:3px}
.im-study :is(h1,h2,h3,h4,p,figure,dl,dd){margin-left:0;margin-right:0}.im-study h1,.im-study h2,.im-study h3,.im-study h4{color:var(--im-ink);margin:0;text-wrap:balance}.im-study h1,.im-study h2,.im-study .im-toolhead h3{font-family:var(--font-serif,Georgia),serif;font-weight:400;letter-spacing:-.045em}.im-study h1{font-size:clamp(2.6rem,5.2vw,5rem);line-height:1.02;max-width:18ch}.im-study h1 em{color:var(--im-green);font-weight:400}.im-study h2{font-size:clamp(2rem,3.4vw,3.15rem);line-height:1.1;margin-bottom:1.1rem}.im-study h3{font:650 1.25rem/1.35 var(--font-sans,Figtree),Arial,sans-serif;margin:1.8rem 0 .65rem}.im-study h4{font:650 1.05rem/1.35 var(--font-sans,Figtree),Arial,sans-serif}
.im-study .im-shell{max-width:1350px;margin:auto;padding:0 clamp(17px,5vw,76px)}.im-study .im-hero{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(250px,.77fr);gap:clamp(32px,6vw,100px);align-items:center;padding:clamp(30px,5.4vw,80px) 0 clamp(24px,4vw,60px);border-bottom:1px solid var(--im-line)}.im-study .im-hook{font:400 clamp(1.15rem,1.7vw,1.48rem)/1.4 var(--font-serif,Georgia),serif;max-width:54ch;margin:0 0 1.25rem}.im-study .im-meta{color:var(--im-muted);font-size:.9rem;margin:1.15rem 0}.im-study .im-shortcuts,.im-study .im-controls{display:flex;gap:8px;flex-wrap:wrap}.im-study .im-shortcuts a,.im-study button{font:600 .9rem/1.32 var(--font-sans,Figtree),Arial,sans-serif;color:var(--im-ink);background:var(--im-paper);border:1px solid var(--im-line);border-radius:5px;padding:10px 13px;text-decoration:none;min-height:42px;display:inline-flex;align-items:center;cursor:pointer}.im-study .im-shortcuts a:first-child,.im-study button[data-act=more],.im-study button[data-act=unlock]{background:var(--im-green);color:var(--im-paper);border-color:var(--im-green)}.im-study button:hover:enabled,.im-study .im-shortcuts a:hover{text-decoration:underline}.im-study button:disabled{opacity:.48;cursor:default}
.im-study .im-slip{color:#2b332d;background:var(--im-slip);border:1px solid #cfc6a9;border-top:4px solid #82754e;box-shadow:3px 5px 0 rgba(101,91,52,.12);border-radius:1px;padding:clamp(16px,2.4vw,34px);transform:rotate(1.2deg);max-width:410px;margin:12px auto;width:100%}.im-study .im-slip figcaption{font-weight:650;font-size:.9rem;display:flex;justify-content:space-between;gap:6px;align-items:center;color:#393d32}.im-study .im-slip figcaption span{font-size:.73rem;font-weight:400;text-align:right}.im-study .im-slip .im-item{font:italic 1.75rem/1.15 Georgia,serif;margin:1.2rem 0}.im-study dl{margin:0}.im-study .im-slip dl div,.im-study .im-result dl div{display:flex;align-items:baseline;justify-content:space-between;gap:10px;border-top:1px solid var(--im-line);padding:7px 0;font-size:.9rem}.im-study .im-slip dl div{border-color:#cec7b1}.im-study dd{margin:0;text-align:right}.im-study .im-slip .im-slipfoot{border-top:1px dashed #969078;padding-top:14px;margin:10px 0 0;font-size:.99rem}.im-study .im-slipfoot em{color:#2b5947;font-family:Georgia,serif}
.im-study .im-summary{padding:clamp(22px,3vw,38px) 0;border-bottom:1px solid var(--im-line)}.im-study .im-summary h2{font-size:1.5rem;margin-bottom:7px}.im-study .im-summary p{max-width:94ch;margin:0}.im-study .im-layout{display:grid;grid-template-columns:minmax(168px,205px) minmax(0,1fr);gap:clamp(23px,4vw,64px);align-items:start}.im-study .im-index{position:sticky;top:18px;max-height:calc(100vh - 32px);overflow:auto;padding:27px 0;font-size:.93rem}.im-study .im-indexlinks{display:grid;border-left:1px solid var(--im-line);margin-top:10px;padding-left:11px}.im-study .im-indexlinks a{font-size:.92rem;line-height:1.35;padding:6px 0;text-decoration:none;color:var(--im-muted)}.im-study .im-indexlinks a:hover{text-decoration:underline;color:var(--im-green)}.im-study .im-mobile{display:none}.im-study .im-reader{min-width:0;max-width:940px}.im-study .im-chapter{padding:clamp(24px,3.2vw,46px) 0 12px;border-bottom:1px solid var(--im-line);scroll-margin-top:22px}.im-study .im-chapter>p{max-width:77ch}.im-study .im-chapter p:has(>a[href^="https"]){overflow-wrap:break-word}.im-study .im-table{margin:1.1rem 0 1.5rem}.im-study table{width:100%;border-collapse:collapse;line-height:1.5;font-size:.96rem;text-align:left}.im-study th,.im-study td{vertical-align:top;border-bottom:1px solid var(--im-line);padding:11px 12px}.im-study th{background:var(--im-inset);font-weight:650}.im-study td:first-child{font-weight:600}
.im-study .im-tool{margin:1.45rem 0;padding:clamp(13px,2.1vw,26px);border:1px solid var(--im-line);border-radius:8px;background:var(--im-inset)}.im-study .im-toolhead h3{font-size:clamp(1.6rem,2.7vw,2.25rem);line-height:1.13;margin:0 0 .5rem}.im-study .im-toolhead p:not(.im-kicker){font-size:.99rem;max-width:73ch}.im-study .im-kicker{margin:0 0 7px;color:var(--im-green);font-size:.77rem;font-weight:650;letter-spacing:.035em}.im-study .im-panes,.im-study .im-results{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.im-study .im-pane,.im-study .im-result{min-width:0;background:var(--im-paper);padding:16px;border:1px solid var(--im-line);border-radius:5px}.im-study .im-pane p{font-size:.95rem;margin:.65rem 0}.im-study .im-pane .im-state{color:var(--im-green);background:var(--im-card);padding:5px 8px;font-size:.85rem;font-weight:650;display:inline-block}.im-study .im-question{font-weight:650}.im-study .im-pane .im-fine{font-size:.85rem;color:var(--im-muted)}.im-study .im-status{display:flex;align-items:center;justify-content:space-between;gap:12px;border-top:1px solid var(--im-line);padding-top:12px;margin-top:14px}.im-study .im-status p{margin:0;font-size:.88rem;color:var(--im-muted)}.im-study .im-status button{flex-shrink:0}
.im-study .im-fields{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:18px 0}.im-study .im-fields label{color:var(--im-muted);font-weight:600;font-size:.82rem}.im-study select{display:block;width:100%;border:1px solid var(--im-line);border-radius:4px;color:var(--im-ink);background:var(--im-paper);font:600 1rem var(--font-sans,Figtree),Arial,sans-serif;min-height:42px;padding:6px;margin-top:4px}.im-study .im-result h4{font-size:1rem}.im-study .im-result .im-percent{font:400 2.7rem/1.05 var(--font-serif,Georgia),serif;color:var(--im-green);margin:10px 0 0}.im-study .im-result .im-numerator{font-size:.83rem;color:var(--im-muted);margin:2px 0 12px}.im-study .im-result dl div{font-size:.83rem;padding:4px 0}.im-study .im-result dd{font-weight:650;min-width:45px}.im-study .im-method{margin-top:16px;font-size:.91rem}.im-study .im-method summary,.im-study .im-mobile summary{cursor:pointer;color:var(--im-green);font-weight:600;min-height:36px}.im-study .im-method p{margin:9px 0}.im-study footer{padding:28px 0 60px}.im-study .im-back{font-size:.9rem}.im-study .im-noscript{background:var(--im-card);padding:10px;border-radius:4px}
@media(max-width:850px){.im-study .im-layout{display:block}.im-study .im-index{display:none}.im-study .im-mobile{display:block;border-bottom:1px solid var(--im-line);padding:14px 0}.im-study .im-mobile summary{min-height:28px}.im-study .im-mobile .im-indexlinks{margin:4px 0 10px}.im-study .im-hero{gap:23px;grid-template-columns:1.5fr 1fr}.im-study h1{font-size:clamp(2.5rem,6vw,3.5rem)}}
@media(max-width:650px){.im-study{font-size:1rem}.im-study .im-hero{display:block}.im-study .im-hook{margin-bottom:1rem}.im-study .im-slip{max-width:100%;transform:none;margin:21px 0 0;padding:14px 17px;box-shadow:none}.im-study .im-slip .im-item{font-size:1.45rem;margin:9px 0}.im-study .im-slip dl{display:grid;grid-template-columns:1fr 1fr;column-gap:12px}.im-study .im-slip dl div{display:block}.im-study .im-slip dd{text-align:left}.im-study .im-slip dt{font-size:.76rem}.im-study .im-slip .im-slipfoot{margin:0;padding-top:8px}.im-study .im-panes{grid-template-columns:1fr}.im-study .im-fields{grid-template-columns:1fr 1fr}.im-study .im-pane,.im-study .im-result{padding:12px}.im-study .im-status{align-items:flex-start}.im-study .im-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.im-study .im-table :is(table,tbody,tr,td){display:block;width:100%}.im-study .im-table tr{padding:9px 0;border-bottom:1px solid var(--im-line)}.im-study .im-table td{padding:3px 1px;border:0}.im-study .im-table td::before{content:attr(data-label) " · ";color:var(--im-muted);font-size:.8rem;font-weight:600}.im-study .im-table td:first-child::before{content:none}}
@media(max-width:530px){.im-study .im-results{grid-template-columns:1fr}.im-study .im-result .im-percent{font-size:2.2rem}.im-study .im-result dl div{font-size:.88rem}.im-study .im-shortcuts{gap:6px}.im-study .im-shortcuts a{padding:8px 9px}.im-study .im-status{flex-wrap:wrap}}
.dark .im-study{--im-green:#a8d5ba;--im-card:#263a30;--im-inset:#222923;color-scheme:dark}
@media(prefers-color-scheme:dark){html.im-auto .im-study{--im-paper:#1a201d;--im-ink:#edf0ea;--im-muted:#b7c1b9;--im-line:#405047;--im-green:#a8d5ba;--im-card:#263a30;--im-inset:#222923;color-scheme:dark}}
@media print{.im-study .im-hero{grid-template-columns:1fr 215px}.im-study .im-index,.im-study .im-mobile,.im-study .im-shortcuts,.im-study .im-fields,.im-study button,.im-study footer{display:none}.im-study .im-layout{display:block}.im-study{font-size:10.5pt}.im-study .im-tool,.im-study tr,.im-study .im-slip{break-inside:avoid}}
`

type Policy = 'four' | 'eight' | 'timed' | 'manual'
type Settings = { wave: number; interval: number; deadline: number; quality: number }
type SupplierDraw = { accepts: boolean; unlockDelay: number; offerDelay: number; quality: number; calls: boolean; callDelay: number }
type QuoteRun = { targetAt: number; credits: number; calls: number; callsAfter: number; lateCredits: number }
type Summary = { policy: Policy; name: string; success: string; time: string; credits: string; calls: string; callsAfter: string; lateCredits: string }
const defaultSettings: Settings = { wave: 3, interval: 12, deadline: 60, quality: 65 }
const policyNames: Record<Policy, string> = { four: 'Four at once', eight: 'Eight at once', timed: 'Timed waves', manual: 'Buyer-led waves' }
const policies: Policy[] = ['four', 'eight', 'timed', 'manual']
const trials = 1200

function seededDraw(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

function drawPool(draw: () => number): SupplierDraw[] {
  return Array.from({ length: 8 }, () => ({
    accepts: draw() < 0.8,
    unlockDelay: 1 + 5 * draw(),
    offerDelay: 4 + 17 * draw(),
    quality: draw(),
    calls: draw() < 0.65,
    callDelay: 1 + 19 * draw(),
  }))
}

function runEnquiry(pool: SupplierDraw[], policy: Policy, settings: Settings): QuoteRun {
  const wave = policy === 'four' ? 4 : policy === 'eight' ? 8 : settings.wave
  const ceiling = policy === 'four' ? 4 : 8
  const spacing = settings.interval * (policy === 'manual' ? 2 : 1)
  const offers: number[] = []
  const unlocks: number[] = []
  const calls: number[] = []
  const targetTime = () => offers.length >= 3 ? offers[2] : Infinity
  for (let start = 0; start < ceiling; start += wave) {
    const inviteAt = (start / wave) * spacing
    if (inviteAt >= settings.deadline || inviteAt >= targetTime() + 6) break
    if (policy === 'manual' && inviteAt >= targetTime()) break
    const candidates = pool.slice(start, Math.min(start + wave, ceiling))
      .filter(supplier => supplier.accepts)
      .sort((a, b) => a.unlockDelay - b.unlockDelay)
    for (const supplier of candidates) {
      const unlockAt = inviteAt + supplier.unlockDelay
      if (unlockAt >= settings.deadline || unlockAt >= targetTime() + 6) continue
      unlocks.push(unlockAt)
      if (supplier.calls) calls.push(unlockAt + supplier.callDelay)
      const offerAt = unlockAt + supplier.offerDelay
      if (supplier.quality * 100 < settings.quality && offerAt <= settings.deadline) {
        offers.push(offerAt)
        offers.sort((a, b) => a - b)
      }
    }
  }
  const targetAt = targetTime()
  return { targetAt, credits: unlocks.length, calls: calls.length,
    callsAfter: calls.filter(at => at > targetAt).length,
    lateCredits: unlocks.filter(at => at > targetAt).length }
}

function simulate(settings: Settings): Summary[] {
  const draw = seededDraw(42217)
  const pools = Array.from({ length: trials }, () => drawPool(draw))
  return policies.map(policy => {
    const runs = pools.map(pool => runEnquiry(pool, policy, settings))
    const successes = runs.map(run => run.targetAt).filter(Number.isFinite).sort((a, b) => a - b)
    const mean = (key: 'credits' | 'calls' | 'callsAfter' | 'lateCredits') =>
      (runs.reduce((sum, run) => sum + run[key], 0) / trials).toFixed(2)
    const middle = Math.floor(successes.length / 2)
    const median = successes.length % 2 ? successes[middle] : (successes[middle - 1] + successes[middle]) / 2
    return { policy, name: policyNames[policy], success: (100 * successes.length / trials).toFixed(1) + '%',
      time: successes.length ? Math.round(median) + ' min' : 'No successes',
      credits: mean('credits'), calls: mean('calls'), callsAfter: mean('callsAfter'), lateCredits: mean('lateCredits') }
  })
}

type Question = 'none' | 'asked' | 'shared' | 'private'
type DeskState = { audience: number; open: boolean; unlocked: boolean; question: Question; notice: string }
type Action = 'more' | 'pause' | 'reopen' | 'ask' | 'publish' | 'private' | 'unlock' | 'reset'
const initialDesk: DeskState = { audience: 3, open: true, unlocked: false, question: 'none', notice: 'The first three printers have replied. Meera has marked one offer usable.' }
function available(state: DeskState, action: Action): boolean {
  switch (action) {
    case 'more': return state.open && state.audience < 8
    case 'pause': return state.open
    case 'reopen': return !state.open
    case 'ask': return state.open && state.audience > 3 && state.question === 'none' && !state.unlocked
    case 'publish':
    case 'private': return state.open && state.question === 'asked'
    case 'unlock': return state.open && state.audience > 3 && !state.unlocked
    case 'reset': return true
  }
}

function changeDesk(prev: DeskState, action: Action): DeskState {
  if (!available(prev, action)) return prev
  if (action === 'reset') return { ...initialDesk }
  const state = { ...prev }
  switch (action) {
    case 'more':
      state.audience = Math.min(prev.audience + 3, 8)
      state.notice = 'New invitations sent. ' + state.audience + ' shops can now see the brief. An invitation alone costs no credit.'
      break
    case 'pause':
      state.open = false
      state.notice = 'New unlocks are paused. Earlier contact grants still stand.'
      break
    case 'reopen':
      state.open = true
      state.notice = 'The enquiry is open again. Prior participants keep their access. No new wave has been sent.'
      break
    case 'ask':
      state.question = 'asked'
      state.notice = 'The fourth printer asked whether the artwork is printed on one or both sides. Meera controls whether to share the answer.'
      break
    case 'publish':
      state.question = 'shared'
      state.notice = 'Meera approved a shared detail. All invited suppliers can now see “Single-sided print.”'
      break
    case 'private':
      state.question = 'private'
      state.notice = 'Meera declined to publish an answer. The public brief has no new detail.'
      break
    case 'unlock':
      state.unlocked = true
      state.notice = 'The fourth printer used one illustrative credit and received access. The buyer still has one confirmed usable offer.'
      break
  }
  return state
}

function deskView(state: DeskState) {
  const canSee = state.audience > 3
  return {
    buyerStatus: (state.open ? 'Accepting offers' : 'New access paused') + ' · ' + state.audience + ' invited',
    supplierStatus: state.unlocked ? 'Contact already unlocked · 1 credit used' : !canSee ? 'Waiting for an invitation · 0 credits used' : !state.open ? 'New access paused · 0 credits used' : 'Eligible to unlock · 1 credit',
    brief: !canSee ? 'This shop has not received the buyer’s brief.' : '500 printed pastry boxes · Andheri, Mumbai. Quotes by Tuesday 11:30 am. Delivery by Friday 4 pm. One usable offer confirmed by the buyer at 10:21 am.',
    answer: !canSee ? 'The phone number and specifications are unavailable.' : state.question === 'shared' ? 'Buyer-approved detail: single-sided print.' : state.question === 'asked' ? 'Print question pending buyer approval.' : state.question === 'private' ? 'No public answer to the print question.' : 'Print sides unspecified. A clarification is free.',
    confirmation: 'Buyer confirmed one usable offer at 10:21 am. ' + (state.open ? 'Existing conversations remain available.' : 'No further contact details can be unlocked.'),
    notice: state.notice,
    contact: state.unlocked ? 'Access granted. Previously shared contact details cannot be recalled.' : 'Contact details are hidden.',
  }
}

function bindStudy(root: HTMLElement) {
  let desk = { ...initialDesk }
  const write = (selector: string, value: string) => {
    const element = root.querySelector(selector)
    if (element) element.textContent = value
  }
  function paintDesk() {
    for (const [key, value] of Object.entries(deskView(desk))) write('[data-desk="' + key + '"]', value)
    root.querySelectorAll<HTMLButtonElement>('button[data-act]').forEach(button => {
      const action = button.dataset.act as Action
      button.disabled = !available(desk, action)
    })
  }
  function updateLab() {
    const read = (name: keyof Settings) => Number(root.querySelector<HTMLSelectElement>('[data-set="' + name + '"]')?.value ?? defaultSettings[name])
    const settings: Settings = { wave: read('wave'), quality: read('quality'), deadline: read('deadline'), interval: read('interval') }
    for (const row of simulate(settings)) {
      for (const key of ['success', 'time', 'credits', 'calls', 'callsAfter', 'lateCredits'] as const)
        write('[data-policy="' + row.policy + '"] [data-metric="' + key + '"]', row[key])
    }
    write('[data-lab-status]', 'Updated for ' + settings.deadline + ' minutes, ' + settings.quality + '% usable offers, groups of ' + settings.wave + ', and a ' + settings.interval + '-minute interval.')
  }
  const onClick = (event: Event) => {
    if (!(event.target instanceof Element)) return
    const button = event.target.closest<HTMLButtonElement>('button[data-act]')
    if (button && root.contains(button)) {
      desk = changeDesk(desk, button.dataset.act as Action)
      paintDesk()
      return
    }
    if (event.target.closest('[data-reset-lab]')) {
      for (const key of Object.keys(defaultSettings) as (keyof Settings)[]) {
        const field = root.querySelector<HTMLSelectElement>('[data-set="' + key + '"]')
        if (field) field.value = String(defaultSettings[key])
      }
      updateLab()
    }
    if (event.target.closest('.im-mobile a')) root.querySelector('details.im-mobile')?.removeAttribute('open')
  }
  const onChange = (event: Event) => {
    if (event.target instanceof HTMLSelectElement && event.target.hasAttribute('data-set')) updateLab()
  }
  root.addEventListener('click', onClick)
  root.addEventListener('change', onChange)
  root.dataset.ready = 'true'
  paintDesk()
  return () => {
    root.removeEventListener('click', onClick)
    root.removeEventListener('change', onChange)
    delete root.dataset.ready
  }
}


function ReleaseSlip() {
  return <figure className="im-slip"><figcaption>Buyer’s request <span>Illustrative brief</span></figcaption>
    <p className="im-item">Printed pastry boxes</p>
    <dl><div><dt>Quantity</dt><dd>500 pieces</dd></div><div><dt>Deliver to</dt><dd>Andheri, Mumbai</dd></div><div><dt>Quotes close</dt><dd>Tuesday, 11:30 am</dd></div><div><dt>Boxes due</dt><dd>Friday, 4 pm</dd></div></dl>
    <p className="im-slipfoot"><strong>3 replies</strong><span aria-hidden="true"> / </span><em>1 usable quote</em></p>
  </figure>
}
const actionLabels: Record<Action, string> = { more: 'Invite next group', pause: 'I have enough for now', reopen: 'Reopen enquiry', ask: 'Ask about print sides', publish: 'Share “single-sided”', private: 'Keep answer private', unlock: 'Unlock for 1 credit', reset: 'Start over' }
function DeskButton({ action }: { action: Action }) {
  return <button type="button" data-act={action} disabled={!available(initialDesk, action)}>{actionLabels[action]}</button>
}
function GrantDesk() {
  const view = deskView(initialDesk)
  return <section className="im-tool" aria-labelledby="im-desktitle">
    <div className="im-toolhead"><p className="im-kicker">Interactive prototype</p><h3 id="im-desktitle">Should the fourth printer get access?</h3>
    <p>Play both sides. Invite the next group, ask a question as the printer, then try pausing before or after the unlock.</p></div>
    <div className="im-panes">
      <div className="im-pane"><h4>Meera’s enquiry</h4><p className="im-state" data-desk="buyerStatus">{view.buyerStatus}</p>
        <p>Three replies. One fits the quantity and deadline.</p><p data-desk="confirmation">{view.confirmation}</p>
        <div className="im-controls"><DeskButton action="more"/><DeskButton action="pause"/><DeskButton action="reopen"/></div>
        <p className="im-question">If a print question arrives</p><div className="im-controls"><DeskButton action="publish"/><DeskButton action="private"/></div>
      </div>
      <div className="im-pane"><h4>Fourth printer’s view</h4><p className="im-state" data-desk="supplierStatus">{view.supplierStatus}</p>
        <p data-desk="brief">{view.brief}</p><p data-desk="answer">{view.answer}</p><p className="im-fine" data-desk="contact">{view.contact}</p>
        <div className="im-controls"><DeskButton action="ask"/><DeskButton action="unlock"/></div>
      </div>
    </div>
    <div className="im-status"><p role="status" data-desk="notice">{view.notice}</p><DeskButton action="reset"/></div>
  </section>
}
const fields: { key: keyof Settings; name: string; values: number[]; unit: string }[] = [
  { key: 'deadline', name: 'Time to quote cutoff', values: [20, 35, 60, 90], unit: ' min' },
  { key: 'quality', name: 'Usable quote per unlock', values: [25, 45, 65, 85], unit: '%' },
  { key: 'wave', name: 'Suppliers per wave', values: [2, 3, 4], unit: '' },
  { key: 'interval', name: 'Auto-wave interval', values: [6, 12, 18], unit: ' min' },
]
const metrics = [
  ['success', 'Three usable quotes by cutoff'],
  ['time', 'Median time if successful'],
  ['credits', 'Credits used'],
  ['calls', 'Call attempts'],
  ['callsAfter', 'Calls after third usable quote'],
  ['lateCredits', 'Credits after third usable quote'],
] as const
const startingResults = simulate(defaultSettings)
function PolicyLab() {
  return <section className="im-tool im-lab" aria-labelledby="im-labtitle">
    <div className="im-toolhead"><p className="im-kicker">Policy simulator</p><h3 id="im-labtitle">How long can the buyer afford to wait?</h3>
    <p>Each fictional buyer wants three usable quotes. Try a 20-minute cutoff to see the cost of waiting for a second wave.</p></div>
    <div className="im-fields">{fields.map(field => <label key={field.key}>{field.name}<select data-set={field.key} defaultValue={defaultSettings[field.key]}>
      {field.values.map(value => <option key={value} value={value}>{value}{field.unit}</option>)}</select></label>)}</div>
    <div className="im-results">{startingResults.map(row => <section className="im-result" key={row.policy} data-policy={row.policy} aria-label={row.name}>
      <h4>{row.name}</h4><p className="im-percent" data-metric="success">{row.success}</p><p className="im-numerator">get three usable quotes by cutoff</p>
      <dl>{metrics.slice(1).map(([key, label]) => <div key={key}><dt>{label}</dt><dd data-metric={key}>{row[key]}</dd></div>)}</dl>
    </section>)}</div>
    <div className="im-status"><p data-lab-status="" role="status">Default scenario · 1,200 enquiries per policy. Credit and call counts are averages per enquiry.</p><button type="button" data-reset-lab="">Reset settings</button></div>
    <details className="im-method"><summary>Model assumptions and what the numbers mean</summary>
      <p>Eight equally eligible suppliers per enquiry, with the same draws across policies. Four-at-once and eight-at-once send one group at minute zero. Timed waves release the next group at the selected interval. In buyer-led waves the buyer checks every two intervals and requests more only if still short. Both wave policies stop at eight invitations.</p>
      <p>Each invitee has an independent 80% chance of attempting an unlock. They try 1–6 minutes after invitation. Each valid unlock uses one illustrative credit. The selected quality rate is the chance of a usable offer 4–21 minutes after unlock. Independently, 65% of unlocked suppliers attempt a single call 1–20 minutes later. Delays are uniform. Draws repeat on every reset.</p>
      <p>All policies reject new unlocks at the quote cutoff or six minutes after the third usable quote, whichever comes first. Suppliers who already unlocked can still call. Calls include this short tail beyond the cutoff. “After third” counts events after the third feasible quote actually arrives, including the six minutes before the system learns the buyer has enough. Enquiries that never reach three contribute zero to these two after-target counts.</p>
      <p>The median covers successful enquiries only. A call attempt is a proxy for contact burden. The model does not measure annoyance, closed deals or revenue. It assumes independent sellers, no shared capacity bottlenecks and no ranking advantage. The example does not use observed IndiaMART probabilities or represent its live allocation policy.</p>
    </details>
  </section>
}


const chapterLinks = [["enquiry", "The buyer’s enquiry"], ["evidence", "IndiaMART’s evidence"], ["value", "When another supplier helps"], ["policies", "Four release policies"], ["design", "Buyer and supplier design"], ["lab", "Policy simulator"], ["economics", "Supplier economics"], ["exceptions", "Exceptions and recovery"], ["pilot", "Experiment and launch"], ["decision", "PM decision"]]
function ReadingIndex() {
  return <nav className="im-indexlinks" aria-label="Chapters">{chapterLinks.map(([id,title]) => <a key={id} href={'#'+id}>{title}</a>)}</nav>
}

export default function IndiaMARTBuyLeadCaseStudy() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => { if (root.current) return bindStudy(root.current) }, [])
  return <main className="im-study" id="im-top" ref={root}>
    <style>{styles}</style>
    <div className="im-shell">
      <header className="im-hero"><div>
        <p className="im-hook">The first printer can make the boxes, but wants an order four times the size. The second can deliver three days too late. The third can do the job. Should IndiaMART give a fourth printer the buyer’s number?</p>
        <h1>IndiaMART BuyLeads <em>— how many suppliers should get one buyer’s enquiry?</em></h1>
        <p className="im-meta">Yash Mahadik · Independent marketplace product case study · December 2026</p>
        <nav className="im-shortcuts" aria-label="Reading shortcuts"><a href="#lab">Try the simulator</a><a href="#im-desktitle">Try the prototype</a><a href="#im-summary">TL;DR</a></nav>
      </div><ReleaseSlip/></header>
      <section className="im-summary" id="im-summary"><h2>TL;DR</h2><p>I would test inviting three well-matched suppliers to an ordinary packaging enquiry, then let the buyer pause, ask for more, or authorise another wave before their quote deadline. Suppliers would see current buying intent and could clarify a missing specification before using a credit. IndiaMART has already worked on reducing introductions. The open decision is whether timing and buyer control can preserve enough usable quotes while sparing buyers unwanted calls and suppliers poor uses of a credit. I would choose a simpler four-at-once release if it performed equally well, and offer wider immediate access for genuinely urgent sourcing.</p></section>
      <div className="im-layout"><aside className="im-index"><strong>In this case study</strong><ReadingIndex/></aside>
      <details className="im-mobile"><summary>In this case study</summary><ReadingIndex/></details>
      <article className="im-reader">
      <section id="enquiry" className="im-chapter"><h2>Three replies, one usable quote</h2>
<p>Imagine it’s Tuesday morning. Meera handles purchasing for a small Mumbai bakery. She needs 500 printed pastry boxes delivered to Andheri by Friday at 4 pm. The artwork is ready. Another launch depends on those boxes. She can spend the morning finding a printer or preparing for the launch. She cannot give both jobs her full attention.</p>

<p>The first supplier sounds promising until he asks whether she can take 2,000 pieces. The second will do 500, but the earliest delivery is Monday. The third will do 500 by Friday and quotes ₹22 per box delivered, subject to artwork approval by noon. Meera checks the proof and the tax treatment with the third shop. Both work for her. A dashboard can count three replies. If you’re Meera, you have one decision to make and no second offer to compare it with.</p>

<div className="im-table"><table>
<thead>
<tr>
<th scope="col">Supplier’s reply</th>
<th scope="col">What Meera can do with it</th>
</tr>
</thead>
<tbody>
<tr>
<td data-label="Supplier’s reply">“We start at 2,000 pieces.”</td>
<td data-label="What Meera can do with it">Rule it out. A lower unit price would still leave her storing 1,500 extra boxes.</td>
</tr>
<tr>
<td data-label="Supplier’s reply">“500 is fine. We can deliver on Monday.”</td>
<td data-label="What Meera can do with it">Rule it out for this order. It might be useful for the next one.</td>
</tr>
<tr>
<td data-label="Supplier’s reply">“500 by Friday, ₹22 each delivered, artwork by noon.”</td>
<td data-label="What Meera can do with it">Shortlist it after checking the proof and tax basis. One usable option still leaves little room to compare.</td>
</tr>
</tbody>
</table>
</div>
<p>Now imagine you run the fourth print shop. Your minimum is 300. Your cutter is free on Thursday. You can do the job. Before you spend a credit, which piece of information would change your mind more? Knowing three shops have replied, or knowing Meera still wants a second feasible quote?</p>

<p>This is a fictional buying journey. I chose packaging because a reader can spot a mismatch without specialist training. A minimum quantity, a delivery cutoff and a conditional price give us enough detail to distinguish an actual procurement decision from an exchange of phone numbers.</p>

</section>
<section id="evidence" className="im-chapter"><h2>What IndiaMART already knows</h2>
<p>On IndiaMART a buyer can contact a supplier directly from its catalogue or post a requirement for matching. This study concerns the second path. IndiaMART’s help centre explains that suppliers can inspect a BuyLead and unlock the buyer’s contact details. A credit may be deducted. IndiaMART also documents repeat notifications for unfulfilled requirements and an existing buyer dashboard for editing and deleting posts. A pilot should build on those surfaces. <a href="https://help.indiamart.com/knowledge-base/buy-lead/">BuyLead guide</a> · <a href="https://help.indiamart.com/knowledge-base/buy-lead-vs-enquiry/">Direct enquiries</a> · <a href="https://help.indiamart.com/knowledge-base/how-to-consume-buyleads-in-indiamart/">Credit use</a> · <a href="https://help.indiamart.com/knowledge-base/multiple-notification-for-same-buy-lead/">Repeat alerts</a> · <a href="https://help.indiamart.com/knowledge-base/view-delete-buy-lead/">Buyer controls</a></p>

<p>The most revealing product discussion I found was already happening inside the company. In October 2025, management explained that six or seven introductions had previously yielded roughly three responses. With supplier responsiveness now estimated at 70–80%, it suggested four or five introductions could be enough. The same call connected better matching to richer enquiry details and geography, and acknowledged that improved supplier sentiment had yet to produce a significant movement in churn. Those figures describe management’s experience at the time. They establish neither a universal cap nor the probability of getting a <em>usable quote</em> today. <a href="https://nsearchives.nseindia.com/corporate/INDIAMART_21102025221918_Transcript_Earning_Call.pdf#page=7">IndiaMART earnings call, 17 October 2025, printed pp. 5–6</a></p>

<p>In its FY2025–26 report, IndiaMART again described moderating introductions alongside enriching specifications and improving geographic fit. Management attributed better engagement and conversion to these changes together. Its Verified Business Buyer terms also describe a procurement assistant that can facilitate quotations from several suppliers for eligible buyers. The ability to collect multiple offers is already part of the product landscape. Public sources do not isolate the effect of releasing the next invitation sooner or later. <a href="https://nsearchives.nseindia.com/corporate/INDIAMART_02062026160515_Submission_of_AGM_Notice_and_AR.pdf#page=19">FY2025–26 integrated annual report, chairman’s review</a> · <a href="https://help.indiamart.com/knowledge-base/verified-business-buyer/">Verified Business Buyer terms, §§4–5</a></p>

<p>That changes my brief. I would ask the team for its actual invitation, unlock and reply distributions by category before proposing a new cap. My contribution here is a way to decide <em>when to release the next few invitations</em>, what suppliers should know before spending a credit, and how to change course when the buyer has enough. I had no access to IndiaMART’s internal logs, supplier contracts or buyer interviews. The screens, operating rules and outcomes below are proposed or simulated.</p>

</section>
<section id="value" className="im-chapter"><h2>The point where one more supplier helps</h2>
<p>A BuyLead looks like the same object at 10 am and at 11 am. The quantity and phone number can be identical. At 10, Meera may have no viable printer. At 11, she may already have approved artwork and paid a deposit elsewhere. The contact is accurate at both times. Its commercial value to a printer has changed completely. This is where I would take my Email Lookup case a step further. Checking whether a number works cannot tell you whether this buyer still wants another call.</p>

<p>The fourth supplier can add value in at least three ways. They can be the first to meet the hard constraints, offer a materially different option such as a later artwork cutoff, or provide a fallback if the shortlisted printer loses capacity. A fourth quote identical to three confirmed ones may contribute very little. And a buyer asking for one urgent replacement has a different definition of “enough” from a procurement team required to document three comparable bids.</p>

<p>I would store the buyer’s <em>quote deadline</em> separately from their <em>delivery deadline</em>. For Meera, quotes might be useful only until 11:30 on Tuesday, even though the boxes are due on Friday. A delivery date alone can leave an enquiry looking attractive for days after every useful purchasing decision has been made. I would make the first deadline easy to revise and display both, with unambiguous dates and local times, before an unlock.</p>

<p>For this pilot, a usable offer comes from a distinct supplier, covers the requested item and quantity, can meet the place and date, and provides a price on a basis the buyer can compare. For the bakery, freight, tax treatment, setup charges and the artwork cutoff all matter. A structured form can flag missing terms. Only the buyer can confirm that an exception is acceptable. A supplier might offer an unprinted emergency batch tomorrow and the printed balance on Friday. An automatic rejection would throw away a potentially good solution.</p>

<p>A buyer marking “enough for now” is another event altogether. They might have enough after one quote, want more after three, or have bought elsewhere before replying. I would preserve those distinctions in the product and in the data. Otherwise raising the reply rate is as easy as making it quicker for eight suppliers to say hello.</p>

</section>
<section id="policies" className="im-chapter"><h2>Four ways to release the enquiry</h2>
<div className="im-table"><table>
<thead>
<tr>
<th scope="col">Policy</th>
<th scope="col">Where it helps</th>
<th scope="col">What it costs</th>
</tr>
</thead>
<tbody>
<tr>
<td data-label="Policy">Invite a larger group immediately</td>
<td data-label="Where it helps">Many suppliers can check capacity in parallel. Useful when minutes matter.</td>
<td data-label="What it costs">Once several businesses have unlocked the number, a later pause cannot pull it back.</td>
</tr>
<tr>
<td data-label="Policy">Invite four once</td>
<td data-label="Where it helps">A simple, fast benchmark with a predictable ceiling.</td>
<td data-label="What it costs">An unlucky first draw can leave a willing buyer with one feasible quote and no fallback.</td>
</tr>
<tr>
<td data-label="Policy">Invite in timed waves with buyer control</td>
<td data-label="Where it helps">A buyer can stop future access, ask for more now, or authorise a fallback while busy.</td>
<td data-label="What it costs">The wait between waves can cost a procurement deadline. Each extra rule has to earn its place.</td>
</tr>
<tr>
<td data-label="Policy">Expand only when the buyer asks</td>
<td data-label="Where it helps">Someone with a full inbox or a sensitive brief can control each expansion.</td>
<td data-label="What it costs">An unanswered prompt can strand a perfectly good requirement. This assigns the buyer a coordination job.</td>
</tr>
</tbody>
</table>
</div>
<p>I would start with timed waves for one narrow segment. Offer the brief to three eligible packaging suppliers, let the buyer request more immediately, and offer a plainly labelled automatic fallback at posting. Disclose the next check and the maximum audience. Three is a test setting. Four immediate invitations would be a serious challenger because the simpler policy might work just as well. The existing production policy is the control in the live test, whatever its actual parameters turn out to be.</p>

<p>Use equal-size waves until the agreed audience ceiling or quote deadline. Stop new unlocks the moment the buyer pauses. If the buyer chose manual expansion, wait for a request. If automatic expansion was selected, show when it will happen and allow cancellation. A buyer who has already signalled enough overrides the timer. A buyer who stays silent is recorded as unconfirmed and receives only the fallback they previously authorised. Silence never becomes evidence that three offers were useful.</p>

<p>The two deadlines should govern the timer. If the quote cutoff is near enough that a second group cannot reasonably open the alert, check capacity and quote, offer a larger first release while there is still time. In a live product I would estimate that interval from the category’s response-time distribution. For a buyer wanting three options in twenty minutes, holding five suitable shops in reserve could use up the decision window before the reserve becomes useful.</p>

<p>The difficult case is the buyer who needs three independent bids by lunchtime. Three invitations have little chance of producing three comparable quotes unless almost everyone qualifies and responds quickly. Let that buyer pick wider or immediate distribution up front. For a specialist part with only two plausible manufacturers, waiting between two tiny waves has little upside. Show the two matches and ask before widening the spec or the region. A third irrelevant supplier does nothing for liquidity.</p>

</section>
<section id="design" className="im-chapter"><h2>The buyer and supplier experience</h2>
<p>I would put the buyer’s first decision beside the existing request for quotes. Ask for the essentials first. Give the buyer an editable choice. “Start with three suppliers. Invite more if I’m still looking. Ask me before sharing with more than eight.” Show both the quote cutoff and delivery date in the review step. Eight is the ceiling in this prototype. The buyer can choose manual expansion or a smaller audience. Someone contacting a particular shop from its catalogue stays on their original path.</p>

<p>After posting, the confirmation becomes a useful place to return. Show invitations, replies and buyer-confirmed usable offers as three separate counts. Keep “I have enough for now” and “Invite more” next to the replies, including when the buyer follows a link from a notification. A buyer who pauses can still compare existing quotes, talk to a shortlisted supplier and reopen if the first deal falls through. Explain that people who already received the phone number may still call. Telling Meera that all calls will stop would make a promise no dashboard can keep.</p>

<p>A supplier should see quantity, destination area, quote cutoff, delivery deadline, last buyer-confirmed status and credit cost before choosing to unlock. Display a recent confirmation separately from the posting time. “Buyer still wants offers · confirmed at 10:21” conveys information that “fresh lead” cannot. If the buyer has gone quiet, show “Buyer status unconfirmed” with the last known time. A request can be newly posted and already filled. A two-day-old request can still be open.</p>

<p>I would test whether showing the exact number of usable offers improves decisions or just encourages everyone to avoid a competitive brief. In the pilot, expose the count only when the buyer has confirmed it and agreed to share it. Keep rival identities, price details and private negotiations off the supplier card. Offer a coarser alternative, such as “still comparing,” if high-quality late suppliers systematically withdraw. The aim is to make an informed decision possible in both directions.</p>

<GrantDesk/>

<h3>One question before the credit is spent</h3>

<p>Imagine two printers both need to know whether the design is printed on one side or two. Paying for a phone number to resolve that ambiguity is wasteful for the printer. Answering it on four separate calls is wasteful for Meera. I would let an eligible, invited supplier send one short clarification before unlocking. If Meera approves sharing the answer, attach it to the brief for all eligible invitees, including the next wave. The supplier who asked gets a notification and can decide whether to proceed.</p>

<p>This creates its own failure mode. A “question” could contain a phone number, an unsolicited pitch or a request for proprietary artwork. Offer common specification questions first, group duplicates, rate-limit free text and keep buyer approval explicit. Never distribute artwork, private bids or a buyer’s personal details through the shared answer. A buyer can decline to publish and still speak privately to a chosen supplier. Measure repeat questions avoided <strong>and</strong> the time spent answering prompts. Replacing four calls with eight notifications would be a poor trade.</p>

<h3>Who gets the first three places?</h3>

<p>Start with eligibility. Product capability, minimum order when known, serviceable destination and ability to meet timing matter more than who taps fastest. Unknown capacity is a reason to ask a question. A confirmed minimum of 2,000 for a hard maximum of 500 is a reason to exclude that shop from this brief. For equally plausible suppliers, rotate opportunities and reserve some exposure for eligible businesses with little history. Put a ceiling on how often one business gets first look at similar briefs.</p>

<p>An established shop with ten quick replies may always win a speed-based ranking. The best printer for this order could be a new shop that takes fifteen minutes to check its press schedule. Track usable offers per invitation, exposure per eligible supplier and response time separately. In early research I would show a supplier two anonymised briefs and ask which one they would spend their last credit on, then ask what they would have needed to know to choose the other. That decision reveals much more than asking whether they like a proposed card.</p>

</section>
<section id="lab" className="im-chapter"><h2>Try the release decisions</h2>
<p>The comparison below gives each policy the same eight hypothetical suppliers per enquiry. Change how likely an unlocked supplier is to return a usable quote, the quote deadline, wave size and spacing. The model replays the same 1,200 synthetic enquiries for every policy and setting. Its purpose is to find conditions under which my recommendation loses.</p>

<PolicyLab/>

<p><strong>What the default run says.</strong> At a 60-minute cutoff, eight immediate invitations and three-at-a-time timed waves each get three usable offers for 88.3% of simulated buyers. Waves take 28 minutes among successes versus 17, while cutting average credit use only from 6.43 to 6.19. That modest saving makes a weak case for making everybody wait. At a 20-minute cutoff, the eight-at-once policy reaches the target for 65.7% and the same timed policy for just 7.7%. These are reproducible outputs of the assumptions above, not marketplace estimates.</p>

<p>Read the success rate alongside the time among successful enquiries. A policy can appear fast simply because buyers who never got enough quotes have vanished from its timing statistic.</p>

<p>Next, make usable offers common and give the buyer time. A smaller opening group can now do much of the work. Compare the credits spent and the call attempts after the buyer already has three feasible offers. An immediate release can waste attention while showing very few <em>late unlocks</em>. The suppliers may all have spent their credits before the third quote arrived. Measuring waste only by looking at timestamps on credit deductions would miss those later calls.</p>

<p>Finally, try buyer-only expansion. The model assumes a buyer who checks back less often than an automatic timer. A dedicated procurement officer refreshing the page throughout the morning could outperform that assumption. A bakery operator on the shop floor might behave the other way. The model has no opinion about which person IndiaMART serves most often. Research has to supply that answer.</p>

</section>
<section id="economics" className="im-chapter"><h2>Who pays for a bad introduction?</h2>
<p>IndiaMART’s FY2024–25 report describes subscriptions that include RFQ selection credits alongside other services. It also explains that subscription fees are collected upfront and recognised over the subscription period. A credit consumed is therefore a usage event. Multiplying suppressed unlocks by an invented rupee price would give this proposal a misleading revenue impact. The commercial question is whether suppliers still see enough worthwhile opportunities to renew or upgrade. <a href="https://investor.indiamart.com/files/IndiaMART_Annual_Report_FY_2024-25.pdf#page=52">FY2024–25 annual report, printed pp. 99–100</a></p>

<p>Take an illustrative print shop. Assume a won job contributes ₹2,000 after production and delivery costs. Preparing and following up a quote costs ₹100 in staff time. If this is the last credit in the shop’s allowance, assume its next-best use is worth ₹80 in expected contribution. The opportunity has to clear ₹180, so the shop needs better than a 9% chance of winning to choose this enquiry. At 12%, expected surplus is ₹60. At 5%, it is −₹80. These are invented inputs for one decision. The ₹80 represents another use of the credit, not an IndiaMART price or cost.</p>

<p>That arithmetic changes what should be visible on a lead. “This buyer exists” tells the printer little about its chance of winning. “Your quantity range fits, the artwork is ready and the buyer still wants an offer” can materially change the calculation. The opposite information can be equally valuable. A supplier who voluntarily saves a credit for a better job may consume fewer credits today and have a better reason to keep paying next quarter.</p>

<p>There is a genuine commercial downside. A small supplier paying for access may see fewer leads in the feed while established suppliers keep the first slots. A subscription with unused credits can feel worse even if the average surviving lead is better. Before launch, the commercial owner should check plan entitlements and expected eligible opportunities per supplier. During the pilot, compare the share of suppliers getting no suitable invitations, utilisation by plan, renewal intent and actual renewal at comparable contract dates. Give account managers access to opportunity history and an explanation for a skipped match.</p>

<p>For a decision at renewal, I would model the incremental contribution from retained or upgraded accounts, subtract contribution lost from churn or downgrades, then subtract added support and operating costs. Use a cohort reaching a real renewal date and compare it with a credible control. If packaging buyers are happier but a whole tier of suitable suppliers can no longer find work, the team has redistributed value in a way the business may be unable to sustain.</p>

</section>
<section id="exceptions" className="im-chapter"><h2>What happens when the rule breaks?</h2>
<div className="im-table"><table>
<thead>
<tr>
<th scope="col">What happens</th>
<th scope="col">What the product should do</th>
<th scope="col">What the team should learn</th>
</tr>
</thead>
<tbody>
<tr>
<td data-label="What happens">Nobody unlocks the first wave</td>
<td data-label="What the product should do">In auto mode, invite the next group at the disclosed time. In manual mode, offer “Invite more.” If the pool is exhausted, suggest a specific constraint the buyer could revise.</td>
<td data-label="What the team should learn">Check actual local supply, alert delivery and minimum order mismatches separately.</td>
</tr>
<tr>
<td data-label="What happens">Three suppliers reply with unusable quotes</td>
<td data-label="What the product should do">Keep the usable count open. Offer one-tap reasons such as quantity or deadline mismatch and let the buyer request more.</td>
<td data-label="What the team should learn">Repeated minimum-order failures point to a matching problem that wider release could amplify.</td>
</tr>
<tr>
<td data-label="What happens">A supplier spends a credit as the buyer pauses</td>
<td data-label="What the product should do">Check status, reserve access and record the debit as one consistent operation. Reject a losing unlock without charge or reverse a failed debit exactly once.</td>
<td data-label="What the team should learn">Support needs the ordered pause, grant and debit events to resolve disputes.</td>
</tr>
<tr>
<td data-label="What happens">The buyer already bought over the phone</td>
<td data-label="What the product should do">Put “Bought elsewhere” and “Enough for now” in the same easy-to-find control. Freeze new grants and keep completed conversations available.</td>
<td data-label="What the team should learn">Sample unconfirmed cases to learn how much demand closes outside the platform.</td>
</tr>
<tr>
<td data-label="What happens">The buyer changes 500 boxes to 5,000</td>
<td data-label="What the product should do">Version the brief. Notify existing participants, mark prior offers for reconfirmation and obtain approval before inviting newly eligible suppliers.</td>
<td data-label="What the team should learn">Count a revision once. A changed quantity can entirely reverse the supplier ranking.</td>
</tr>
<tr>
<td data-label="What happens">An alert arrives after close, or a seller retries from two devices</td>
<td data-label="What the product should do">Recheck status at unlock time, show the closure timestamp and deduplicate the supplier’s grant.</td>
<td data-label="What the team should learn">Audit stale alert clicks and duplicate debit attempts. One seller should pay once for the same grant.</td>
</tr>
<tr>
<td data-label="What happens">A paused buyer loses their chosen printer</td>
<td data-label="What the product should do">Let them reopen before the quote deadline or set a new future cutoff. Reuse relevant prior conversations, show what changed and avoid charging the same shop again for existing access.</td>
<td data-label="What the team should learn">Track reopen reasons. A high rate after auto-pauses would expose a bad stopping rule.</td>
</tr>
<tr>
<td data-label="What happens">A seller reports an incorrect or unauthorised contact</td>
<td data-label="What the product should do">Freeze further exposure while operations verifies the report. Restore eligible credits for verified platform errors under the pilot policy and give suppliers a dispute route.</td>
<td data-label="What the team should learn">Separate wrong contact details from a reachable buyer choosing a competitor.</td>
</tr>
<tr>
<td data-label="What happens">Several accounts appear to be the same shop</td>
<td data-label="What the product should do">Review shared business identity before counting independent quotes or granting multiple slots. Provide an appeal for genuinely separate branches.</td>
<td data-label="What the team should learn">Audit both disguised duplicates and mistaken grouping of independent small firms.</td>
</tr>
</tbody>
</table>
</div>
<p>Credit handling deserves one more sentence on the supplier screen. “No new introductions” means exactly that. A fair pre-pause unlock can still lead to a lost job, and a platform mistake should be reversible. IndiaMART already documents a way for suppliers to mark an enquiry irrelevant. The proposed pilot would additionally distinguish a poor match, a stale contact, a duplicate charge and a good opportunity the supplier simply lost. They call for different remedies. <a href="https://help.indiamart.com/knowledge-base/marking-enquiry-irrelevant/">IndiaMART’s supplier feedback flow</a></p>

</section>
<section id="pilot" className="im-chapter"><h2>How I would test it</h2>
<p>Start with a purchasing diary, well before changing distribution. Recruit buyers who bought, buyers who gave up and buyers who never returned to close a requirement. With permission, reconstruct the order of replies, the first offer they could use, when they had enough, and the point at which another call became an interruption. Interview suppliers who unlocked, suppliers who passed and new suppliers who saw very few leads. Ask them to walk through one real decision using redacted evidence. People who converted are the easiest people to find and the least representative sample of failed sourcing.</p>

<p>For the baseline, select Mumbai-region custom-packaging enquiries with a stated quantity and quote cutoff, enough eligible suppliers to form at least two waves, and time to try a fallback. Separately log the count of enquiries excluded for thin supply or urgency. Review current release rules with the marketplace team, particularly any plan, region or category differences. Run the candidate rules in shadow mode first. A shadow run can reveal stale alerts and lost supplier exposure. It cannot tell us how a buyer would have reacted to a call they never received.</p>

<p>The first live comparison would use the actual production policy versus buyer-controlled waves. Give each arm the same confirmation questions and outcome-research effort, so better reporting in the new interface cannot masquerade as better procurement. Stratify by urgency and supply density. Suppliers participate in many enquiries and have finite time. If one treated request changes how they respond to another, simple enquiry-level randomisation can contaminate the result. Map supplier overlap first. Where overlap is high, use comparable market/time blocks, rotate treatment in a random order, allow outstanding waves to clear, and analyse at the assignment level. Keep returning buyers’ consent and active requests consistent across transitions.</p>

<p><strong>Primary outcome.</strong> Before assignment, record how many usable offers the buyer wants and by when. Measure the share of all eligible assigned enquiries where the buyer confirms the target was reached by that time, including deals closed off-platform when a follow-up verifies the timing. Keep buyers who never confirm in the denominator and publish the unknown share separately. Compare bounded estimates treating all unknowns as misses and then as successes, and report follow-up response by arm. A big difference in confirmation rates makes the result fragile. Also report the share who voluntarily stopped below their original target and said they had found a satisfactory supplier. If Meera asked for three but bought happily after one, the primary metric records a miss and the companion measure explains why. Never overwrite her original target after the fact.</p>

<div className="im-table"><table>
<thead>
<tr>
<th scope="col">Guardrail</th>
<th scope="col">Measurement and decision it informs</th>
</tr>
</thead>
<tbody>
<tr>
<td data-label="Guardrail">Buyers left with nothing</td>
<td data-label="Measurement and decision it informs">Share with zero confirmed usable offers by cutoff, plus unknown status. Look separately at urgent and less dense segments.</td>
</tr>
<tr>
<td data-label="Guardrail">Buyer attention</td>
<td data-label="Measurement and decision it informs">Ask whether contact continued after the buyer had enough. Report survey response and in-platform call attempts separately. Private calls are partly invisible.</td>
</tr>
<tr>
<td data-label="Guardrail">Supplier value</td>
<td data-label="Measurement and decision it informs">Confirmed useful conversations per credit, eligibility-adjusted first-wave exposure, and the share of new or smaller suppliers getting no opportunities.</td>
</tr>
<tr>
<td data-label="Guardrail">Commercial health</td>
<td data-label="Measurement and decision it informs">Credit utilisation and disputes now, then renewal and downgrade by plan when eligible. Never assign all subscription revenue to one lead.</td>
</tr>
<tr>
<td data-label="Guardrail">Reliability</td>
<td data-label="Measurement and decision it informs">Post-pause contact grants, duplicate debits, stale notifications, manual reversals and time to resolve. A verified post-pause grant triggers a halt of new pilot grants and an incident review.</td>
</tr>
</tbody>
</table>
</div>
<p>Before opening the test I would agree an acceptable loss in buyer success and the reduction in burden that would justify it. For a concrete decision exercise, imagine a two-percentage-point non-inferiority margin for target-by-deadline success and a desired 15% relative reduction in buyer-reported unwanted contact. Those are candidate thresholds for discussion. Baseline rates, measurement quality and buyer interviews should determine whether they are defensible. Estimate sample size using the baseline and the actual assignment design. Precommit the analysis, the urgent-segment harm rule and how many renewal cohorts are needed. A busy week of lower credit consumption is insufficient evidence.</p>

<h3>Getting the pilot into people’s hands</h3>

<p>The launch surface for buyers would be the existing quote-request confirmation and its ordinary return link. At the point of posting, show how many suppliers can get access and let the buyer pick the fallback. Send one status update when there is a meaningful decision, with quiet hours and notification preferences respected. On the supplier side, show the new brief before the credit confirmation, including the eligibility reason and what changed since the last alert. A silent change to a paying supplier’s feed is a poor way to introduce a fairness experiment.</p>

<p>I would give marketplace operations a daily view of unfilled briefs, exhausted pools and category mismatch reasons. Supplier support gets a basic audit view and credit-reversal authority for verified platform errors. Sales gets the explanation of how a paid plan behaves during the pilot. Research owns the equally sampled off-platform follow-ups. Product and engineering share the rollback decision. Turning waves off restores the previous release rule for new enquiries, while pauses, disclosed audience limits and credit grants on existing ones remain binding.</p>

<p>If the lower confidence bound on buyer success clears the agreed margin, unwanted contact falls meaningfully and supplier access stays healthy, extend to a second comparable category. If average success is steady but urgent requests do worse, narrow eligibility and retain wider release for those buyers. If buyer controls alone deliver the benefit, ship them and retire the timers. If contacts drop because good small suppliers stop participating, roll back distribution and fix exposure before the next trial.</p>

</section>
<section id="decision" className="im-chapter"><h2>My decision</h2>
<p>I would ship a reversible packaging pilot with three invitations up front, a visible quote deadline, buyer-approved fallback waves and an immediate stop on new access. I would put enough engineering into a correct credit ledger before polishing the ranking algorithm. A buyer and a supplier can both forgive an imperfect recommendation. A supplier who sees a debit for an enquiry that was already closed has a concrete reason to distrust the next one.</p>

<p>I would also give the simpler alternative a fair chance. If four immediate invitations plus clear status delivers the same buyer outcome and causes no more unwanted contact, I would choose it. If a fourth shop can solve a constraint the first three cannot, the product should be able to invite it immediately. And when the buyer has enough, a supplier who decides to keep their credit has made a successful product decision too.</p>

<p>Return to Meera at 11:30. I want her to be able to say, “I have two printers who can deliver. I know what each one will charge. I can get on with opening the bakery.” For the shop that came next, success might be equally ordinary. It saw that the order was covered and spent the morning quoting someone who still needed it.</p>

</section>
      <footer><a className="im-back" href="#im-top">Back to the opening ↑</a></footer>
      </article></div>
    </div>
  </main>
}
