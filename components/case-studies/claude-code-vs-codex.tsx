'use client'

// Standalone portfolio component. Mount in a React route with no additional packages.
import { useState } from 'react'

const styles = `.cs{--paper:var(--background,#fdfcf8);--ink:var(--foreground,#262927);--muted:var(--muted-foreground,#565f59);--line:var(--border,#c9cfc5);--accent:#315647;--tint:#ecf1e7;--panel:#f4f5ef;--pass:#24543f;--bad:#8b332d;max-width:1600px;margin:0 auto;background:var(--paper);color:var(--ink);font:1.07rem/1.68 var(--font-sans,Figtree),Arial,sans-serif;overflow-wrap:break-word;color-scheme:light}
.cs *,.cs *::before,.cs *::after{box-sizing:border-box}.cs p{margin:0 0 1em}.cs :is(h1,h2,h3,h4,figure,ol,blockquote,dl,dd){margin:0}.cs h1,.cs h2,.cs .cs-labhead h3{font-family:var(--font-serif,Georgia),serif;font-weight:400;letter-spacing:-.045em;text-wrap:balance}.cs h1{font-size:clamp(2.6rem,5.05vw,4.65rem);line-height:1.05;max-width:22ch}.cs h1 em{display:block;font-weight:400;color:var(--accent);font-size:.78em;margin-top:.12em}.cs h2{font-size:clamp(2rem,3.4vw,3.1rem);line-height:1.13;margin:0 0 1.1rem}.cs h3{font-size:1.24rem;line-height:1.35}.cs h4{font-size:1.05rem;line-height:1.35}.cs a{color:var(--accent);text-decoration:underline;text-underline-offset:.18em}.cs :is(a,button,select,summary):focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.cs .cs-shell{max-width:1350px;margin:auto;padding:0 clamp(17px,4.6vw,72px)}.cs .cs-hero{padding:clamp(27px,5vw,72px) 0 clamp(21px,4vw,54px);display:grid;grid-template-columns:minmax(0,1.6fr) minmax(240px,.72fr);gap:clamp(28px,5vw,80px);align-items:center;border-bottom:1px solid var(--line)}.cs .cs-hook{font:400 clamp(1.13rem,1.6vw,1.4rem)/1.46 var(--font-serif,Georgia),serif;max-width:57ch;margin-bottom:1.05rem}.cs .cs-by{color:var(--muted);font-size:.9rem;margin:1rem 0}.cs .cs-shortcuts{display:flex;flex-wrap:wrap;gap:7px}.cs button,.cs .cs-shortcuts a{font:650 .9rem/1.35 var(--font-sans,Figtree),Arial,sans-serif;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:4px;display:inline-flex;align-items:center;min-height:44px;padding:8px 12px;cursor:pointer;text-decoration:none}.cs .cs-shortcuts a:first-child{background:var(--accent);border-color:var(--accent);color:var(--paper)}.cs button:hover,.cs .cs-shortcuts a:hover{text-decoration:underline}
.cs .cs-cover{padding:clamp(16px,2.3vw,28px);background:var(--tint);border:1px solid var(--line);border-top:4px solid var(--accent);box-shadow:4px 5px 0 var(--panel)}.cs .cs-cover figcaption,.cs .cs-kicker{font-size:.78rem;font-weight:650;color:var(--accent)}.cs .cs-cover-title{font:italic 1.9rem/1.16 var(--font-serif,Georgia),serif;margin:.65rem 0 1rem}.cs .cs-cover dl>div,.cs .cs-card dl>div{display:flex;align-items:baseline;justify-content:space-between;gap:8px;border-top:1px solid var(--line);padding:7px 0}.cs .cs-cover dt{font-size:.94rem}.cs .cs-cover dd{font:1.4rem Georgia,serif}.cs .cs-cover-end{border-top:1px dashed var(--line);padding-top:10px;margin:0;color:var(--muted);font-size:.9rem}
.cs .cs-summary{padding:clamp(22px,3vw,36px) 0;border-bottom:1px solid var(--line)}.cs .cs-summary h2{font-size:1.55rem;margin:0 0 6px}.cs .cs-summary p{max-width:92ch;margin:0}.cs .cs-layout{display:grid;grid-template-columns:minmax(170px,204px) minmax(0,1fr);gap:clamp(24px,4.1vw,66px);align-items:start}.cs .cs-rail{position:sticky;top:18px;padding:24px 0;max-height:calc(100dvh - 35px);overflow:auto;font-size:.94rem}.cs .cs-nav{border-left:1px solid var(--line);display:grid;padding-left:11px;margin-top:8px}.cs .cs-nav a{font-size:.89rem;line-height:1.35;padding:6px 0;color:var(--muted);text-decoration:none}.cs .cs-nav a:hover{color:var(--accent);text-decoration:underline}.cs .cs-mobile{display:none}.cs .cs-reader{max-width:950px;min-width:0}.cs .cs-chapter{padding:clamp(24px,3.1vw,45px) 0 14px;border-bottom:1px solid var(--line);scroll-margin-top:20px}.cs .cs-chapter>p{max-width:77ch}.cs blockquote{border-left:3px solid var(--accent);padding:9px 15px;background:var(--tint);margin:.7rem 0 1rem;max-width:75ch}.cs blockquote p{margin:0}
.cs .cs-table{margin:1.1rem 0 1.5rem}.cs table{border-collapse:collapse;width:100%;text-align:left;font-size:.94rem;line-height:1.5}.cs th,.cs td{padding:11px 12px;vertical-align:top;border-bottom:1px solid var(--line)}.cs th{background:var(--panel)}.cs td:first-child{font-weight:650}.cs .cs-footer{padding:25px 0 50px}
.cs .cs-lab{padding:clamp(14px,2.2vw,26px);background:var(--panel);border:1px solid var(--line);border-radius:6px;margin:1.5rem 0}.cs .cs-labhead h3{font-size:clamp(1.65rem,2.65vw,2.35rem);line-height:1.12;margin:0 0 .55rem}.cs .cs-kicker{margin:0 0 5px}.cs .cs-labhead p:not(.cs-kicker){font-size:.96rem;max-width:69ch}.cs .cs-fields,.cs .cs-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.cs .cs-fields{margin:15px 0}.cs .cs-three,.cs .cs-totals{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.cs .cs-fields label{font-size:.84rem;font-weight:650}.cs select{display:block;width:100%;min-height:44px;margin-top:3px;padding:6px;border:1px solid var(--line);border-radius:4px;background:var(--paper);color:var(--ink);font:500 .95rem var(--font-sans,Figtree),Arial,sans-serif}.cs .cs-totals{margin-bottom:12px}.cs .cs-totals>div,.cs .cs-card{background:var(--paper);border:1px solid var(--line);border-radius:4px;padding:12px;min-width:0}.cs .cs-totals span,.cs .cs-totals strong{display:block}.cs .cs-totals span{font-size:.84rem;color:var(--muted);line-height:1.35}.cs .cs-totals strong,.cs .cs-figure{font:400 2.35rem/1.15 var(--font-serif,Georgia),serif;color:var(--accent)}.cs .cs-figure{margin:8px 0}.cs .cs-figure small{font:500 .9rem var(--font-sans,Figtree),Arial,sans-serif}.cs .cs-card dl>div{font-size:.87rem}.cs .cs-card dd{font-weight:650;text-align:right}.cs .cs-note{font-size:.86rem;color:var(--muted);margin:.8rem 0}.cs .cs-receipt{border:1px dashed var(--line);border-radius:4px;padding:12px;background:var(--paper)}.cs .cs-receipt>div{display:grid;grid-template-columns:1.2fr 1fr auto;gap:8px;border-top:1px solid var(--line);padding-top:5px;margin-top:6px;font-size:.88rem}.cs .cs-status{padding:8px 10px;border-left:3px solid currentColor;margin:.7rem 0;font-size:.94rem;font-weight:650;background:var(--paper)}.cs .cs-pass{color:var(--pass)}.cs .cs-fail{color:var(--bad)}.cs summary{cursor:pointer;color:var(--accent);font-weight:650;min-height:36px}.cs .cs-method{font-size:.92rem;border-top:1px solid var(--line);padding-top:8px;margin:.55rem 0}.cs .cs-rows{padding:0 0 5px 22px}.cs .cs-rows li{padding:4px 0}.cs .cs-rows li span{display:block;font-size:.85rem;color:var(--muted)}
@media(max-width:850px){.cs .cs-layout{display:block}.cs .cs-rail{display:none}.cs .cs-mobile{display:block;padding:12px 0;border-bottom:1px solid var(--line)}.cs .cs-mobile summary{min-height:28px}.cs .cs-hero{grid-template-columns:1.4fr 1fr;gap:20px}}
@media(max-width:650px){.cs{font-size:1rem}.cs .cs-hero{display:block}.cs .cs-cover{margin:22px 0 0;padding:15px}.cs .cs-cover-title{font-size:1.5rem;margin:.4rem 0}.cs .cs-cover dl>div{padding:3px 0}.cs .cs-cover dd{font-size:1.1rem}.cs .cs-table thead{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden}.cs .cs-table :is(table,tbody,tr,td){display:block;width:100%}.cs .cs-table tr{padding:8px 0;border-bottom:1px solid var(--line)}.cs .cs-table td{border:0;padding:3px 0}.cs .cs-table td::before{content:attr(data-label) " · ";font-size:.8rem;color:var(--muted);font-weight:650}.cs .cs-table td:first-child::before{content:none}.cs .cs-cards{grid-template-columns:1fr}.cs .cs-labhead p{margin-bottom:.6rem}}
@media(max-width:470px){.cs .cs-fields,.cs .cs-three{grid-template-columns:1fr}.cs .cs-totals{gap:4px}.cs .cs-totals>div{padding:7px}.cs .cs-totals span{font-size:.76rem}.cs .cs-figure{font-size:1.9rem}.cs .cs-receipt>div{grid-template-columns:1.25fr 1fr auto;font-size:.78rem}}
.dark .cs{--accent:#acd5bb;--tint:#233b32;--panel:#232b26;--pass:#b1dfbb;--bad:#ffb9aa;color-scheme:dark}
@media(prefers-color-scheme:dark){html.cs-auto .cs{--paper:#1c2420;--ink:#eef0ea;--muted:#c3cbc5;--line:#415348;--accent:#acd5bb;--tint:#233b32;--panel:#232b26;--pass:#b1dfbb;--bad:#ffb9aa;color-scheme:dark}}
@media print{.cs .cs-layout{display:block}.cs .cs-rail,.cs .cs-mobile,.cs .cs-shortcuts,.cs .cs-fields,.cs button,.cs .cs-footer{display:none}.cs{font-size:10.5pt}.cs tr,.cs .cs-card,.cs .cs-cover{break-inside:avoid}}
`

type Policy = 'rows' | 'preview' | 'commit'
type EventCase = 'once' | 'retry' | 'overlap' | 'stale' | 'filled'
type ImportRow = { label: string; id: string | null; note: string }
const rows: ImportRow[] = [
  {label:'Asha K.', id:'A', note:'New contact'},
  {label:'Bilal S.', id:'B', note:'New contact'},
  {label:'Asha Kumar', id:'A', note:'Second spelling, same ID'},
  {label:'Chitra R.', id:'C', note:'Already in the workspace'},
  {label:'Dev P.', id:null, note:'No match'},
]
const policies: Record<Policy,string> = { rows:'Charge per matched row', preview:'Charge from the preview', commit:'Charge per committed addition' }
const events: Record<EventCase,string> = { once:'One submission', retry:'Acknowledgement lost, then retry', overlap:'Two overlapping imports', stale:'A colleague added Bilal', filled:'Both new contacts already added' }
type CommitLine = { action:string; added:string[]; debit:number }
function runFixture(policy:Policy, circumstance:EventCase) {
  const matched = rows.flatMap(row=>row.id ? [row.id] : [])
  const snapshot = new Set(['C'])
  const preview = [...new Set(matched)].filter(id=>!snapshot.has(id))
  const committed = new Set(snapshot)
  if(circumstance==='stale' || circumstance==='filled') committed.add('B')
  if(circumstance==='filled') committed.add('A')
  const lines: CommitLine[] = []
  const steps = circumstance==='retry'?['First commit','Same request retried']:circumstance==='overlap'?['Import A commits','Import B commits']:['Import commits']
  for(const action of steps) {
    const added = [...new Set(matched)].filter(id=>!committed.has(id))
    for(const id of added) committed.add(id)
    const debit = policy==='commit'?added.length:policy==='preview'?preview.length:matched.length
    lines.push({action,added,debit})
  }
  const additions=lines.reduce((sum,step)=>sum+step.added.length,0)
  const credits=lines.reduce((sum,step)=>sum+step.debit,0)
  return {preview:preview.length,additions,credits,excess:credits-additions,lines}
}
const designNotes: Record<Policy,string> = {
  rows:'A successful lookup counts even if the same ID was already added or already billed.',
  preview:'Duplicate and existing IDs are excluded at preview. Each submission still bills the saved estimate.',
  commit:'Each committed addition carries one debit. This reference model applies the insert and debit as one state change.'
}
type Staffing = { demand:number; author:number; reviewer:number }
const defaultStaffing:Staffing = { demand:12, author:120, reviewer:60 }
const flowCosts=[
  {name:'Pair on the change', author:12, review:6, compute:8},
  {name:'Delegate a prepared task', author:4, review:15, compute:18},
]
function capacity(input:Staffing, flow:typeof flowCosts[number]) {
  const drafts=Math.min(input.demand,Math.floor(input.author/flow.author))
  const cleared=Math.min(drafts,Math.floor(input.reviewer/flow.review))
  const labour=drafts*flow.author*15 + cleared*flow.review*20
  const cost=labour+drafts*flow.compute
  return {drafts,cleared,queue:drafts-cleared,cost,perCleared:cleared?Math.round(cost/cleared):null}
}

function FixtureLab() {
  const [policy,setPolicy]=useState<Policy>('preview')
  const [event,setEvent]=useState<EventCase>('retry')
  const result=runFixture(policy,event)
  return <section className="cs-lab" aria-labelledby="cs-fixture-heading">
    <div className="cs-labhead"><p className="cs-kicker">Interactive review</p><h3 id="cs-fixture-heading">Would you approve this charge?</h3><p>The same five rows go through three possible policies. All data stays on this page. Select a policy and an event to inspect the resulting ledger.</p></div>
    <details className="cs-method"><summary>Inspect the five uploaded rows</summary><ol className="cs-rows">{rows.map(row=><li key={row.label}><strong>{row.label}</strong><span>{row.id?'Contact '+row.id:'Unmatched'} · {row.note}</span></li>)}</ol></details>
    <div className="cs-fields"><label>Billing implementation<select value={policy} onChange={e=>setPolicy(e.target.value as Policy)}>{(Object.keys(policies) as Policy[]).map(k=><option key={k} value={k}>{policies[k]}</option>)}</select></label>
    <label>What happens at confirmation?<select value={event} onChange={e=>setEvent(e.target.value as EventCase)}>{(Object.keys(events) as EventCase[]).map(k=><option key={k} value={k}>{events[k]}</option>)}</select></label></div>
    <p className="cs-note">{designNotes[policy]}</p>
    <div className="cs-totals"><div><span>Preview estimate</span><strong>{result.preview}</strong></div><div><span>New contacts from these requests</span><strong>{result.additions}</strong></div><div><span>Credits charged</span><strong>{result.credits}</strong></div></div>
    <div className="cs-receipt"><h4>Ledger trace</h4>{result.lines.map(line=><div key={line.action}><span>{line.action}</span><span>{line.added.length?'Added '+line.added.join(', '):'No additions'}</span><b>{line.debit} {line.debit===1?'credit':'credits'}</b></div>)}</div>
    <p className={'cs-status '+(result.excess?'cs-fail':'cs-pass')} role="status">{result.excess?'Reject this case. Overcharged by '+result.excess+' '+(result.excess===1?'credit.':'credits.'):'This case passes. The debit equals the number of new additions.'}</p>
    <p className="cs-note">Author-built policy examples. The overlapping case replays two commits against shared state after identical previews. It does not simulate a database crash or a live agent run.</p><button type="button" onClick={()=>{setPolicy('preview');setEvent('retry')}}>Reset fixture</button>
  </section>
}
const staffingInputs:{key:keyof Staffing;label:string;choices:number[];unit:string}[]=[
  {key:'demand',label:'Ready tasks',choices:[6,12,18],unit:''},
  {key:'author',label:'Author time available',choices:[30,60,120,180],unit:' min'},
  {key:'reviewer',label:'Reviewer time available',choices:[30,60,90,180],unit:' min'},
]
function CapacityLab() {
  const [input,setInput]=useState<Staffing>(defaultStaffing)
  const totals=flowCosts.map(flow=>capacity(input,flow))
  return <section className="cs-lab" aria-labelledby="cs-cap-heading"><div className="cs-labhead"><p className="cs-kicker">Team capacity model</p><h3 id="cs-cap-heading">Who has time to review the work?</h3>
  <p>Change the day's staffing. The approaches describe ways of working with either product. Both draw on separate author and reviewer time budgets.</p></div>
  <div className="cs-fields cs-three">{staffingInputs.map(field=><label key={field.key}>{field.label}<select value={input[field.key]} onChange={e=>{const value=Number(e.target.value);setInput(s=>({...s,[field.key]:value}))}}>{field.choices.map(n=><option key={n} value={n}>{n}{field.unit}</option>)}</select></label>)}</div>
  <div className="cs-cards">{flowCosts.map((flow,i)=><section className="cs-card" key={flow.name}><h4>{flow.name}</h4><p className="cs-figure">{totals[i].cleared}<small> cleared today</small></p>
  <dl>{[['Drafts prepared',totals[i].drafts],['Waiting for review',totals[i].queue],['Spend incurred','₹'+totals[i].cost],['Spend per cleared change',totals[i].perCleared===null?'No completions':'₹'+totals[i].perCleared]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>)}</div>
  <p className="cs-note" role="status">Of {input.demand} ready tasks, pairing clears {totals[0].cleared} and delegation clears {totals[1].cleared}. A cleared draft is assumed to pass its first review.</p>
  <details className="cs-method"><summary>Assumptions and arithmetic</summary><p>Pairing uses 12 author minutes, 6 review minutes and ₹8 of compute per draft. Delegation uses 4 author minutes, 15 review minutes and ₹18 of compute. Author time costs ₹15/minute and reviewer time ₹20/minute. These are invented inputs for both workflows. Whole tasks only. Unstarted tasks cost nothing. All drafted tasks incur author time and compute, including drafts waiting for tomorrow. Each cleared task incurs review time. Divide the spend incurred today by the tasks cleared today.</p></details>
  <button type="button" onClick={()=>setInput({...defaultStaffing})}>Reset staffing</button></section>
}

const indexItems = [["brief", "The import decision"], ["origins", "Product origins"], ["comparison", "Side-by-side comparison"], ["evidence", "Outside evidence"], ["fixture", "Review the import"], ["claude", "Working with Claude Code"], ["codex", "Working with Codex"], ["adoption", "Adoption and pricing"], ["capacity", "Team capacity"], ["hard", "Hard cases"], ["trial", "A fair team trial"], ["roadmap", "What I would build"], ["verdict", "My decision"]]
function Index() {
  return <nav className="cs-nav" aria-label="Case study chapters">{indexItems.map(([id,text])=><a key={id} href={'#'+id}>{text}</a>)}</nav>
}
function Cover() {
  return <figure className="cs-cover"><figcaption>Import review · worked example</figcaption>
  <p className="cs-cover-title">One file. Three counts.</p><dl><div><dt>Rows uploaded</dt><dd>05</dd></div><div><dt>Rows that matched</dt><dd>04</dd></div><div><dt>New distinct contacts</dt><dd>02</dd></div></dl>
  <p className="cs-cover-end">Which number should reach the ledger?</p></figure>
}
export default function ClaudeCodeVsCodexStudy() {
  return <main className="cs" id="cs-top"><style>{styles}</style><div className="cs-shell">
  <header className="cs-hero"><div><p className="cs-hook">Five rows go into a CSV import. Four match. Two people are new. Both coding agents can build the screen. Which one would I trust to ask what the customer should pay?</p>
  <h1>Claude Code vs OpenAI Codex<em>Which coding agent would I trust with a product change?</em></h1>
  <p className="cs-by">Yash Mahadik · Independent product case study · 8 December 2026</p>
  <nav className="cs-shortcuts" aria-label="Reading shortcuts"><a href="#fixture">Review the import</a><a href="#capacity">Test team capacity</a><a href="#cs-tldr">TL;DR</a></nav></div><Cover/></header>
  <section className="cs-summary" id="cs-tldr"><h2>TL;DR</h2><p>I would try Claude Code first when a PM and engineer need to settle a product rule together, and Codex first when a well-defined change can be handed off and reviewed later. Both support local and cloud workflows. The choice turns on the time spent clarifying, checking and recovering the work. A five-row billing exercise shows why a passing demo can hide a double charge. A capacity model shows when parallel drafting creates a review queue. I would choose a team default after a paired trial on its own tickets, using accepted changes and total human effort to judge the result.</p></section>
  <div className="cs-layout"><aside className="cs-rail"><strong>In this case study</strong><Index/></aside><details className="cs-mobile" onClick={e=>{if(e.target instanceof Element&&e.target.closest('a'))e.currentTarget.open=false}}><summary>In this case study</summary><Index/></details>
  <article className="cs-reader"><section className="cs-chapter" id="brief"><h2>Five rows and a billing decision</h2><p>At Saleshandy, I worked on a CSV import flow for Lead Finder. A person uploaded a file, mapped its columns and reviewed what would be imported. The screen had to explain which records matched and what the action would cost. That experience gave me a better question to ask of a coding agent than “Can you build me a CSV uploader?” What would it do when the customer and the code appeared to mean different things by <em>one credit</em>?</p>

<p>Here is a fictional variation on that work. A customer uploads five rows. Asha appears twice under slightly different text but resolves to the same contact ID. Bilal is new. Chitra is already in the workspace. Dev has no match. Four rows match somebody, three distinct people match, and only two people can be added. A developer could write a passing test for any of those numbers by choosing the corresponding definition. The PM still has to decide what the company is selling.</p>

<p>Now imagine two demos. In one, an agent pauses with a question. “If the same person appears twice, do we charge for two successful lookups or one addition?” In the other, a finished branch appears twenty minutes later. The modal looks good, the test suite passes, and a finance reviewer discovers the implementation chose four. Those are hypothetical outcomes. Either product could produce either one. The exercise explains why I would score a well-timed question as progress and sometimes send back a polished patch.</p>

<p>For the rest of this case, the agreed policy is one credit per newly added distinct contact, scoped to the customer workspace. Showing a preview costs nothing. A retry can complete an interrupted request and must not debit again for the same successful addition. This is an invented contract for comparison. It makes no claim about Saleshandy’s implementation, its credit prices or any customer’s data.</p>
</section>
<section className="cs-chapter" id="origins"><h2>How the two products reached the same repository</h2><p>Anthropic introduced Claude Code in February 2025 as a limited research preview. Its early proposition was concrete. A developer could work from the terminal while Claude searched the repository, edited code and ran tests. The place where the developer already had context became the place to try delegation. There was no need to translate the whole project into a chat attachment before discovering whether the agent understood it. <a href="https://www.anthropic.com/news/claude-3-7-sonnet">Anthropic’s launch announcement</a></p>

<p>OpenAI also introduced a terminal tool early. Codex CLI appeared in April 2025. The May cloud agent launch emphasised a different moment. A developer could assign work against a repository, let tasks proceed in separate environments, and come back to inspect the results. In February 2026, the Codex app put parallel threads, worktrees and review into a desktop experience. A worktree is a separate working copy of the same Git repository. Two edits can progress without constantly replacing the files in a developer’s current checkout. <a href="https://openai.com/index/introducing-o3-and-o4-mini/">Codex CLI announcement</a> · <a href="https://openai.com/index/introducing-codex/">Codex cloud launch</a> · <a href="https://openai.com/index/introducing-the-codex-app/">Codex app launch</a></p>

<p>The familiar shorthand, “Claude is the one in the terminal and Codex is the one in the cloud,” fails against both timelines. Anthropic introduced Claude Code on the web in October 2025 and now documents cloud sessions started from several surfaces. Its desktop app supports visual review and isolated Git worktrees. Codex still offers a local CLI alongside cloud environments. OpenAI’s April 2026 update also described a browser inside the app for iterating on frontend work. The interesting difference is what each company made easy to picture first, and which habit a team develops as a result. <a href="https://claude.com/resources/articles/claude-code-on-the-web">Claude Code web launch</a> · <a href="https://support.claude.com/en/articles/12618689-use-claude-code-in-the-cloud">Claude cloud sessions</a> · <a href="https://code.claude.com/docs/en/desktop">Claude desktop</a> · <a href="https://learn.chatgpt.com/docs/codex/cli">Codex CLI</a> · <a href="https://openai.com/index/codex-for-almost-everything/">OpenAI’s April update</a></p>

<p>My reading of those launches is that Claude Code made “work on this with me” a persuasive first experience. Codex made “take this off my desk and bring it back for review” especially easy to explain. A product can acquire users through one habit and retain them through the other. The distinctions below are reasons to choose the <em>first trial</em>. They are hypotheses about fit, not measured differences in coding ability.</p>
</section>
<section className="cs-chapter" id="comparison"><h2>The comparison I would put in front of a team</h2><div className="cs-table"><table>
<thead>
<tr>
<th scope="col">Decision in the workday</th>
<th scope="col">Claude Code</th>
<th scope="col">OpenAI Codex</th>
<th scope="col">What I would inspect</th>
</tr>
</thead>
<tbody>
<tr>
<td data-label="Decision in the workday">Start while the requirement is unclear</td>
<td data-label="Claude Code">Plan mode supports investigation and a proposed change before source edits. A developer can work interactively in the terminal or desktop app.</td>
<td data-label="OpenAI Codex">The CLI supports repository exploration, planning, editing and running local tools.</td>
<td data-label="What I would inspect">Does the agent surface the unanswered billing question before an implementation decision becomes expensive?</td>
</tr>
<tr>
<td data-label="Decision in the workday">Carry a rule into a fresh session</td>
<td data-label="Claude Code">Project rules can live in CLAUDE.md. Supported versions can also read AGENTS.md, depending on configuration.</td>
<td data-label="OpenAI Codex">Codex reads AGENTS.md instructions. Its documented discovery path walks from the project root towards the current working directory.</td>
<td data-label="What I would inspect">Ask a fresh session what the import rule is and where it came from. Then test its behaviour.</td>
</tr>
<tr>
<td data-label="Decision in the workday">Leave work running</td>
<td data-label="Claude Code">Cloud sessions can work against a connected repository and return a branch or pull request for review.</td>
<td data-label="OpenAI Codex">Codex Cloud uses managed environments. The app also supports worktree-based parallel tasks.</td>
<td data-label="What I would inspect">Can the task reproduce the relevant behaviour without the author’s laptop or a missing test dependency?</td>
</tr>
<tr>
<td data-label="Decision in the workday">Review and recover</td>
<td data-label="Claude Code">Desktop offers diff review. Checkpoint rewind can restore tracked edits within its documented scope.</td>
<td data-label="OpenAI Codex">Local review can inspect a diff and report findings. Worktrees keep independent changes separate before integration.</td>
<td data-label="What I would inspect">Can a second person understand what changed, reproduce it and decline the change cleanly?</td>
</tr>
<tr>
<td data-label="Decision in the workday">Bring work into the team’s existing process</td>
<td data-label="Claude Code">GitHub Actions can invoke Claude Code for repository workflows.</td>
<td data-label="OpenAI Codex">Codex supports GitHub pull-request review as well as local review.</td>
<td data-label="What I would inspect">Can the reviewer see the same policy, tests and unresolved questions in the place they already approve work?</td>
</tr>
</tbody>
</table>
</div>
<p>The table describes documented product paths as reviewed on 8 December 2026. Product, model, interface, subscription and administrator settings all affect a session. For project instructions, I would put the substantive policy in one versioned document and load it into both tools. Anthropic even documents importing a shared AGENTS.md from CLAUDE.md when direct loading is unavailable. Two independently maintained copies of a billing rule will eventually produce a misleading comparison. An instruction file is guidance. A database invariant and an independently checked example give that guidance teeth. <a href="https://code.claude.com/docs/en/permission-modes">Claude permissions</a> · <a href="https://code.claude.com/docs/en/memory">Claude project memory</a> · <a href="https://learn.chatgpt.com/docs/agent-configuration/agents-md">Codex project instructions</a> · <a href="https://learn.chatgpt.com/docs/environments/git-worktrees">Codex worktrees</a> · <a href="https://code.claude.com/docs/en/github-actions">Claude GitHub Actions</a> · <a href="https://learn.chatgpt.com/docs/code-review">Codex code review</a></p>

<p>The biggest difference for the buyer can sit outside every cell in this table. A small agency with unrecorded customer rules and a founder who reviews every change has little room for unattended implementation. A platform team with versioned contracts, repeatable fixtures and a staffed review queue can delegate more of the same engineering work. Give them identical products and they may rationally choose different defaults. Entering a procurement meeting with a universal ranking hides the most important input.</p>
</section>
<section className="cs-chapter" id="evidence"><h2>What outside evidence can settle</h2><p>A December 2026 research preprint offers a rare comparison that holds the underlying model fixed while changing the coding-agent software around it. The authors tested Claude Code, Codex and Pi across several benchmarks. In one Terminal-Bench 2.0 comparison with Claude Opus 5.5 in both tools, Claude Code’s mean run cost was 1.2 times Codex’s, with an observed success rate 6.7 percentage points lower. Across the three benchmarks used in the paper’s multiple-comparison analysis, no success-rate difference survived the authors’ correction. A single row cannot establish which native subscription will produce better work for a particular team. It does show why treating “the agent” and “the model” as one thing can obscure meaningful cost differences. <a href="https://arxiv.org/html/2612.05657v1">Pan et al., HarnessTax, Table 2 and §4</a></p>

<p>There is a different kind of evidence in Anthropic’s analysis of roughly 400,000 Claude Code sessions from October 2025 to April 2026. Its researchers found that people generally made more of the planning decisions while Claude made more execution decisions. That is a vendor study of its own sessions, and it does not include a matched population of Codex users. What I take from it is a measurement idea. When an agent appears productive, ask who actually resolved the uncertainty. A product that moves all the hard decisions into a PM’s evening may show impressive completion rates. <a href="https://www.anthropic.com/research/claude-code-expertise">Anthropic’s study of Claude Code usage</a></p>

<p>First-person accounts reveal other friction. In October 2025, developer Peter Steinberger described preferring Codex CLI for his daily work, in part because he felt it inspected more of the codebase before editing. In the same account he described missing parts of Claude Code’s background-task handling. That is one experienced operator reporting a dated setup. I would turn that experience into two test questions. How often does the tool find a second code path without prompting? Can I recover an unattended task when a command never finishes? Both are more actionable than assuming one brand has a fixed personality. <a href="https://steipete.me/posts/just-talk-to-it">Steinberger’s firsthand account</a></p>

<p>This case is a public-source product teardown with two author-built exercises. I did not run the two commercial agents against a private repository or obtain their internal telemetry. I did run the fixture logic used in the first exercise. Its outcomes belong to the displayed billing policies. The later capacity estimates belong to the displayed staffing assumptions. That boundary matters most when the numbers start to look persuasive.</p>
</section>
<section className="cs-chapter" id="fixture"><h2>Try to approve the import</h2><p>Take the reviewer’s seat for a minute. The preview promises two credits. An engineer says the duplicate problem is fixed. Before inspecting the code, decide what should happen if the customer clicks Import, loses the response and presses the button again. The answer sounds obvious until you distinguish a repeated request from two independent imports of the same file.</p>

<div id="cs-fixture-interactive"><FixtureLab/></div>

<p>In the ordinary five-row import, charging every matched row produces four debits for two additions. Deduplicating at preview time fixes that case. It gives the right answer on the screenshot and on a straightforward end-to-end test. Replay the same successful submission using the saved preview and it produces another two debits. The customer now owns two records and has paid for four. Someone could sincerely demonstrate the bug fix in a product review and still be wrong about shipping it.</p>

<p>The stale-preview case is more revealing. Suppose a colleague imports Bilal between preview and confirmation. Only Asha remains new when this request executes. The estimate of two was accurate at preview time. The correct final charge for this request is one. A team needs two pieces of language in the UI. Before submission, say how the estimate is calculated. After submission, report what actually committed and how many credits were used. Keeping the estimate and financial record distinct makes the support conversation much easier.</p>

<p>The exercise represents overlapping submissions as two commits against shared state. A real service has transactions, queues, timeouts and independently failing systems. I would ask engineering to enforce uniqueness at the workspace and contact boundary and to relate each debit to a durable creation event. If the ledger lives elsewhere, store a durable event with the insert and make the downstream debit idempotent. Test a crash between those steps and an acknowledgement lost after both succeed. An attractive five-row demo proves none of those properties by itself.</p>
</section>
<section className="cs-chapter" id="claude"><h2>How I would use Claude Code on this ticket</h2><p>I would start with Claude Code in an existing checkout alongside the engineer who knows the importer. My first request would be deliberately small. “Follow one row from preview to final debit. Show me where the word ‘matched’ changes meaning. Before editing, identify the product decision that would change the implementation.” This gives Plan mode a specific job. A generic request for an implementation plan often returns a perfectly tidy sequence with its most consequential assumption left implicit. <a href="https://code.claude.com/docs/en/common-workflows">Claude Code planning workflows</a></p>

<p>The first useful output would be a map of three locations, each with a reason to look there. I want the preview count the customer sees, the code that creates a contact, and the event that triggers a charge. If the agent can only find the first two, the screen can still be prototyped but the billing fix cannot be declared complete. I would expect it to say where the trace stopped. That gives the PM a concrete person or system to consult, and an honest reason to delay the billing change.</p>

<p>While both people are present, I would change the requirement once. Suppose product initially says “charge for a matched row,” then finance clarifies that credit is consumed only for a new contact actually added. Ask Claude to show which proposed tests and labels now change. An interactive tool earns its place here if the user can correct the meaning once and see that correction carried across the plan, the UI and the tests. Counting conversational turns would score this useful correction as waste.</p>

<p>When the contract is agreed, permit the scoped edits and inspect the diff. I would ask for one five-row example with exact counts and a test covering the lost acknowledgement. If the agent picked the wrong path, Claude’s checkpointing can help rewind tracked file changes and conversation state. Its documentation describes boundaries around changes made only by shell commands. A rewind also cannot uncharge an external customer. I would use fixtures and version control, and keep real billing credentials out of this exercise. <a href="https://code.claude.com/docs/en/checkpointing">Claude checkpoint behaviour</a></p>

<p>There is a failure mode in choosing this workflow. An experienced engineer can quietly guide the agent through every hard decision, then attribute the result to the tool. Someone else tries the same task the next day with half the context and gets a worse outcome. Record which clarifications changed the result and promote the lasting ones into the repository. If the next engineer still needs the original operator to narrate every step, the team has acquired a personal assistant rather than a reusable process.</p>
</section>
<section className="cs-chapter" id="codex"><h2>How I would use Codex on the same ticket</h2><p>For an equivalent head-to-head, Codex gets the same initial brief and the same opportunity to ask a question. For the workflow I would actually choose <em>after</em> the policy is settled, the handoff looks different. I would assign a bounded task in an isolated worktree or prepared cloud environment. The ticket includes the fixture, the policy owner, the permitted scope and the test command. Codex can work while the PM attends another meeting. The cost of getting the initial contract right becomes more important when the operator is away. <a href="https://openai.com/index/introducing-codex/">Codex cloud launch and task evidence</a> · <a href="https://learn.chatgpt.com/docs/environments/modes">Codex environments</a></p>

<p>I would ask for three things on return. First, the smallest diff that connects final debits to successful additions. Second, named checks for the repeat and stale-preview cases, with actual results or a specific missing dependency. Third, one sentence explaining what a user would see on the five-row example. A delivery note that merely says it updated the importer and all tests pass still leaves the reviewer with the hardest reconstruction work.</p>

<p>OpenAI emphasises multiple parallel workstreams. That invitation is particularly tempting here. One task could trace current behaviour, another could draft support copy, and a third could build an independent regression fixture. I would let them run together once they reference the same agreed policy. I would keep the write path and billing semantics under one implementation owner. If two agents separately decide what counts as a charge, isolated worktrees protect files while the product ships two meanings. Their integration conflict may never appear in Git. <a href="https://openai.com/index/introducing-the-codex-app/">Codex app and worktree design</a></p>

<p>On return, the engineer opens the diff and runs the acceptance case from a clean checkout. A Codex review can add another reader and identify potential problems, but an agent reviewing its own assumption can repeat it with great confidence. I would give the reviewer the product rule independently of the implementation summary. Ask it to find an input where the new code contradicts that rule. Then have the accountable human assess the evidence and decide whether to merge. <a href="https://learn.chatgpt.com/docs/code-review">Codex local and pull-request review</a></p>

<p>I would reverse the assignments in a second round. Claude Code should get the prepared cloud task. Codex CLI should get the live discovery conversation. If results follow the task format across both products, the team learned how to organise work. If a difference persists within the same format, it has a reason to investigate the product. Comparing my best Claude pairing session with my worst unattended Codex ticket would mostly measure the instructions I gave them.</p>
</section>
<section className="cs-chapter" id="adoption"><h2>How a developer becomes a team customer</h2><p>Both companies can acquire a coding user from an existing chat relationship. At the US monthly prices reviewed for this case, Claude Pro and ChatGPT Plus were each listed at $20. Anthropic lists Claude Code in Pro and documents shared usage limits across supported Claude surfaces. OpenAI documents Codex access across ChatGPT plans and separate eligibility for cloud work. Thus a free user can try some Codex workflows without gaining every cloud workflow, and a paying user should check what their workspace actually enables. Regional checkout prices, taxes, API billing and off-plan usage make the monthly sticker a poor predictor of cost per completed change. <a href="https://claude.com/pricing">Claude pricing</a> · <a href="https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan">Claude Code plan usage</a> · <a href="https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus">ChatGPT Plus pricing</a> · <a href="https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan">Codex eligibility</a></p>

<p>The activation event I would want for Claude Code is the first time a developer asks a question about their own checkout, gets a trace they can verify, and confidently allows a small edit. An empty terminal with a blinking prompt puts quite a lot of work on a beginner. A useful first-run suggestion would ask the agent to explain one recently changed path and name a test the developer recognises. The reward is specific to that project and is available before the user delegates write access.</p>

<p>For Codex, I would design an equally small return trip. Pick an existing noncritical ticket, hand it off, leave and return to a diff someone else can understand in five minutes. Connecting a repository or starting three tasks is an easy activation metric to inflate. Neither proves that the reviewer can finish. The moment a teammate accepts the first independent handoff is a stronger event. If the environment never installs the test dependencies, the product should tell the team that before celebrating a finished task.</p>

<p>Expansion has a different buyer. A developer asks whether tomorrow’s work will be easier. A VP asks whether a second team can reproduce the gain. Platform engineering asks who owns the environment image. Finance asks whether a second subscription duplicates an existing entitlement. The people answering support tickets ask who can explain a bad change three weeks later. A second seat becomes easier to justify when someone other than the original enthusiast can review and maintain the result.</p>

<p>This is why the long-term advantage I take seriously is the cost of switching a <em>workflow</em>. A repository can carry a product rule, a fixture and a review checklist between tools. A beautifully tuned personal conversation travels poorly. Vendors have an incentive to make their own environment convenient. Buyers have an incentive to keep the acceptance criteria portable. The more portable the criteria, the more each vendor has to continue winning on product quality.</p>
</section>
<section className="cs-chapter" id="capacity"><h2>What actually limits throughput</h2><p>Consider a small team that can prepare twelve tasks in a morning but has one senior engineer available for only an hour of review. Parallel work can bring the last draft forward by hours. It can also turn that engineer’s afternoon into a queue of unfamiliar changes. Financially, these are very different outcomes hiding behind the identical statement “twelve tasks completed.”</p>

<div id="cs-queue-interactive"><CapacityLab/></div>

<p>At the default settings, pairing produces ten drafts that the reviewer can clear. Delegation produces all twelve requested drafts, of which four can be cleared that day. Eight wait. The simulated per-cleared-change costs are ₹308 for pairing and ₹534 for delegation under the displayed labour and compute assumptions. The second figure includes preparation already spent on the eight queued drafts. If those drafts are accepted tomorrow, that cost carries forward and the longer-window comparison changes. This is a day’s capacity model, not a vendor bill.</p>

<p>Now give the author only 30 minutes and the reviewer three hours. Pairing clears two changes. Delegation clears seven. The products did not improve between these examples. The scarce person changed. Before buying a second tool to generate code faster, I would measure time waiting for an author, time waiting for a reviewer, and time waiting for an unanswered product decision. They imply three different investments.</p>

<p>There is a less obvious benefit to parallelism. A reviewer may be able to inspect one contested choice while another task continues on a genuinely independent part of the product. The value depends on boundaries. Writing help copy against a stable contract and fixing an unrelated failing test can be independent. Changing database semantics and building a dashboard that interprets those semantics usually are not. When the work shares an unresolved assumption, running the tasks simultaneously can increase rework faster than it increases output.</p>

<p>For procurement I would track total cost per accepted change over a full cycle. Include marginal tool usage, the actual subscription allocation, setup, author time, reviewer time, rework and defects found later. Separate an existing subscription’s incremental cash cost from its usage opportunity cost. Even if a session creates no new invoice, consuming the team’s remaining allowance before a release can still matter. An early pilot can report these as distinct lines without pretending to know the precise rupee value of every future interruption.</p>
</section>
<section className="cs-chapter" id="hard"><h2>The hard cases that should change the answer</h2><div className="cs-table"><table>
<thead>
<tr>
<th scope="col">Situation</th>
<th scope="col">First workflow I would try</th>
<th scope="col">What would make me switch</th>
</tr>
</thead>
<tbody>
<tr>
<td data-label="Situation">A PM and engineer disagree about what a paid action means</td>
<td data-label="First workflow I would try">Claude Code with the owner present, tracing one example in Plan mode.</td>
<td data-label="What would make me switch">If the checkout already lives in Codex and its local trace resolves the decision just as clearly, stay there.</td>
</tr>
<tr>
<td data-label="Situation">Several independent fixes have reliable tests and an owner who can review tomorrow</td>
<td data-label="First workflow I would try">Codex with separate worktrees or prepared cloud tasks.</td>
<td data-label="What would make me switch">If the Claude cloud environment already reproduces those tests and handoffs are cleaner there, use it.</td>
</tr>
<tr>
<td data-label="Situation">A visual bug occurs only in a developer’s local setup</td>
<td data-label="First workflow I would try">Use the product that can reproduce that setup first. Attach expected behaviour and actual viewport evidence.</td>
<td data-label="What would make me switch">A cloud run earns the work once it reproduces the same browser, data and state.</td>
</tr>
<tr>
<td data-label="Situation">The requested change touches a live customer ledger</td>
<td data-label="First workflow I would try">Use either product to investigate against fixtures and draft a change. A human owner controls live actions.</td>
<td data-label="What would make me switch">Missing transactional evidence blocks release regardless of which tool produced the patch.</td>
</tr>
<tr>
<td data-label="Situation">A non-engineer wants a working portfolio filter this afternoon</td>
<td data-label="First workflow I would try">Start in the tool already available with a preview and a reversible branch. Validate navigation and narrow-screen behaviour.</td>
<td data-label="What would make me switch">Bring in an engineer when the change affects shared data, access rules or an irreversible migration.</td>
</tr>
<tr>
<td data-label="Situation">The repository cannot be copied to an external execution environment</td>
<td data-label="First workflow I would try">Start with an approved in-repository workflow and check the organisation’s model and data policies.</td>
<td data-label="What would make me switch">“Runs locally” describes where tools operate. It alone does not establish where model requests go.</td>
</tr>
</tbody>
</table>
</div>
<p>Permissions are part of the product experience. A PM who merely wants to learn why a button is disabled should have a different starting state from an engineer implementing a migration. Claude Code exposes permission modes. Codex documents sandbox boundaries and approval behaviour. An approval for a local command and authorisation to deploy a business change answer different questions. In the import exercise, production credentials add no evidence about the rule and no value to the proposed test. <a href="https://code.claude.com/docs/en/permission-modes">Claude Code permissions</a> · <a href="https://learn.chatgpt.com/docs/sandboxing?surface=cli">Codex sandbox and approvals</a></p>

<p>The high-value failure state is an incomplete task that explains what is missing. “The preview test passes, but the ledger service was unavailable here” lets a reviewer pick up the right work. A green summary that quietly substitutes a mock for the real invariant can waste an entire release cycle. I would record a well-evidenced block as a distinct outcome, separate from a rejected patch and from an accepted one. Otherwise the incentive is to conceal uncertainty behind more generated tests.</p>
</section>
<section className="cs-chapter" id="trial"><h2>A fair trial before choosing a default</h2><p>I would run a paired pilot on a small, diverse set of the team’s own tickets. Include an ambiguous product change, a reproducible bug, a cross-package change, visual polish, a documentation update and an environment dependency that legitimately blocks progress. Use old tickets only if their answers are absent from the starting snapshot. Define what counts as success before either tool sees the task. Keep the historical solution away from agents and reviewers until independent scoring is complete.</p>

<p>Here is the initial brief I would actually hand to both operators:</p>

<blockquote>
<p>Our CSV preview and final credit count disagree. Trace a five-row import with one repeated contact, one existing contact and one unmatched row. Before editing, show where the two counts come from and identify any missing product decision. After the owner answers, propose the smallest change, demonstrate a retry and a stale preview, and tell the reviewer which behaviour you could not verify.</p>
</blockquote>

<p>I would hold back one independent acceptance example, such as the same contact arriving in two different customer workspaces. Each workspace should be able to add its own contact under this policy. A fix that deduplicates globally could make the first customer’s test pass by preventing the second customer’s valid import. This is ordinary QA coverage with a pre-agreed business rule. It gives a reviewer evidence independent of the agent’s own proposed tests.</p>

<p>Each tool gets a clean copy of the same starting commit, equivalent access to dependencies, the same product brief and identical repository rules. Record the date, app or CLI version, model, reasoning setting, environment, permissions, time cap and spending basis. Native models are a fair product comparison when the team plans to buy the native product. A separate model-controlled experiment answers a different question about the surrounding software. Publish which question the run actually answers.</p>

<p>Randomise the order in which teams try the tools. A person who just solved the retry bug with Claude will give Codex suspiciously precise hints on the second attempt. Separate operators or counterbalance order across tickets, log every substantive hint, and give each arm the same clarification when it asks the same question. Mask vendor identity in the patch review where practical. Also run a human-only reference on a sample. If both agents turn a routine ten-minute edit into a twenty-minute review, picking the better agent still misses the right decision.</p>

<div className="cs-table"><table>
<thead>
<tr>
<th scope="col">Measure</th>
<th scope="col">What I would count</th>
<th scope="col">What it stops us claiming</th>
</tr>
</thead>
<tbody>
<tr>
<td data-label="Measure">End-to-end acceptance</td>
<td data-label="What I would count">Accepted within the time and review budget divided by all assigned tasks, including timeouts and setup failures.</td>
<td data-label="What it stops us claiming">A high success rate achieved by excluding all blocked work.</td>
</tr>
<tr>
<td data-label="Measure">Human effort</td>
<td data-label="What I would count">Active minutes preparing, steering, checking, repairing and reviewing, recorded separately from elapsed wait.</td>
<td data-label="What it stops us claiming">A forty-minute unattended run consumed forty minutes of engineering labour.</td>
</tr>
<tr>
<td data-label="Measure">Product correctness</td>
<td data-label="What I would count">Independent acceptance fixtures, a policy-owner check and a later defect follow-up.</td>
<td data-label="What it stops us claiming">Passing tests written by the same implementation proves the policy was correct.</td>
</tr>
<tr>
<td data-label="Measure">Handoff quality</td>
<td data-label="What I would count">A second reviewer can reproduce the evidence and identify untested portions without the original operator.</td>
<td data-label="What it stops us claiming">A readable summary automatically makes a change maintainable.</td>
</tr>
<tr>
<td data-label="Measure">Recovery</td>
<td data-label="What I would count">Time to diagnose and restore a safe branch or fixture after a seeded, ordinary failure.</td>
<td data-label="What it stops us claiming">A tool’s undo button can reverse effects in another system.</td>
</tr>
<tr>
<td data-label="Measure">Commercial cost</td>
<td data-label="What I would count">Allocated and incremental costs, usage limit interruptions and cost per accepted change for each ticket class.</td>
<td data-label="What it stops us claiming">The cheapest subscription or the shortest patch must be the cheaper workflow.</td>
</tr>
</tbody>
</table>
</div>
<p>For a decision gate I would first require every critical billing fixture to pass and no out-of-scope live action. Then compare reviewer-adjusted time and cost within each task class. Set the minimum improvement worth migrating for before results arrive. For example, a team might require a 15% reduction in median active human time on repeatable tickets, with no increase in serious defects and no deterioration in the worst review queues. That threshold is a proposal. With a small pilot, present individual paired differences and failure narratives. Expand the sample before claiming a general speed advantage.</p>

<p>A result that favours only one person is still useful. Keep that person’s workflow, teach the exact setup to a second operator, then test whether the gain survives. A result that favours both tools equally can be worth even more. It tells the buyer that its portable test suite and clearer product rules account for most of the benefit, allowing it to choose the tool already approved and paid for.</p>
</section>
<section className="cs-chapter" id="roadmap"><h2>What I would build at each company</h2><p>At Anthropic, I would invest in turning a productive pairing session into a clean contract another person can inherit. After the user settles an ambiguity, offer a concise proposed addition to the issue or project documentation. Quote the agreed rule, name the owner, link the changed paths and attach the example that proves the interpretation. The user approves what leaves the conversation. The metric would be how often a fresh teammate completes the next related task without asking the original operator to restate that decision.</p>

<p>At OpenAI, I would invest in the moment a delegated task comes back. At the top of the diff, show the business rule the agent acted on, the concrete evidence that would fail if the rule were wrong, and the important behaviour it could not verify. A queue should let a reviewer prioritise a small billing change ahead of a large cosmetic one even if the cosmetic diff finished first. I would measure time to a confident accept or reject, then check later defect rates so quick rubber-stamping cannot masquerade as an improvement.</p>

<p>Both ideas would be easy to ruin with extra prose. An automatically generated explanation nobody can replay adds reading time. A longer checklist on a one-line copy correction makes the product worse. I would first trial these designs on changes touching money, permissions, shared data or customer-visible state. For a spelling correction, a one-line diff is often all the evidence a reviewer needs.</p>
</section>
<section className="cs-chapter" id="verdict"><h2>My choice</h2><p>For the five-row import <strong>as first presented</strong>, I would start with Claude Code and the engineer who owns billing. The unanswered question can be settled cheaply while the right people are in the room, and its planning and rewind workflows suit that kind of exploration. For a backlog of <strong>independent changes with the policy already agreed</strong>, I would start with Codex, give each task a clean workspace, and reserve review time before assigning the batch. These are choices of first workflow, open to reversal by the paired trial.</p>

<p>If I had budget for just one, I would start with the already-entitled product that can reproduce my team’s hardest common task. For a PM in an existing ChatGPT workflow with an eligible, working Codex environment, that makes Codex my first pilot. A team already using Claude with a well-maintained project setup has an equally defensible reason to begin there. I would buy the second seat when it demonstrably solves work the first leaves expensive, slow or difficult to verify.</p>

<p>My buying test comes back to the person who uploaded the file. They saw five rows and expected two credits. If a colleague adds Bilal before they confirm, they deserve to be charged one. If the response is lost, pressing the button again should cost them nothing more. The agent worth keeping is the one that helps the team notice those ordinary moments, agree what should happen, and show a reviewer that it actually does.</p>
</section><footer className="cs-footer"><a href="#cs-top">Back to the opening ↑</a></footer></article></div></div></main>
}
