'use client'

// Standalone portfolio component. Mount in a React route with no additional packages.
import { useState } from 'react'

const styles = `.lj{--paper:var(--background,#fdfcf8);--ink:var(--foreground,#1f292e);--muted:var(--muted-foreground,#525d64);--line:var(--border,#ccd5d8);--blue:#204f74;--pale:#eaf1f4;--panel:#f4f6f5;--note:#f6edcf;max-width:1600px;margin:0 auto;background:var(--paper);color:var(--ink);font:1.07rem/1.69 var(--font-sans,Figtree),Arial,sans-serif;overflow-wrap:break-word;color-scheme:light}
.lj *,.lj *::before,.lj *::after{box-sizing:border-box}.lj p{margin:0 0 1em}.lj h1,.lj h2,.lj h3,.lj h4,.lj figure,.lj ol,.lj blockquote{margin:0}.lj h1,.lj h2,.lj .lj-labhead h3{font-family:var(--font-serif,Georgia),serif;font-weight:400;letter-spacing:-.043em;text-wrap:balance}.lj h1{font-size:clamp(2.6rem,5.4vw,5.15rem);line-height:1.04;max-width:19ch}.lj h1 em{font-weight:400;color:var(--blue)}.lj h2{font-size:clamp(2rem,3.6vw,3.15rem);line-height:1.13;margin:0 0 1.1rem}.lj h3{font-size:1.24rem;line-height:1.35;margin:1.6rem 0 .65rem}.lj h4{font:650 1.06rem/1.35 var(--font-sans,Figtree),Arial,sans-serif}.lj a{color:var(--blue);text-decoration:underline;text-underline-offset:.2em}.lj :is(a,button,select,input,summary):focus-visible{outline:3px solid var(--blue);outline-offset:3px}
.lj .lj-shell{max-width:1370px;margin:0 auto;padding:0 clamp(17px,4.7vw,76px)}.lj .lj-hero{padding:clamp(28px,5vw,78px) 0 clamp(24px,4vw,58px);display:grid;grid-template-columns:minmax(0,1.52fr) minmax(258px,.82fr);column-gap:clamp(23px,5.8vw,84px);align-items:center;border-bottom:1px solid var(--line)}.lj .lj-hook{font:400 clamp(1.14rem,1.5vw,1.4rem)/1.48 var(--font-serif,Georgia),serif;max-width:52ch;margin-bottom:1.15rem}.lj .lj-by{color:var(--muted);font-size:.92rem;margin:1.1rem 0}.lj .lj-shortcuts,.lj .lj-actions{display:flex;flex-wrap:wrap;gap:8px}.lj button,.lj .lj-shortcuts a{font:650 .9rem/1.35 var(--font-sans,Figtree),Arial,sans-serif;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:5px;display:inline-flex;align-items:center;min-height:44px;padding:8px 13px;cursor:pointer;text-decoration:none}.lj .lj-shortcuts a:first-child{background:var(--blue);border-color:var(--blue);color:var(--paper)}.lj .lj-shortcuts a:hover,.lj button:hover{text-decoration:underline}
.lj .lj-cover{padding:clamp(16px,2.4vw,30px);background:var(--pale);border:1px solid var(--line);border-top:4px solid var(--blue);box-shadow:4px 5px 0 var(--panel)}.lj .lj-cover figcaption,.lj .lj-clock figcaption{font:600 .88rem/1.4 var(--font-sans,Figtree),Arial,sans-serif;color:var(--blue)}.lj .lj-cover .lj-cover-title{font:italic 1.85rem/1.14 var(--font-serif,Georgia),serif;margin:10px 0 16px}.lj .lj-cover dl,.lj .lj-cover dd{margin:0}.lj .lj-cover dl>div{border-top:1px solid var(--line);padding:10px 0}.lj .lj-cover dt{font-size:.77rem;color:var(--muted);font-weight:600}.lj .lj-cover dd{font-weight:650}.lj .lj-cover small{font-weight:400;color:var(--muted);display:block}.lj .lj-cover .lj-cover-end{font-size:.86rem;color:var(--blue);border-top:1px solid var(--line);padding-top:10px;margin:0}
.lj .lj-summary{padding:clamp(21px,3vw,36px) 0;border-bottom:1px solid var(--line)}.lj .lj-summary h2{font-size:1.5rem;margin:0 0 5px}.lj .lj-summary p{max-width:94ch;margin:0}.lj .lj-layout{display:grid;grid-template-columns:minmax(170px,215px) minmax(0,1fr);gap:clamp(24px,4.3vw,66px);align-items:start}.lj .lj-rail{position:sticky;top:20px;padding:26px 0;max-height:calc(100dvh - 40px);overflow:auto;font-size:.94rem}.lj .lj-nav{display:grid;border-left:1px solid var(--line);margin-top:9px;padding-left:12px}.lj .lj-nav a{font-size:.89rem;color:var(--muted);text-decoration:none;padding:6px 0;line-height:1.32}.lj .lj-nav a:hover{color:var(--blue);text-decoration:underline}.lj .lj-mobile{display:none}.lj .lj-reader{min-width:0;max-width:950px}.lj .lj-chapter{padding:clamp(24px,3.5vw,48px) 0 14px;border-bottom:1px solid var(--line);scroll-margin-top:18px}.lj .lj-chapter>p{max-width:77ch}.lj .lj-table{margin:1.15rem 0 1.6rem}.lj table{border-collapse:collapse;width:100%;text-align:left;font-size:.94rem;line-height:1.5}.lj th,.lj td{padding:11px 12px;vertical-align:top;border-bottom:1px solid var(--line)}.lj th{background:var(--panel)}.lj td:first-child{font-weight:620}.lj .lj-footer{padding:26px 0 48px}
.lj .lj-lab,.lj .lj-clock{padding:clamp(14px,2vw,26px);background:var(--panel);border:1px solid var(--line);border-radius:7px;margin:1.5rem 0}.lj .lj-labhead h3{font-size:clamp(1.65rem,2.5vw,2.35rem);line-height:1.12;margin:0 0 .55rem}.lj .lj-kicker{font-size:.76rem;font-weight:700;color:var(--blue);margin:0 0 7px}.lj .lj-labhead p:not(.lj-kicker){font-size:.98rem;max-width:70ch}.lj .lj-fields,.lj .lj-panels{display:grid;grid-template-columns:1fr 1fr;gap:10px}.lj .lj-fields{margin:16px 0}.lj .lj-fields label,.lj .lj-slider{display:block;font-size:.86rem;font-weight:650}.lj select{display:block;width:100%;min-width:0;min-height:44px;margin:3px 0 0;padding:7px;border:1px solid var(--line);border-radius:4px;background:var(--paper);color:var(--ink);font:500 .95rem var(--font-sans,Figtree),Arial,sans-serif}.lj .lj-message{color:var(--blue);font-size:.9rem}.lj .lj-panel{min-width:0;background:var(--paper);border:1px solid var(--line);border-radius:5px;padding:14px}.lj .lj-panel .lj-fine,.lj .lj-fine{font-size:.83rem;color:var(--muted)}.lj .lj-panel ol{padding:0 0 0 1.45rem}.lj .lj-job{padding:11px 0 10px 3px;border-top:1px solid var(--line);font-size:.96rem;line-height:1.4}.lj .lj-job::marker{color:var(--blue);font-weight:650}.lj .lj-job span,.lj .lj-job strong{display:block}.lj .lj-job .lj-when{font-size:.84rem;color:var(--blue);margin:3px 0}.lj .lj-job .lj-reason{font-size:.83rem;color:var(--muted);margin-top:5px}.lj .lj-actions{margin-top:12px}.lj .lj-method{border-top:1px solid var(--line);padding-top:9px;margin-top:13px;font-size:.91rem}.lj summary{cursor:pointer;color:var(--blue);min-height:38px;font-weight:650}.lj .lj-method p{margin:5px 0 0}.lj .lj-slider{max-width:510px}.lj .lj-slider strong{color:var(--blue);margin-left:5px}.lj input[type="range"]{display:block;width:100%;min-height:38px;accent-color:var(--blue)}.lj .lj-scores{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0}.lj .lj-scores>div{border:1px solid var(--line);background:var(--paper);padding:11px;border-radius:4px}.lj .lj-scores span,.lj .lj-scores strong{display:block}.lj .lj-scores span{font-size:.8rem;color:var(--muted)}.lj .lj-scores strong{font:400 clamp(1.45rem,2.7vw,2.25rem)/1.2 var(--font-serif,Georgia),serif;color:var(--blue);font-variant-numeric:tabular-nums}
.lj .lj-clock ol{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;list-style:none;padding:0;margin:15px 0}.lj .lj-clock li{border-top:2px solid var(--blue);padding-top:9px}.lj .lj-clock li>*{display:block}.lj .lj-clock time{font-size:.85rem;color:var(--blue);font-weight:650}.lj .lj-clock li span,.lj .lj-clock p{font-size:.9rem}.lj .lj-clock p{margin:0}.lj .lj-note{color:var(--muted);font-size:.9rem}
@media(max-width:850px){.lj .lj-layout{display:block}.lj .lj-rail{display:none}.lj .lj-mobile{display:block;padding:12px 0;border-bottom:1px solid var(--line)}.lj .lj-mobile summary{min-height:28px}.lj .lj-hero{gap:22px;grid-template-columns:1.4fr 1fr}}
@media(max-width:650px){.lj{font-size:1rem}.lj .lj-hero{display:block}.lj .lj-cover{margin-top:22px;padding:15px}.lj .lj-cover .lj-cover-title{font-size:1.5rem;margin:7px 0 9px}.lj .lj-cover dl{display:grid;grid-template-columns:1fr 1fr;gap:10px}.lj .lj-cover small{line-height:1.4}.lj .lj-table thead{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}.lj .lj-table :is(table,tbody,tr,td){display:block;width:100%}.lj .lj-table tr{padding:8px 0;border-bottom:1px solid var(--line)}.lj .lj-table td{border:0;padding:3px 0}.lj .lj-table td::before{content:attr(data-label) " · ";font-size:.8rem;color:var(--muted);font-weight:600}.lj .lj-table td:first-child::before{content:none}.lj .lj-panels{grid-template-columns:1fr}.lj .lj-clock ol{grid-template-columns:1fr;gap:6px}.lj .lj-clock li{border-top:0;border-left:2px solid var(--blue);padding:0 0 2px 10px}}
@media(max-width:430px){.lj .lj-fields{grid-template-columns:1fr}.lj .lj-cover dl{display:block}.lj .lj-scores{gap:4px}.lj .lj-scores>div{padding:7px}.lj .lj-scores strong{font-size:1.35rem}.lj .lj-shortcuts{gap:6px}}
.dark .lj{--blue:#a6cfee;--pale:#213341;--panel:#212a2d;color-scheme:dark}
@media(prefers-color-scheme:dark){html.lj-auto .lj{--paper:#192024;--ink:#f1f2eb;--muted:#bac6c9;--line:#3e5056;--blue:#a6cfee;--pale:#213341;--panel:#212a2d;color-scheme:dark}}
@media print{.lj .lj-layout{display:block}.lj .lj-rail,.lj .lj-mobile,.lj .lj-shortcuts,.lj .lj-actions,.lj .lj-fields,.lj button,.lj .lj-footer{display:none}.lj{font-size:10.5pt}.lj .lj-clock,.lj .lj-cover,.lj tr{break-inside:avoid}}
`

type Intent = 'monitor' | 'explore'
type WindowChoice = 'day' | 'week' | 'published' | 'indexed'
type SearchInputs = { intent: Intent; window: WindowChoice; titles: 'related' | 'exact'; place: 'both' | 'mumbai' | 'remote'; all: boolean }
type Job = { id: string; org: string; title: string; family: Intent; place: 'mumbai' | 'remote' | 'us' | 'pune'; published: number; indexed: number; fit: number; reason: string; repost?: number; closed?: boolean }
const nowMinute = 13 * 60
const checkMinute = 9 * 60
const startInputs: SearchInputs = { intent: 'monitor', window: 'day', titles: 'related', place: 'both', all: false }
const originalTitle: Record<Intent,string> = { monitor: 'Product Manager', explore: 'Developer Advocate' }
const places = { mumbai: 'Mumbai office', remote: 'Remote in India', us: 'Remote in US only', pune: 'Pune office' }
const roleData: Job[] = [
  {id:'loom', org:'Harbour Loom', title:'Product Manager', family:'monitor', place:'mumbai', published:390, indexed:394, fit:96, reason:'Strong overlap with product ownership and the previous title.'},
  {id:'basin', org:'Basin Works', title:'Product Owner', family:'monitor', place:'remote', published:-180, indexed:-173, fit:92, reason:'Backlog ownership and B2B release planning align closely.'},
  {id:'creek', org:'Creek Paper', title:'Product Analyst', family:'monitor', place:'mumbai', published:520, indexed:640, fit:89, reason:'Product analytics and experimentation match the work requested.'},
  {id:'monsoon', org:'Monsoon Ledger', title:'Product Operations Associate', family:'monitor', place:'mumbai', published:740, indexed:744, fit:78, reason:'An adjacent role coordinating product launches and feedback.'},
  {id:'rail', org:'Railbird Studio', title:'Product Manager', family:'monitor', place:'remote', published:655, indexed:659, fit:84, reason:'The title matches, with a different customer segment.'},
  {id:'quay', org:'Quay Instruments', title:'Product Manager', family:'monitor', place:'mumbai', published:-6400, indexed:-6390, repost:760, fit:95, reason:'Strong level and title match. The same opening was reposted.'},
  {id:'atlas', org:'Atlas Grove', title:'Product Manager', family:'monitor', place:'us', published:770, indexed:774, fit:99, reason:'Its remote policy requires US residence.'},
  {id:'ridge', org:'Ridge Ware', title:'Product Owner', family:'monitor', place:'pune', published:765, indexed:768, fit:94, reason:'The employer requires attendance in Pune.'},
  {id:'closed', org:'Estuary Tools', title:'Product Manager', family:'monitor', place:'mumbai', published:772, indexed:775, fit:97, closed:true, reason:'The employer has closed applications.'},
  {id:'forge', org:'Copper Forge', title:'Developer Educator', family:'explore', place:'remote', published:-3370, indexed:-3362, fit:97, reason:'Designs workshops and teaches developers to adopt APIs.'},
  {id:'basalt', org:'Basalt Systems', title:'Developer Advocate', family:'explore', place:'mumbai', published:670, indexed:672, fit:88, reason:'The exact title includes outreach, demos and community work.'},
  {id:'signal', org:'Signal Orchard', title:'Solutions Engineer', family:'explore', place:'remote', published:750, indexed:752, fit:74, reason:'Helps engineers onboard, with a larger sales component.'},
  {id:'sail', org:'Sail Thread', title:'Developer Advocate', family:'explore', place:'remote', published:-1450, indexed:-1448, fit:91, reason:'Hands-on SDK guides make this a strong teaching role.'},
  {id:'atlasdev', org:'Atlas Grove', title:'Developer Educator', family:'explore', place:'us', published:763, indexed:767, fit:98, reason:'The remote policy requires US residence.'},
]
function matchingJobs(input: SearchInputs): Job[] {
  const exact = originalTitle[input.intent]
  return roleData.filter(job => {
    if (job.closed || job.family !== input.intent || job.indexed > nowMinute) return false
    if (job.place !== 'remote' && job.place !== 'mumbai') return false
    if (input.place !== 'both' && input.place !== job.place) return false
    if (input.titles === 'exact' && job.title !== exact) return false
    if (input.window === 'indexed') return job.indexed > checkMinute
    if (input.window === 'published') return job.published > checkMinute
    return job.published >= nowMinute - (input.window === 'week' ? 7 : 1) * 1440
  })
}
function sortedJobs(input: SearchInputs, order: 'best' | 'new'): Job[] {
  return matchingJobs(input).sort((a,b) => (order === 'best' ? b.fit - a.fit : 0) || b.published - a.published || a.id.localeCompare(b.id))
}
function timestamp(minute: number) {
  const date = Math.floor(minute / 1440)
  const local = minute - date * 1440
  const hour = Math.floor(local / 60)
  return (8 + date) + ' Dec, ' + (hour % 12 || 12) + ':' + String(local % 60).padStart(2,'0') + (hour < 12 ? ' am' : ' pm')
}
function mixReadout(explorers: number) {
  const monitors = 100 - explorers
  const classic = 68 * explorers + 82 * monitors
  const newFlow = 73 * explorers + 68 * monitors
  const diff = newFlow - classic
  const oneDecimal = (hundredths:number) => (Math.round(Math.abs(hundredths) / 10) / 10).toFixed(1)
  return { classic: oneDecimal(classic)+'%', newFlow: oneDecimal(newFlow)+'%', delta: (diff>0?'+':diff<0?'-':'') + oneDecimal(diff)+' pp', direction: diff > 0 ? 'rises' : diff < 0 ? 'falls' : 'stays level' }
}

function JobResult({job, order}:{job:Job; order:'best'|'new'}) {
  return <li className="lj-job"><strong>{job.title}</strong><span>{job.org} · {places[job.place]}</span>
    <span className="lj-when">Posted {timestamp(job.published)} IST</span>
    {job.repost !== undefined && <span className="lj-fine">Reposted {timestamp(job.repost)} IST</span>}
    {job.id === 'creek' && <span className="lj-fine">First searchable {timestamp(job.indexed)} IST</span>}
    {order === 'best' && <span className="lj-reason">{job.reason}</span>}
  </li>
}
function SearchLab() {
  const [input, setInput] = useState<SearchInputs>(startInputs)
  function patch<K extends keyof SearchInputs>(key:K, value:SearchInputs[K]) {
    setInput(current=>({...current,[key]:value,all:false}))
  }
  function changeIntent(intent:Intent) {
    setInput({...startInputs,intent,window:intent==='explore'?'week':'day'})
  }
  const matches = matchingJobs(input)
  const top = sortedJobs(input,'new')[0]
  return <section className="lj-lab" aria-label="Job search comparison">
    <div className="lj-labhead"><p className="lj-kicker">Interactive comparison</p><h3>Who gets the first screen?</h3><p>Both columns use one inventory of 14 invented listings. Search time is fixed at 1 pm IST. The previous check was at 9 am.</p></div>
    <div className="lj-fields">
      <label>Search task<select value={input.intent} onChange={e=>changeIntent(e.target.value as Intent)}><option value="monitor">Lunch check for product roles</option><option value="explore">Explore work teaching developers</option></select></label>
      <label>Time window<select value={input.window} onChange={e=>patch('window',e.target.value as WindowChoice)}><option value="day">Past 24 hours</option><option value="week">Past 7 days</option><option value="published">Published after 9 am</option><option value="indexed">Became searchable after 9 am</option></select></label>
      <label>Title matching<select value={input.titles} onChange={e=>patch('titles',e.target.value as SearchInputs['titles'])}><option value="related">Include related work</option><option value="exact">Exact: {originalTitle[input.intent]}</option></select></label>
      <label>Work location<select value={input.place} onChange={e=>patch('place',e.target.value as SearchInputs['place'])}><option value="both">Mumbai office or remote in India</option><option value="mumbai">Mumbai office only</option><option value="remote">Remote in India only</option></select></label>
    </div>
    <p className="lj-message" role="status">{matches.length} qualifying {matches.length===1?'opening':'openings'}. {top?'Newest qualifying employer: '+top.org+'.':'Try a wider time window or include related titles.'}</p>
    <div className="lj-panels">{(['best','new'] as const).map(order=>{
      const jobs=sortedJobs(input,order)
      return <div key={order} className="lj-panel"><h4>{order==='best'?'Best match':'Newest first'}</h4>
        <p className="lj-fine">{order==='best'?'Illustrative fit to the task':'Original posting date, descending'}</p>
        {jobs.length ? <ol>{jobs.slice(0,input.all?jobs.length:3).map(job=><JobResult key={job.id} job={job} order={order}/>)}</ol> : <p className="lj-empty">No qualifying openings in this window.</p>}
      </div>
    })}</div>
    <div className="lj-actions">{matches.length>3&&<button type="button" onClick={()=>setInput(state=>({...state,all:!state.all}))}>{input.all?'Show first three':'Show all '+matches.length+' in each list'}</button>}<button type="button" onClick={()=>setInput({...startInputs})}>Reset comparison</button></div>
    <details className="lj-method"><summary>How the comparison works</summary><p>The exercise assigns each opening a role family, original posting time, first searchable time, location policy and an editorial fit score. Closed and location-ineligible jobs are excluded first. “Include related work” uses the assigned family. “Exact” matches the title shown. Best match sorts the survivors by score, Newest first by original time, with stable job IDs breaking ties. There is no model call, personal data or live inventory.</p></details>
  </section>
}
function CohortLab() {
  const [share,setShare]=useState(80)
  const result=mixReadout(share)
  return <section className="lj-lab" aria-label="Experiment segmentation calculator">
    <div className="lj-labhead"><p className="lj-kicker">Decision exercise</p><h3>Can a winning average hide a failing search?</h3><p>Assume broad discovery success goes from 68% to 73%, and monitoring success from 82% to 68%. Hold those rates fixed and change who shows up.</p></div>
    <label className="lj-slider">Share of sessions spent exploring <strong>{share}%</strong><input type="range" min="0" max="100" step="1" value={share} onChange={e=>setShare(Number(e.target.value))}/></label>
    <div className="lj-scores" aria-live="polite" aria-atomic="true"><div><span>Original experience</span><strong>{result.classic}</strong></div><div><span>Replacement</span><strong>{result.newFlow}</strong></div><div><span>Overall change</span><strong>{result.delta}</strong></div></div>
    <p className="lj-fine">At this mix, overall task success {result.direction}. Monitoring success still falls 14 percentage points. All rates are hypothetical. “pp” means percentage points.</p>
    <button type="button" onClick={()=>setShare(80)}>Reset to 80% explorers</button>
  </section>
}
function Timeline() {
  return <figure className="lj-clock"><figcaption>One opening, three moments in Mumbai</figcaption>
    <ol><li><time>8:40 am</time><strong>Published</strong><span>The employer makes the vacancy public.</span></li><li><time>9:00 am</time><strong>You finish checking</strong><span>The vacancy was absent from that snapshot.</span></li><li><time>10:40 am</time><strong>First searchable</strong><span>The vacancy is available on your return.</span></li></ol>
    <p>At 1 pm, the opening is older than the checkpoint and new to the search.</p>
  </figure>
}

const indexItems = [["second-search", "The second search"], ["change", "What changed"], ["defence", "The case for retiring classic"], ["promises", "Four search promises"], ["lab", "Compare the same listings"], ["design", "The proposed design"], ["clocks", "Which timestamp counts?"], ["retrieval", "Retrieval and ordering"], ["marketplace", "Employer incentives"], ["experiment", "The experiment"], ["rollout", "Migration and rollback"], ["decision", "My decision"]]
function Index() {
  return <nav className="lj-nav" aria-label="Case study chapters">{indexItems.map(([id,text])=><a key={id} href={'#'+id}>{text}</a>)}</nav>
}
function Cover() {
  return <figure className="lj-cover"><figcaption>Illustrative Mumbai job search</figcaption><p className="lj-cover-title">Two jobs inside the same day</p>
  <dl><div><dt>6:30 am · closer title match</dt><dd>Product Manager <small>Harbour Loom</small></dd></div><div><dt>12:20 pm · opened after breakfast</dt><dd>Product Operations Associate <small>Monsoon Ledger</small></dd></div></dl>
  <p className="lj-cover-end">Both pass “Past 24 hours.” Which one should appear first?</p></figure>
}
export default function LinkedInClassicJobSearchStudy() {
  return <main className="lj" id="lj-top"><style>{styles}</style><div className="lj-shell">
    <header className="lj-hero"><div><p className="lj-hook">At 9 am, I want LinkedIn to help me find a job I might have overlooked. At 1 pm, I want to know what changed while I was away. Why should those two searches give me the same first page?</p>
      <h1>LinkedIn Jobs <em>and the cost of losing “Most recent”</em></h1><p className="lj-by">Yash Mahadik · Independent product case study · 8 December 2026</p>
      <nav className="lj-shortcuts" aria-label="Reading shortcuts"><a href="#lab">Compare the results</a><a href="#experiment">Test the metrics</a><a href="#lj-tldr">TL;DR</a></nav></div><Cover/></header>
    <section className="lj-summary" id="lj-tldr"><h2>TL;DR</h2><p>LinkedIn made job discovery easier for people who can describe the work they want but don't know its title. During the retirement of classic Jobs search, members also lost a dependable way to check for fresh openings. A 24-hour filter narrows the list. It still leaves the platform in charge of the order. I would ship semantic matching, keep Best match as the default, restore explicit Newest first sorting and preserve strict location and work-mode choices. Before retiring the fallback, I would test whether someone returning at lunch can find fresh qualifying openings and confidently stop, including on a day when there is nothing new. I would test a separate catch-up view for openings that entered the index late.</p></section>
    <div className="lj-layout"><aside className="lj-rail"><strong>In this case study</strong><Index/></aside><details className="lj-mobile" onClick={event=>{if(event.target instanceof Element && event.target.closest('a'))event.currentTarget.open=false}}><summary>In this case study</summary><Index/></details>
      <article className="lj-reader"><section className="lj-chapter" id="second-search"><h2>The second search of the day</h2><p>One of the requests I keep making when I look for work is fairly specific. Find product and business analyst openings in Mumbai that were posted today. I might widen the geography later. Right now, the date matters. If I come back after lunch, I don’t want to reconstruct the morning’s search from memory.</p>

<p>Imagine I last checked at 9 am. At 12:20, a small employer publishes a Product Operations Associate opening in Mumbai. At 1 pm, I run my search again. An older Product Manager opening might be a closer match to my previous title. The new opening is the one I need help discovering in this session. If the older job stays first and the new one never reaches the first screen, both the algorithm and I might have a perfectly coherent idea of relevance. We are answering different questions.</p>

<p>There is a second cost that is easy to miss. I can recover from finding the new opening in position six. I can’t easily recover from wondering whether it appeared at all. Once results look familiar, I have to choose between scrolling indefinitely and stopping with an unknown number of misses. A chronological list gave me a way to finish. When I reached listings I recognised from the morning, I could usually put the phone away. Delayed listings and reposts make that boundary imperfect. It was still a boundary I could understand.</p>

<p>I used this recurring task as the starting point for the case. The listings, times and experiments below are constructed examples. The product history comes from LinkedIn’s documentation, its engineering team, public member accounts and reporting. I did not observe LinkedIn’s internal experiments or inspect a signed-in rollout on every device. The decision I am evaluating is whether it made sense to retire classic Jobs search while explicit ordering was still being restored.</p>
</section>
<section className="lj-chapter" id="change"><h2>What LinkedIn changed</h2><p>In May 2025, LinkedIn introduced job search that accepts a description of the work someone wants to do. Its case for change was grounded in a real discovery problem. In a March 2025 Censuswide survey cited by LinkedIn, more than half of job candidates surveyed said they missed openings because they did not know which filters or titles to use. A person might know they enjoy helping developers adopt software and have no idea that a company calls that role Developer Advocate. A menu of job titles is a difficult place for that person to start. <a href="https://news.linkedin.com/2025/navigating-your-career-in-the-ai-era">LinkedIn launch announcement and survey attribution</a></p>

<p>By January 2026, Fast Company reported LinkedIn’s figures of 1.3 million people using AI job search daily and more than 25 million searches a week. The scale is worth understanding. Plenty of people can find the new entry point valuable while a smaller group loses an important workflow. Those adoption figures measure use of the experience. They cannot tell us what would have happened if the very same people had also been given a sort control. <a href="https://www.fastcompany.com/91467930/linkedin-ai-powered-job-search">Fast Company, 7 January 2026</a></p>

<p>LinkedIn’s migration guidance says it began gradually retiring classic job search in September. The company explains that maintaining one experience lets it concentrate improvements. In the public support discussion, the LinkedInHelpTeam account described temporarily restoring the switch, then later acknowledged that the move to one experience had cost members some sorting and filtering functionality. An individual member, Chun-Wen Hsueh, also described seeing chronological sorting disappear and then return on his account. This helps explain why two people could accurately remember different screens. The sequence gives us stronger evidence than an undated screenshot of one account. <a href="https://www.linkedin.com/help/linkedin/answer/a6889044">LinkedIn migration guide</a> · <a href="https://www.reddit.com/r/linkedin/comments/1vsyksl/ai_job_search_update/">Public support discussion</a> · <a href="https://www.linkedin.com/posts/chunwen-hsueh_recently-linkedin-switched-its-default-job-activity-7494466679599706112-4m13">Chun-Wen Hsueh’s account</a></p>

<div className="lj-table"><table>
<thead>
<tr>
<th scope="col">What a member wants</th>
<th scope="col">What the public documentation supports</th>
</tr>
</thead>
<tbody>
<tr>
<td data-label="What a member wants">Search Jobs using ordinary language</td>
<td data-label="What the public documentation supports">LinkedIn describes worldwide availability and explains that profile and search activity may help personalise results.</td>
</tr>
<tr>
<td data-label="What a member wants">Narrow Jobs to a posting window</td>
<td data-label="What the public documentation supports">Date posted remains listed. The Jobs guide gives past 24 hours, past week and past month as examples.</td>
</tr>
<tr>
<td data-label="What a member wants">Explicitly choose Most recent or Most relevant</td>
<td data-label="What the public documentation supports">The migration guide lists the pair among controls being brought back. Relevance-ranked results can exist while a member lacks the switch.</td>
</tr>
<tr>
<td data-label="What a member wants">Require another attribute</td>
<td data-label="What the public documentation supports">The migration guide still lists company, experience level, employment type, remote, Easy Apply, in-network and under-ten-applicants filters. It lists Hybrid/On-site and Verified job among controls being restored.</td>
</tr>
<tr>
<td data-label="What a member wants">Find a hiring manager’s ordinary post</td>
<td data-label="What the public documentation supports">That belongs to Posts search. LinkedIn separately documents a sort control and a date filter on that surface. The home feed has its own settings too.</td>
</tr>
</tbody>
</table>
</div>
<p>I would date that inventory in any portfolio review. It reflects public material reviewed on 8 December 2026. A promise to restore a control is evidence of intent. It supplies neither a universal availability date nor proof that every account lost the control at the same time. <a href="https://www.linkedin.com/help/linkedin/answer/a6889044">AI-powered Jobs guidance</a> · <a href="https://www.linkedin.com/help/linkedin/answer/a507441/filter-and-sort-job-search-results?lang=en">Jobs date windows</a> · <a href="https://www.linkedin.com/help/linkedin/answer/a526104">Posts search</a> · <a href="https://www.linkedin.com/help/linkedin/answer/a9586529">Feed sorting</a></p>
</section>
<section className="lj-chapter" id="defence"><h2>The best case for retiring classic search</h2><p>If I owned LinkedIn Jobs, I would want candidates to find work described in unfamiliar language. Someone at a small company might have mapped user problems, written acceptance criteria and coordinated releases without ever having “Product Owner” on their profile. An exact-title search can hide the job that most closely resembles their actual work. An employer with an unusual title also benefits when candidates can find it through the responsibilities in the description.</p>

<p>The engineering team describes a system that retrieves candidate postings and then ranks them. Its account includes semantic similarity, likely engagement and predicted value to the employer, including the likelihood of shortlisting. The team also describes the cost of evaluating every query against every listing with a large model and the complexity of maintaining its earlier pipelines. Consolidating the search experience has a credible engineering and product rationale. <a href="https://www.linkedin.com/blog/engineering/ai/building-the-next-generation-of-job-search-at-linkedin">LinkedIn Engineering, May 2025</a></p>

<p>I would also resist making newness the global default. Imagine returning to work after several years and trying to understand what operations roles in climate technology look like. The strongest example might have been published ten days ago. Newest first could bury it beneath a dozen poorly matched listings posted this morning. A quiet category might look empty under a narrow time window. For this member, relevance lets the available opportunities teach them how to search.</p>

<p>The part I challenge is the sequence. The evidence supports investing in semantic matching and a single interface. Retiring the old entry point creates a separate obligation. Before migration, the team needs to know which outcomes members could reliably achieve there and which of those outcomes the replacement preserves. Comparing menu inventories would miss the reason a control mattered. “I can finish checking for new roles before my train reaches Dadar” is a useful acceptance test.</p>

<p>I would take one public complaint seriously without turning it into a vote. In the support thread, one interdisciplinary job seeker described wanting to search deliberately across industries. Another member reported remote searches yielding hybrid or on-site listings. The support account acknowledged issues around remote results, experience levels, exact titles and finding the newest jobs. These accounts identify different failure modes worth reproducing. Their self-selected authors cannot establish how common each one is. <a href="https://www.reddit.com/r/linkedin/comments/1vsyksl/ai_job_search_update/">Member feedback and support replies</a></p>
</section>
<section className="lj-chapter" id="promises"><h2>Four different promises inside one search box</h2><p>Suppose I type “Product roles I can do from Mumbai, posted today, newest first.” A system has to make at least four decisions before it can display the first job. Where a product team draws the boundaries between them is the feature.</p>

<div className="lj-table"><table>
<thead>
<tr>
<th scope="col">Decision</th>
<th scope="col">The member’s question</th>
<th scope="col">What the product owes them</th>
</tr>
</thead>
<tbody>
<tr>
<td data-label="Decision">Retrieve</td>
<td data-label="The member’s question">Which postings describe product work, including alternate titles?</td>
<td data-label="What the product owes them">Enough coverage that an unfamiliar title can be discovered.</td>
</tr>
<tr>
<td data-label="Decision">Filter</td>
<td data-label="The member’s question">Can I work there from Mumbai, and is it inside the requested time window?</td>
<td data-label="What the product owes them">Respect confirmed constraints or disclose missing information.</td>
</tr>
<tr>
<td data-label="Decision">Sort</td>
<td data-label="The member’s question">Which qualifying job should I see first?</td>
<td data-label="What the product owes them">A predictable order I can inspect and change.</td>
</tr>
<tr>
<td data-label="Decision">Resume</td>
<td data-label="The member’s question">Which qualifying opportunities became available since I last checked?</td>
<td data-label="What the product owes them">A stable boundary across visits and an honest account of late arrivals.</td>
</tr>
</tbody>
</table>
</div>
<p>Consider two jobs within a 24-hour window. One was posted two hours ago and the other twenty hours ago. A date filter admits both. Relevance can legitimately put the twenty-hour-old job first. Chronological sorting puts the two-hour-old job first. Asking the model to “show recent jobs” leaves open which operation it actually performed. If it understands “newest first,” the interface should visibly switch the sort. The member should be able to undo that interpretation with one tap.</p>

<p>“Most relevant” deserves as much care as “Most recent.” A recruiter who says an applicant is relevant could mean they meet every requirement. A member could mean the role is a reasonable stretch into another industry. LinkedIn’s engineering account openly describes more than one ranking objective. My proposed label would be <strong>Best match</strong>, with a short, evidence-based reason on each card when helpful. “Matches your payments and product experience” conveys something the member can challenge. A numerical fit score on its own would invite a confidence that neither the member nor the employer could audit. <a href="https://www.linkedin.com/blog/engineering/ai/building-the-next-generation-of-job-search-at-linkedin">LinkedIn’s account of its ranking objectives</a></p>

<p>The distinction that shaped my recommendation is between a <em>preference</em> and a <em>promise</em>. “I would like some fintech options” gives search room to explore. “I can work only remotely from India” sets an eligibility constraint. “Newest first” sets an ordering rule. If an employer has omitted its location policy, that is missing data. The interface can offer uncertain matches separately. Quietly putting a hybrid role in the middle of a strict remote list makes the entire filter harder to trust, including the entries that are correct.</p>
</section>
<section className="lj-chapter" id="lab"><h2>Try the same jobs in two different orders</h2><p>In this exercise, it is 1 pm in Mumbai on Tuesday, 8 December. Both lists use the same fictional inventory and the same eligibility rules. The first ranks by an invented fit score. The second orders by original publication time. Switch the task, narrow the window or change how titles are matched. Only the ordering changes between columns.</p>

<div id="lj-search-interactive"><SearchLab/></div>

<p>Start with the lunch check. <strong>Harbour Loom’s Product Manager opening</strong> is the familiar strong match. <strong>Monsoon Ledger’s Product Operations Associate opening</strong> is the newer opportunity. One can be a better match to the person’s old work while the other is a better use of the person’s next minute. The employer names and scores were written for this exercise. Neither panel imitates LinkedIn’s actual model.</p>

<p>Now switch to the career explorer and try exact titles. The Developer Advocate opening is a literal match. A Developer Educator can also teach engineers, and a Solutions Engineer can work on developer onboarding. Broader retrieval brings those opportunities into view. Within that broader set the reader can still choose chronological order. The two capabilities work together.</p>

<p>Finally, choose the lunch task and compare “Published after 9 am” with “Became searchable after 9 am.” Creek Paper’s opening was originally published at 8:40 and reached the index at 10:40. A strict publication filter excludes it from the first window even though it could not have appeared at breakfast. A recent repost from another employer presents the opposite trap. An older opening can acquire a new activity timestamp without becoming a new vacancy. Those two cases are why I would test a return-visit feature separately from restoring the sort.</p>
</section>
<section className="lj-chapter" id="design"><h2>The design I would ship</h2><p>On the phone, I would put the result order directly above the first job, beside the date window. The proposed initial labels for a broad query are <strong>Best match</strong> and <strong>Any time</strong>. Both are tappable. Selecting <strong>Newest first</strong> changes the order and the displayed label immediately. A candidate can act without finding an “All filters” sheet, discovering the right vocabulary, or typing a second search. I would leave less common filters in the sheet and summarise active ones on return.</p>

<p>A member enters “hybrid product roles near Mumbai, newest first.” The parser can propose the role family, geography, work arrangement and sort. Show what it understood before the first result. If the user edits the location to Navi Mumbai only, that edit wins over subsequent inferences for this search. If they start an unrelated search next week, don’t quietly carry over a location or sort that belonged to the old one. Save the person’s choices with the named search and surface them when it is reopened.</p>

<p>Three pieces of copy would decide whether this feels trustworthy. After an explicit sort change, the list heading can say “Newest first · original posting date.” On a refreshed older vacancy, show “First posted 3 Dec · reposted today,” if the lineage is known. On a strict empty result, say “No new matching jobs since 9 am. See matches from the past week.” The broader list opens only when the member chooses it. A precise zero lets someone finish their task and go to work.</p>

<p>On desktop, use the same labels and semantics, even if the controls sit above a two-column results list. On mobile, the native select or sheet needs a labelled trigger, a selected state that survives Back, and a close action reachable with a keyboard or screen reader. Announce the new count and order once. Leave focus on the control the member used, and preserve the results position when returning from a job detail. A search that works on a large monitor can still squander a commuter’s morning if every Back gesture loses their place.</p>

<h3>Which controls earn first-screen space?</h3>

<div className="lj-table"><table>
<thead>
<tr>
<th scope="col">Control</th>
<th scope="col">My release decision</th>
<th scope="col">Why</th>
</tr>
</thead>
<tbody>
<tr>
<td data-label="Control">Best match / Newest first</td>
<td data-label="My release decision">Always available directly above results. Keep the selection with this search.</td>
<td data-label="Why">Affects the order of every result and changes how a repeat visitor decides to stop.</td>
</tr>
<tr>
<td data-label="Control">Date posted</td>
<td data-label="My release decision">Keep a separate, visible time-window control.</td>
<td data-label="Why">Someone can want the best matches from this week, or yesterday’s list ordered by time.</td>
</tr>
<tr>
<td data-label="Control">Location and work arrangement</td>
<td data-label="My release decision">Display active constraints clearly. Distinguish remote eligibility by country from the employer’s office location.</td>
<td data-label="Why">A plausible-looking match that requires relocation can still be impossible.</td>
</tr>
<tr>
<td data-label="Control">Exact title / Include related roles</td>
<td data-label="My release decision">Offer deliberate narrowing after a query is understood. Preserve original wording.</td>
<td data-label="Why">A member pursuing a particular designation should be able to inspect what expansion changed.</td>
</tr>
<tr>
<td data-label="Control">Employer, employment type and experience</td>
<td data-label="My release decision">Keep their structured form discoverable. Surface selected values as editable chips.</td>
<td data-label="Why">“Contract” and “full-time” can be deal breakers. A free-text prompt makes these harder to verify.</td>
</tr>
<tr>
<td data-label="Control">Since last check</td>
<td data-label="My release decision">Pilot for returning members with a saved search and a known previous checkpoint.</td>
<td data-label="Why">Requires stronger data guarantees than a date sort. An inaccurate “all caught up” message is costly.</td>
</tr>
</tbody>
</table>
</div>
<p>For a member who already relies on alerts, I would show which saved search the alert belongs to and reopen that search with its conditions intact. LinkedIn already documents alerts based on search criteria. My addition is a visible point at which the member finished reviewing, shared across devices where they opt in. I would preserve today’s choice to browse without alerts. Ordering a list should never imply consent to more notifications. <a href="https://www.linkedin.com/help/linkedin/answer/a511279">LinkedIn’s job alert guide</a></p>
</section>
<section className="lj-chapter" id="clocks"><h2>What does “new” actually mean?</h2><p>Here is the implementation question I would take to the first design review. Which clock moves the job to the top? An employer’s first publication time, arrival in LinkedIn’s systems, last edit, repost time and first appearance to this particular member can all differ. A team that agrees on the words “Newest first” can still ship five incompatible versions of it.</p>

<Timeline/>

<p>For chronological browsing, I would use the original publication time of the identifiable opening. A routine edit or a promotion should not reset it. If the original time is unknown, show the verified first listing time on the platform, label that basis, and put uncertain dates in a distinct group when a strict original-date window is requested. A job that genuinely reopened after closure can deserve renewed attention. Give it a “Reopened” event and keep the original history visible where an employer requisition ID or another trustworthy link supports it. LinkedIn’s employer guidance says a repost of a closed or expired job is treated as a new job. Identifying the same underlying vacancy is work that my proposal would add. <a href="https://www.linkedin.com/help/linkedin/answer/a522249/repost-a-closed-or-expired-job">LinkedIn’s repost documentation</a></p>

<p>For return visits, the useful clock is when a qualifying opening became available to this saved search. A late import can count as newly available even if its original date is older. A change from on-site to remote-eligible can also make an existing job newly eligible. Start the pilot with first indexing and handle eligibility transitions explicitly as “newly matches your filters” only when the system can reconstruct the change. Otherwise state the narrower coverage. A system cannot promise “everything you missed” if its search index cannot answer when a job first satisfied the rule.</p>

<p>Opening the app is an especially poor default checkpoint. Imagine opening a 40-job list just before a call, viewing two rows and leaving. Advancing the checkpoint to that instant would silently file the other 38 under “already checked.” Give the member a <strong>Mark this search reviewed</strong> action, bind it to the snapshot they actually reviewed, and show the time before they confirm. An interrupted session can resume. The proposal deserves the extra tap only if it helps people trust the boundary.</p>

<p>Underneath, I would page a consistent snapshot with a stable tie-breaker such as opening ID when two publication times match. New arrivals produce a banner the member can activate, preserving their reading position until then. A closed job is removed or clearly marked even in a snapshot. Keep server-side instants in UTC and display local times. “Today in Mumbai” means since local midnight, while “Past 24 hours” is a rolling interval. At 8 am those windows are sixteen hours apart. If the system interprets a typed “today,” it should display the interpretation.</p>
</section>
<section className="lj-chapter" id="retrieval"><h2>Why adding a dropdown alone could still fail</h2><p>Imagine 500 eligible Mumbai openings in a test fixture. A relevance model retrieves the 50 strongest profile matches. A frontend engineer sorts those 50 by time. The dates descend perfectly, the QA screenshot looks right, and the newest eligible opening is still missing if it ranked 51st during retrieval. The team shipped a chronologically ordered shortlist. The member thought they had asked for the latest qualifying openings.</p>

<p>For a genuine newest-first route, push confirmed constraints and the time boundary into retrieval early enough to cover recent eligible inventory. One implementation to test is a time-indexed candidate source combined with adequate lexical and semantic matching for the requested work. Deduplicate reliable opening identities, apply the final eligibility checks and order by the disclosed time key. A member who asks for a related role still gets semantic candidate selection. The search infrastructure decides how to implement that efficiently. Product defines what “covered” means and how to disclose limits.</p>

<p>I would ask engineers to build a small reference inventory for replay. Include a fresh vacancy with an uncommon title, a very strong old match, a closed job with a tempting title, a paid listing that misses geography, a duplicate with an updated line of copy and two legitimate headcounts at the same employer. Compare candidate retrieval against that fixture <em>before</em> examining positions. Then check exact ordering on the survivors. One test catches missing candidates, the other catches incorrectly ordered ones. A historical click log alone is a poor answer to “what did we fail to retrieve?” A member could never click what the previous system omitted.</p>

<p>This is where I would compromise on latency. Cache common date windows and use a lightweight time-ordering path where possible. If a region’s index is delayed, show the last successful update. If the chronological service fails, preserve the member’s chosen setting, explain the failure and offer a deliberate fallback to Best match. Silently changing the label while serving relevance would buy a marginally nicer loading screen at the price of making the next session harder to trust.</p>
</section>
<section className="lj-chapter" id="marketplace"><h2>Employers, promoted jobs and who gets seen</h2><p>LinkedIn has two customers at this decision point. A candidate wants a manageable set of opportunities. A hiring team wants attention from people who could realistically do the work. More applications can be expensive for an employer if most require manual screening and go nowhere. Equally, a small company with an unconventional title can benefit when semantic retrieval brings it applicants who would never search for that exact title. Preserving controls and preserving broad discovery can help different employers at different moments.</p>

<p>Paid distribution makes the decision concrete. LinkedIn describes promoted placements, including positions at the top of Jobs results. That establishes a commercial consideration. It gives me no basis for attributing the removal of sorting to revenue or for claiming a paid listing influenced a particular member’s results. <a href="https://www.linkedin.com/help/linkedin/answer/a7766069">LinkedIn’s job promotion guidance</a></p>

<p>In my proposed chronological view a qualifying sponsored job can occupy its true position with a visible sponsorship label. If commercial commitments require a separate placement, make it visually and programmatically distinct from the time-ordered list, apply the same hard eligibility rules, and test whether readers understand the boundary. A paid remote-US vacancy must still fail a strict India-eligible filter. Adding spend must never appear to change the job’s publication date.</p>

<p>Before the decision, I would ask the commercial team for qualified recruiter responses per unit of spend and the share of eligible openings that receive at least one qualified candidate. Click-through rate alone rewards getting noticed, even if every click uncovers an impossible location. Watch both small employers and high-volume recruiters. Chronology can give a new vacancy useful daylight. It can also reward employers who repeatedly relist, or those able to post when candidates are online. Prefer trustworthy requisition IDs for repeat detection, give employers a way to explain a genuinely new headcount, and audit both missed duplicates and incorrect mergers.</p>

<p>There is a member-side fairness question too. A strict speed race may favour people who can refresh all day. A personalised ranker may keep suggesting roles resembling a person’s past even when they are changing careers. Neither ordering principle distributes opportunity neutrally. I would keep both choices available to free members, introduce them in the ordinary search flow and sample shift workers, career switchers and members on lower-bandwidth phones in research. Whether a preference helped should depend on what the member was trying to do.</p>
</section>
<section className="lj-chapter" id="experiment"><h2>The experiment that could give the wrong answer</h2><p>Picture a product review where the first slide reports a 1.2 percentage-point gain in search success. I would want to see the second slide before approving migration. In the illustrative arithmetic below, broad explorers improve by five points while members checking new openings lose fourteen. If explorers account for 80% of sessions, the aggregate rises even as a repeat workflow gets much worse. This is possible with perfectly accurate reporting and no change in traffic mix.</p>

<div id="lj-mix-interactive"><CohortLab/></div>

<p>In 1,000 hypothetical sessions at the default split, explorers complete 584 tasks after the change versus 544 before. Monitors complete 136 versus 164. The 40 extra discovery successes outweigh 28 lost monitoring successes, leaving 12 more completed tasks overall. At a different member mix the same design could produce an aggregate loss. A launch scorecard should show both rows even when the total looks good.</p>

<p>In a real trial, classify intent before exposure through previously saved search behaviour, a small pre-task sample or assigned usability tasks. Treat uncertain intent as a separate group. Defining “monitor” as someone who pressed the new sort button would condition the analysis on a treatment behaviour that the control group could not exhibit. Keep an assignment-level comparison, then use feature adoption to explain results.</p>

<p>I would compare the documented AI experience against the same experience with an explicit two-way sort, keeping retrieval coverage, eligibility rules and card treatment aligned as far as the question permits. Where a chronological candidate source changes coverage, report that separately using an offline replay and a retrieval-controlled comparison. Test the saved-search checkpoint as a subsequent treatment. A single bundle containing new controls, better retrieval, cleaner reposts and new notifications could win without teaching us which part deserves to survive.</p>

<div className="lj-table"><table>
<thead>
<tr>
<th scope="col">Decision metric</th>
<th scope="col">Definition and guardrail</th>
</tr>
</thead>
<tbody>
<tr>
<td data-label="Decision metric">Can monitors finish?</td>
<td data-label="Definition and guardrail">In a benchmark, give members a known snapshot and a prior checkpoint. Measure the share finding all qualifying new openings and correctly recognising when none exist, within a predeclared task window. Include attempts that time out.</td>
</tr>
<tr>
<td data-label="Decision metric">Does it work in the field?</td>
<td data-label="Definition and guardrail">Sample all assigned repeat-search sessions, including no-click exits. Ask a small, balanced subset whether they finished checking and found anything new worth considering. Report nonresponse and bound the unknown outcomes.</td>
</tr>
<tr>
<td data-label="Decision metric">Does discovery survive?</td>
<td data-label="Definition and guardrail">For broad-intent tasks, measure whether members find a suitable role they would consider under an unfamiliar title. Follow saves with a sampled reason or later action. A save alone can be a bookmark for rejection.</td>
</tr>
<tr>
<td data-label="Decision metric">Did we honour the controls?</td>
<td data-label="Definition and guardrail">Report strict attribute violations, timestamp order inversions and missing eligible fresh items against the reference set. Track indexing delay and duplicate reposts separately.</td>
</tr>
<tr>
<td data-label="Decision metric">Did employers benefit?</td>
<td data-label="Definition and guardrail">Compare qualified recruiter responses, employer-reported shortlist quality and application volume per opening. Separate off-platform applications where outcome visibility is incomplete.</td>
</tr>
<tr>
<td data-label="Decision metric">What did it cost?</td>
<td data-label="Definition and guardrail">Report response time at the 95th percentile, infrastructure cost per search, support contacts and promoted placement performance. Segment by device, region, inventory density and task.</td>
</tr>
</tbody>
</table>
</div>
<p>A shorter returning session might be the best possible outcome. At lunch I see two openings, save one, mark the search reviewed, and leave in ninety seconds. Last week I spent seven minutes checking dates and opened nine listings to decide I had seen them already. A product dashboard could call the second session more engaged. My research question would be which search helped me make a decision I felt comfortable with.</p>

<p>I would randomise at member level to keep mobile, desktop and saved preferences consistent, size the study for the smaller monitoring cohort, and pre-register the smallest change worth shipping. An example gate for discussion would be a five-point improvement in completed monitoring tasks, a lower confidence bound above a two-point loss for explorer success, and zero reproducible hard-constraint breaches in a curated release suite. Those thresholds are proposed decision inputs. Baseline variability and the cost of a missed listing should determine their final values. Downstream recruiter outcomes need a longer observation window. Candidate competition on the same opening can also create spillover, so check employer and market-level effects before a broad launch.</p>
</section>
<section className="lj-chapter" id="rollout"><h2>Migration, failure and the cost of a rollback</h2><p>I would start with moderated tasks on mobile and desktop. Give a first-time seeker a description of desired work without a title. Give a returning seeker a saved search and one new opening among familiar results. Include a session where the correct answer is that nothing new qualifies. Observe when the member stops and what gives them confidence. Someone who scrolls to the end and still asks the researcher whether the list is complete has told us something a satisfaction score will miss.</p>

<p>Before rollout, run the new paths in shadow mode on permitted, minimised query samples and controlled fixtures. Look for filter disagreement, unstable order between pages, missing fresh vacancies, bad grouping and fallback behaviour when timestamps are absent. Research and data teams should handle free-text searches with care. Store the minimum intent labels and timestamps needed for evaluation and limit access to raw text. A private career change or work constraint should not need to appear verbatim in every product dashboard.</p>

<div className="lj-table"><table>
<thead>
<tr>
<th scope="col">What goes wrong</th>
<th scope="col">Immediate decision</th>
<th scope="col">Accountable team</th>
</tr>
</thead>
<tbody>
<tr>
<td data-label="What goes wrong">Remote-only searches return known on-site jobs</td>
<td data-label="Immediate decision">Pause the affected strict-filter rollout, track the data source, and keep uncertain policies outside strict results.</td>
<td data-label="Accountable team">Search quality and job ingestion</td>
</tr>
<tr>
<td data-label="What goes wrong">Back navigation loses the sort or filters</td>
<td data-label="Immediate decision">Restore per-search state before expanding rollout on that client. Test return from an external application.</td>
<td data-label="Accountable team">Mobile or web owner</td>
</tr>
<tr>
<td data-label="What goes wrong">A saved alert can’t express an old condition</td>
<td data-label="Immediate decision">Preserve the saved criteria, tell the member which condition needs review and offer an editable migration. Avoid silently broadening notifications.</td>
<td data-label="Accountable team">Alerts and member experience</td>
</tr>
<tr>
<td data-label="What goes wrong">Promoted inventory appears inside the organic list out of time order</td>
<td data-label="Immediate decision">Remove the misplaced injection from this mode. Keep eligible inventory and the chronological list clearly distinguishable.</td>
<td data-label="Accountable team">Monetisation and Jobs</td>
</tr>
<tr>
<td data-label="What goes wrong">Index delay makes “nothing new” unreliable</td>
<td data-label="Immediate decision">Display the last successful update, suspend caught-up claims and recover the missed interval after backfill.</td>
<td data-label="Accountable team">Search infrastructure</td>
</tr>
<tr>
<td data-label="What goes wrong">Closed or duplicate jobs suddenly dominate</td>
<td data-label="Immediate decision">Suppress confirmed closures, restore the last reliable grouping policy, and review false merges with employers.</td>
<td data-label="Accountable team">Trust and employer operations</td>
</tr>
</tbody>
</table>
</div>
<p>Discoverability is part of this release. Put a short explanation next to the restored control the first time a returning member sees it. Link to the same explanation from support, show an example search that maps “newest first” to the visible selector, and update help content by platform as rollout progresses. Avoid sending an announcement to someone who still lacks access. Report availability, discovery, successful use and repeat use as separate steps. A 5% click rate could mean most members prefer the default, or that 95% never noticed the control.</p>

<p>The rollback should be smaller than the whole search migration. Disable a faulty new temporal retrieval path for the affected cohort, retain saved preferences and present a clear recovery choice. Keep a temporary classic fallback where it still exists until high-dependency tasks pass their gates. Where it has already retired, build those capabilities into the current route first. Keeping two complete products forever has a real cost. So does removing the only dependable way somebody can finish a daily task.</p>
</section>
<section className="lj-chapter" id="decision"><h2>My decision as the PM</h2><p>I would approve natural-language Jobs search and keep relevance as the default for a broad first visit. I would decline the retirement milestone that takes away explicit <strong>Most recent / Most relevant</strong> ordering before its replacement is usable on web and mobile. Launch the richer query box, restore the member’s choice of ranking, preserve structured constraints and prove that a returning seeker can finish checking. Then retire the duplicate interface. A saved-search checkpoint is a second bet, deserving its own experiment.</p>

<p>What would change my mind? If representative returning seekers could reliably find every qualifying new opening, recognise an empty update and finish just as quickly with an alternative control, I would accept a design with no permanent two-option selector. If restoring chronological retrieval materially damaged discovery, employer quality or latency, I would narrow its scope to explicit requests and saved searches while investigating. I would commit to the user outcome and allow the interface to compete for it.</p>

<p>The part of classic search I would fight hardest to preserve is an ordinary moment at the end of a session. A candidate on a lunch break should be able to say, “I checked what changed since this morning. There was one role worth my time. I’m done.” A system that understands everything in that sentence except <strong>I’m done</strong> still has a search problem.</p>
</section><footer className="lj-footer"><a href="#lj-top">Back to the opening ↑</a></footer></article></div>
    </div></main>
}
