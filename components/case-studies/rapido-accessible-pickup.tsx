'use client'

// Portfolio route. Save as app/case-studies/rapido-accessible-pickup/page.tsx.
// The case, PRD, illustrations, sample trip and index are self-contained.
import { useEffect, useRef } from 'react'

const studyStyles = `.rp{--paper:var(--background,#fff);--ink:var(--foreground,#242322);--mut:var(--muted-foreground,#595751);--rule:var(--border,#d6d4ce);--rp-accent:#855000;--warm:#fff4d4;--tint:#f5f4ef;--book:#fcf9ef;--yellow:#ffce4b;--r-font:var(--font-sans),Figtree,Arial,sans-serif;box-sizing:border-box;background:var(--paper);color:var(--ink);max-width:1600px;margin:0 auto;font:1.07rem/1.68 Figtree,Arial,sans-serif;font-family:var(--font-sans,Figtree),Arial,sans-serif;overflow-wrap:break-word}
.rp *, .rp *:before,.rp *:after{box-sizing:border-box}.rp [hidden]{display:none!important}.rp .sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.rp a{color:var(--rp-accent);text-decoration:underline;text-underline-offset:.19em}.rp a:focus-visible,.rp summary:focus-visible,.rp select:focus-visible,.rp h3[tabindex]:focus{outline:3px solid var(--rp-accent);outline-offset:3px}.rp .shell{max-width:1340px;margin:auto;padding:0 clamp(16px,4vw,64px)}.rp p{margin:0 0 1.04em}.rp .hero{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(205px,.7fr);gap:clamp(12px,4vw,70px);align-items:center;padding:clamp(24px,5vw,74px) 0 clamp(24px,3.5vw,50px);border-bottom:1px solid var(--rule)}
.rp .hook{font:400 clamp(1.15rem,1.5vw,1.45rem)/1.48 Georgia,serif;max-width:58ch;margin:0 0 1.2rem}.rp h1,.rp h2,.rp h3{color:var(--ink);margin:0;text-wrap:balance;scroll-margin-top:75px}.rp h1,.rp h2{font-family:var(--font-serif,Georgia),serif;font-weight:400;letter-spacing:-.038em}.rp h1{font-size:clamp(2.2rem,4.6vw,4.3rem);line-height:1.07;max-width:22ch}.rp h2{font-size:clamp(1.9rem,3.4vw,3rem);line-height:1.12;max-width:32ch;margin-bottom:1.25rem}.rp h3{font:650 1.17rem/1.3 Figtree,Arial,sans-serif;margin:.35em 0 .65em}.rp .by,.rp .small,.rp .state{font-size:.88rem;color:var(--mut);line-height:1.4}.rp .by{margin:.85rem 0 1rem}.rp .toplinks,.rp .actions{display:flex;gap:.5rem;flex-wrap:wrap}.rp .toplinks a,.rp .action{display:inline-flex;align-items:center;min-height:46px;padding:.58rem .86rem;border:1px solid var(--rule);border-radius:4px;font-weight:650;text-decoration:none;color:var(--ink);font-size:.93rem;line-height:1.35}.rp .toplinks a:first-child,.rp .action.first{background:var(--yellow);border-color:var(--yellow);color:#251d08}.rp .toplinks a:hover,.rp .actions a:hover,.rp .idx a:hover{text-decoration:underline}.rp .street{margin:0}.rp .street svg{display:block;width:100%;max-width:400px;height:auto;margin:auto}.rp .street figcaption{font:italic 1rem/1.4 Georgia,serif;color:var(--mut);text-align:center;margin-top:6px}
.rp .summary{padding:clamp(18px,3vw,35px) 0;border-bottom:1px solid var(--rule);max-width:100%;scroll-margin-top:75px}.rp .summary h2{font-size:1.45rem;margin:0 0 .45rem}.rp .summary p{margin:0;max-width:89ch}.rp .layout{display:grid;grid-template-columns:minmax(175px,220px) minmax(0,1fr);gap:clamp(24px,4.3vw,76px);align-items:start}.rp .reader{min-width:0;max-width:940px}.rp .rail{position:sticky;top:18px;max-height:calc(100dvh - 30px);overflow:auto;font-size:.93rem;padding:20px 11px 24px 0;scrollbar-width:thin}.rp .rail b,.rp .mobileindex summary{font-weight:680}.rp .idx{border-left:1px solid var(--rule);margin:.7rem 0;padding:.05rem 0 .05rem .65rem}.rp .idx a{display:block;text-decoration:none;color:var(--mut);padding:.45rem .12rem;font-size:.9rem;line-height:1.34}.rp .sorter{display:none}.rp[data-enhanced] .sorter{display:block;color:var(--mut);font-size:.78rem;margin:.6rem 0}.rp .sorter select{display:block;margin:.23rem 0;background:var(--paper);color:var(--ink);border:1px solid var(--rule);border-radius:4px;font:inherit;font-size:.9rem;padding:6px 8px;min-height:44px}.rp .mobileindex{display:none}.rp .chapter,.rp .prd-ch{padding:clamp(22px,3.8vw,48px) 0;border-bottom:1px solid var(--rule);scroll-margin-top:65px}.rp .chapter>p,.rp .prd-ch>p{max-width:74ch}.rp .chapter>p:last-child,.rp .prd-ch>p:last-child{margin-bottom:0}.rp .chapter>p a,.rp .prd-ch>p a{font-size:.9em}.rp figure{margin:1.6rem 0}.rp figcaption{line-height:1.4}.rp .table-wrap{overflow-x:auto;margin:1.3rem 0;max-width:100%}.rp table{width:100%;border-collapse:collapse;font-size:.94rem;line-height:1.48;text-align:left}.rp th,.rp td{padding:10px 9px;vertical-align:top;border-bottom:1px solid var(--rule)}.rp thead th{background:var(--tint);font-weight:650}.rp tbody td:first-child{font-weight:600}.rp col{width:auto!important}
.rp .rpchat{border:1px solid var(--rule);border-radius:9px;padding:clamp(14px,3vw,26px);max-width:760px;background:var(--paper)}.rp .rpchat figcaption{font:600 1.1rem/1.4 Figtree,Arial,sans-serif}.rp .rpchat>p{margin:.2rem 0 .8rem}.rp .rpchat ol{padding:0;margin:0;list-style:none}.rp .rpchat li{margin:1rem 0}.rp .msg{max-width:88%;padding:.6rem .8rem}.rp .msg strong{display:block;font-size:.81rem;color:var(--mut);margin-bottom:.2rem}.rp .msg p{font-size:.99rem;line-height:1.49;margin:0}.rp .asked{margin-left:auto;background:var(--tint);border-radius:12px 12px 2px 12px}.rp .answered{border-left:2px solid var(--rp-accent);margin:.55rem auto .9rem 0}
.rp .board{padding:1rem 0 1.6rem;border-top:1px solid var(--rule)}.rp .board figcaption h3{margin:.2rem 0 .8rem;font:500 clamp(1.3rem,2vw,1.75rem)/1.2 Georgia,serif}.rp .triptych{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(5px,1.4vw,16px);align-items:stretch}.rp .stage{min-width:0}.rp .stage>strong{display:block;font-size:.86rem;margin:0 0 .45rem}.rp .sketch-bg,.rp .wire,.rp .screen{min-height:238px;border-radius:7px}.rp .sketch-bg{display:grid;place-items:center;background:repeating-linear-gradient(to bottom,var(--book),var(--book) 17px,var(--rule) 18px,var(--book) 19px)}.rp .sketch-phone{display:block;max-width:198px;width:100%;height:auto}.rp .pencil-paper{fill:var(--book);stroke:var(--rule)}.rp .wire,.rp .screen{display:flex;flex-direction:column;gap:.42rem;padding:10px clamp(8px,1.1vw,16px) 13px}.rp .wire{background:var(--tint);border:1px solid var(--rule)}.rp .wire i,.rp .screen i{align-self:center;background:var(--mut);height:3px;width:20%;border-radius:4px;margin:0 0 5px}.rp .wline{background:var(--rule);height:7px;width:72%;margin:6px 0}.rp .wline.short{width:42%}.rp .wire-item{border:1px solid var(--mut);padding:7px;font-size:.85rem;line-height:1.35}.rp .screen{border:1.5px solid var(--ink);background:var(--paper);line-height:1.28}.rp .screen small{font-size:.71rem;color:var(--mut)}.rp .screen b{font-size:1.03rem}.rp .screen span{font-size:.8rem}.rp .screen .place{background:var(--tint);padding:7px;border-radius:3px;font-weight:600}.rp .mock-primary,.rp .mock-secondary{display:block;padding:8px 6px;border-radius:3px;font-weight:650}.rp .mock-primary{background:var(--yellow);color:#251d08;margin-top:auto}.rp .mock-secondary{border:1px solid var(--rule)}.rp .board>p{font-size:1rem;margin:.77rem 0 0}.rp .board .order{color:var(--mut);font-size:.93rem}.rp .sim{margin:1.25rem 0;padding:clamp(16px,3vw,32px);border:1px solid var(--rule);border-left:4px solid var(--rp-accent);border-radius:4px;background:var(--tint)}.rp .simlabel{color:var(--mut);font-size:.84rem;font-weight:650;margin:0 0 .8rem}.rp .simstep{padding:.55rem 0 1.2rem;scroll-margin-top:75px}.rp .simstep h3{font:500 1.62rem/1.2 Georgia,serif;margin:.4rem 0 .6rem}.rp .sim .state{font-size:.8rem}.rp .sim p{max-width:66ch}.rp .action{background:var(--paper)}.rp .prd-head{padding:clamp(22px,4vw,50px) 0 1rem;scroll-margin-top:75px}.rp .prd-head h2{margin-bottom:.8rem}.rp .prd-alone{max-width:1060px;padding:clamp(20px,5vw,64px);margin:auto}.rp .pnav{display:flex;flex-wrap:wrap;gap:.5rem 1rem;font-size:.92rem}.rp .foot{padding:24px 0 40px}.rp .foot a{display:inline-flex;align-items:center;min-height:44px}
@media(max-width:850px){.rp .layout{display:block}.rp .rail{display:none}.rp .mobileindex{display:block;background:var(--paper);position:sticky;top:0;border-bottom:1px solid var(--rule);z-index:4}.rp .mobileindex summary{cursor:pointer;padding:11px 1px;min-height:48px}.rp .mobileindex .idx{max-height:36vh;overflow:auto}.rp .hero{grid-template-columns:1.6fr .72fr;gap:12px}}
@media(max-width:600px){.rp .hero{display:block}.rp .hero .street{margin:16px 0 0}.rp .street svg{max-width:205px}.rp .street figcaption{font-size:.85rem}.rp .hook{margin-bottom:.8rem}.rp .triptych{grid-template-columns:1fr 1fr;gap:8px}.rp .stage:last-child{grid-column:1/-1}.rp .stage:last-child .screen{min-height:0;display:grid;grid-template-columns:1fr;gap:.45rem}.rp .stage:last-child .screen i{display:none}.rp .sketch-bg,.rp .wire{min-height:190px}.rp .stage>strong{font-size:.84rem}.rp .screen .mock-primary,.rp .screen .mock-secondary{width:100%;padding:10px}.rp .screen b{font-size:1.08rem}.rp .screen span{font-size:.91rem}.rp .table-wrap table{min-width:32rem}.rp .table-wrap:focus-visible{outline:3px solid var(--rp-accent);outline-offset:-3px}.rp .msg{max-width:95%}.rp .actions{display:grid}.rp .action{justify-content:flex-start}.rp .mobileindex .idx a{min-height:44px;display:flex;align-items:center}}
.dark .rp{--rp-accent:#f5c757;--warm:#3f3727;--tint:#302f2b;--book:#302d27}
@media(prefers-color-scheme:dark){html.rp-auto .rp{--paper:#202020;--ink:#f1efe8;--mut:#c4c1b8;--rule:#52504c;--rp-accent:#f5c757;--warm:#3f3727;--tint:#302f2b;--book:#302d27}html.rp-auto{background:#202020}}
@media print{.rp{--paper:white;--ink:black;--mut:#333;--rule:#aaa;--tint:#fafafa;--book:#fff;--rp-accent:#503000;font-size:10.5pt}.rp .rail,.rp .mobileindex,.rp .toplinks,.rp .foot,.rp .actions,.rp .pnav{display:none}.rp .shell,.rp .prd-alone{padding:0}.rp .layout{display:block}.rp .hero{padding:10pt 0}.rp h1{font-size:29pt}.rp h2{font-size:21pt;break-after:avoid}.rp h3,.rp figcaption{break-after:avoid}.rp .chapter,.rp .prd-ch{padding:12pt 0}.rp .table-wrap{overflow:visible}.rp .table-wrap table{min-width:0}.rp .board,.rp tr,.rp .msg{break-inside:avoid}.rp .simstep[hidden]{display:none!important}}


.rp .flowsheet{padding:1rem clamp(12px,2.4vw,23px);background:var(--book);border:1px solid var(--rule);border-radius:4px}.rp .flowsheet svg{display:block;width:100%;height:auto;max-width:465px;margin:.55rem auto}.rp .flowsheet p{margin-bottom:0}
`
const indexEntries: [string,string][] = [["summary", "One-paragraph TL;DR"], ["interview", "The interview"], ["brief", "My AI brief"], ["evidence", "Evidence and context"], ["scope", "The first ride"], ["journey", "The rider journey"], ["drawings", "Five design boards"], ["prototype", "Try a pickup"], ["captain", "The captain’s workflow"], ["access", "Accessibility choices"], ["gtm", "Discoverability and GTM"], ["exceptions", "Failed pickups and recovery"], ["research", "Pilot and measures"], ["verdict", "My answer today"], ["prd", "Read the PRD"]]
const prdEntries: [string,string][] = [["prd-decision", "Decision and scope"], ["prd-owners", "Jobs, dependencies and decision rights"], ["prd-stories", "Prioritised requirements and acceptance tests"], ["prd-state", "State contract and data boundaries"], ["prd-a11y", "Accessibility and sample content"], ["prd-launch", "GTM and service readiness"], ["prd-metrics", "Instrumentation and pilot decision"], ["prd-safety", "Privacy, incident response and open decisions"]]

function bindRideStudy(root: HTMLElement) {
  const scenes = Array.from(root.querySelectorAll<HTMLElement>('[data-scene]'))
  const active = new Map(scenes.map(scene => [scene.dataset.scene!, scene]))
  function show(id: string, focus: boolean) {
    const panel = active.get(id)
    if (!panel) return
    for (const item of scenes) item.hidden = item !== panel
    if (focus) panel.querySelector<HTMLElement>('h3')?.focus()
  }
  function initial() {
    const prefix = '#rp-demo-'
    const hash = window.location.hash
    return hash.startsWith(prefix) && active.has(hash.slice(prefix.length)) ? hash.slice(prefix.length) : 'start'
  }
  const menus = Array.from(root.querySelectorAll<HTMLElement>('[data-index]'))
  const original = menus.map(menu => Array.from(menu.querySelectorAll<HTMLAnchorElement>('nav a')))
  function change(event: Event) {
    const target = event.target
    if (!(target instanceof HTMLSelectElement) || !target.hasAttribute('data-order')) return
    for (const [i, menu] of menus.entries()) {
      const links = [...original[i]]
      if (target.value === 'alpha') links.sort((a,b) => (a.textContent || '').localeCompare(b.textContent || '', 'en'))
      const nav = menu.querySelector('nav')!
      for (const link of links) nav.appendChild(link)
      menu.querySelector<HTMLSelectElement>('select')!.value = target.value
    }
  }
  function click(event: MouseEvent) {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    if (!(event.target instanceof Element)) return
    const link = event.target.closest<HTMLAnchorElement>('a')
    if (!link || !root.contains(link)) return
    const next = link.dataset.to
    if (next && active.has(next)) {
      event.preventDefault()
      show(next,true)
      return
    }
    const href = link.getAttribute('href') || ''
    if (href.startsWith('#rp-demo-') && active.has(href.slice(9))) show(href.slice(9), true)
    const menu = link.closest<HTMLDetailsElement>('details.mobileindex')
    if (menu) menu.open = false
  }
  function hashChanged() {
    if (window.location.hash.startsWith('#rp-demo-')) show(initial(),true)
  }
  root.dataset.enhanced = 'true'
  show(initial(),false)
  root.addEventListener('click',click)
  root.addEventListener('change',change)
  window.addEventListener('hashchange',hashChanged)
  return () => {
    root.removeEventListener('click',click)
    root.removeEventListener('change',change)
    window.removeEventListener('hashchange',hashChanged)
    delete root.dataset.enhanced
    for (const panel of scenes) panel.hidden = false
    for (const [i,menu] of menus.entries()) {
      const nav = menu.querySelector('nav')!
      for (const link of original[i]) nav.appendChild(link)
      menu.querySelector<HTMLSelectElement>('select')!.value = 'reading'
    }
  }
}


type BoardSpec = {
  title: string
  person: string
  note: string
  sketch: [string, string, string]
  wire: [string, string, string]
  screen: [string, string, string, string, string]
  focus: string
}

const boards: BoardSpec[] = [
  {
    title: 'Finding the option while booking', person: 'Rider · Booking',
    note: 'I put the entry after the pickup address. A setting buried under Profile asks people to know the solution before they can find it. A permanently open panel makes every ordinary booking longer.',
    sketch: ['From', 'Options', 'To'], wire: ['Pickup address', 'Pickup options', 'Destination'],
    screen: ['Book an auto', 'From: Training centre', 'Pickup options', 'Choose an entrance and how to meet.', 'To: Community hall'],
    focus: 'Pickup address → Pickup options, button → Destination. The option is available without location permission.'
  },
  {
    title: 'Choosing an entrance both people can name', person: 'Rider · Meeting point',
    note: 'A searchable text list replaced the draggable map pin. The selected row names the side and repeats what the captain will see before the rider confirms. The map can still help someone who wants it.',
    sketch: ['Gate 1 ?', 'Gate 2 / desk', 'same side?'], wire: ['Search by name', 'Gate 2 · Desk side', 'Confirm this point'],
    screen: ['Where will you meet?', 'Training centre · Gate 2', 'Use Gate 2, desk side', 'Beside the enquiry desk. No road crossing agreed.', 'Choose a different point'],
    focus: 'Place heading → entrance and side → full description → confirm or change. The whole name wraps at large type.'
  },
  {
    title: 'Reporting a blocked bay from the captain’s phone', person: 'Captain · Stationary vehicle',
    note: 'My first drawing gave the captain one big Arrived control. The wireframe added a second path for the day the bay is blocked. In the proposed screen, a new point needs the rider’s agreement before either app replaces the original.',
    sketch: ['Parked?', 'Bay blocked', 'Ask first'], wire: ['Agreed entrance', 'Parked here', 'Point unavailable'],
    screen: ['Can you stop here?', 'Gate 2 · Desk side', 'I’m parked at Gate 2', 'Only mark parked when the auto is stopped at the agreed bay.', 'Report a blocked point'],
    focus: 'Agreed point → I’m parked at Gate 2 → Report a blocked point. Neither action starts the trip.'
  },
  {
    title: 'Checking the person who turned up', person: 'Rider · Before boarding',
    note: 'I moved the private words behind a deliberate action and put the mismatch path on the same screen. A rider must be able to reject a match just as easily as accepting one. The parked report stays visible as a report.',
    sketch: ['Who is here?', 'Reveal words', 'Mismatch'], wire: ['Parked report', 'Private check', 'Problem or help'],
    screen: ['Check your pickup', 'Captain reports parked', 'Reveal my check words', 'Ask the captain to say the words first. Keep your trip-start code private.', 'Different gate or captain'],
    focus: 'Parked status → Reveal my check words → Different gate or captain → help. No secret in an unsolicited announcement.'
  },
  {
    title: 'Ending the trip at the right entrance', person: 'Rider · Drop-off',
    note: 'I separated arrival, fare and feedback. The entrance is an agreement between people; a charge comes from the trip ledger. A passenger should be able to challenge either after the ride without keeping a meter running.',
    sketch: ['Which gate?', 'Fare', 'Report'], wire: ['Destination entrance', 'Fare and method', 'Help with trip'],
    screen: ['Your drop-off', 'Community hall · Main desk', 'Review agreed entrance', 'Sample fare ₹84 · Pay in app. Your receipt appears when the trip ends.', 'Report another entrance'],
    focus: 'Destination → agreed entrance → change or report → fare → help. The rider can reopen the trip from history.'
  }
]

function StreetDrawing() {
  return <figure className="street">
    <svg viewBox="0 0 360 185" role="img" aria-labelledby="rp-st-title rp-st-desc">
      <title id="rp-st-title">The same gate, two sides</title><desc id="rp-st-desc">A pen sketch of an auto at a gate and the enquiry desk across a dividing curb. Reporting the same gate name leaves the side unresolved.</desc>
      <g fill="none" stroke="currentColor" strokeWidth="2.15" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 133 Q109 121 210 131 T349 128 M12 139 Q106 128 199 138 T349 134" />
        <path d="M177 118 L180 56 Q216 46 255 52 L257 119 M183 58 L183 112 M247 58 L249 111 M172 54 L174 44 Q216 35 261 42 L262 52 Z"/>
        <path d="M192 110 L193 86 L232 83 L231 112 M186 85 L235 80 L238 86 L189 90 Z M202 92 L203 108 M222 91 L221 108"/>
        <path d="M35 105 L41 75 Q49 66 81 66 L101 73 L111 90 L125 97 L126 109 L111 113 M41 76 L36 91 L30 99 L30 111 L44 114 M62 115 L95 112 M47 76 L66 73 L65 92 L42 95 Z M72 74 L86 75 L92 91 L72 91 Z M91 75 L99 78 L107 90 L97 90 Z M34 100 L65 99 L63 109 M72 97 L91 97"/>
        <ellipse cx="53" cy="113" rx="9" ry="10"/><ellipse cx="104" cy="110" rx="8" ry="9"/><path d="M51 110 L55 115 M102 107 L106 112"/>
        <path d="M267 118 L268 80 L279 78 L281 116 M287 116 L287 81 M294 116 L294 81 M301 115 L301 80 M308 115 L308 80 M314 114 L315 78 M281 85 L323 80 M282 106 L322 102"/>
      </g>
      <g fill="none" stroke="var(--rp-accent)" strokeWidth="1.8" strokeLinecap="round">
        <path d="M74 53 Q73 37 99 32 M94 30 L101 32 L97 37 M219 68 Q244 67 269 55 M261 55 L270 54 L265 62"/>
        <path d="M53 158 Q116 146 185 154" strokeDasharray="4 5"/>
      </g>
      <g fill="var(--rp-accent)" fontFamily="Georgia,serif" fontStyle="italic" fontSize="15"><text x="96" y="27">the captain</text><text x="268" y="49">the desk</text><text x="76" y="175">Which side of the gate?</text></g>
    </svg><figcaption>Both phones can say “arrived.”</figcaption>
  </figure>
}

const conversation = [
 ['Give me one ride to design. Where does it start and end?', 'A blind rider leaves a training centre in Mumbai in the evening. They want an auto to a community hall. Both buildings have more than one entrance.'],
 ['What does the rider already know, and what can go wrong?', 'They know the enquiry desk by Gate 2. The captain knows the location pin. The pin could bring the auto to the other side of the gate. Both can honestly say they are there.'],
 ['Change one assumption. What if a phone call is impossible?', 'Make the street noisy and the phone muted. Now give the rider a text path. A message can agree a meeting point; it still cannot show which person sent it from the curb.'],
 ['What if nobody knows this option exists?', 'One rider heard about it from a mobility trainer. Another stopped opening ride apps last year. Start one journey on a public page, the other in normal booking. Let both check coverage before they commit.'],
 ['What should I refuse to assume?', 'Do not assume a sighted companion, headphones, a working data connection, permission to share a disability, or a staffed desk at every gate. Treat each assumption as a research question.']
]
function ChatBrief() {
  return <figure className="rpchat"><figcaption>My scenario exercise with AI</figcaption>
    <p className="small">Illustrated Q&amp;A · Fictional brief, reconstructed for this study</p>
    <ol>{conversation.map(([question,answer])=><li key={question}>
      <div className="msg asked"><strong>Yash</strong><p>{question}</p></div>
      <div className="msg answered"><strong>AI scenario builder</strong><p>{answer}</p></div>
    </li>)}</ol>
  </figure>
}

function Sketch({b,index}:{b:BoardSpec,index:number}) {
  return <svg className="sketch-phone" viewBox="0 0 165 205" aria-hidden="true">
    <path d="M19 7 Q76 4 142 8 L146 191 Q101 199 22 193 Z" className="pencil-paper"/>
    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M38 22 Q76 18 125 22 L128 169 Q105 175 38 171 Z M36 25 L39 169 M41 174 Q89 176 127 172" strokeWidth="1.8"/>
      <path d="M67 28 L93 27 M48 64 Q78 62 117 62 M47 70 L86 68 M46 84 Q87 81 120 83 L120 106 L46 108 Z M49 145 L111 143 M51 150 L86 149 M72 163 L94 162" strokeWidth="1.05"/>
      <path d="M13 116 Q25 103 43 98 M36 96 L44 98 L40 104" stroke="var(--rp-accent)" strokeWidth="1.65"/>
    </g>
    <g fill="currentColor" fontFamily="Georgia,serif" fontStyle="italic" fontSize="11.8"><text x="45" y="48" transform="rotate(-2 45 48)">{b.sketch[0]}</text><text x="50" y="98" transform="rotate(-2 50 98)">{b.sketch[1]}</text><text x="47" y="130" transform="rotate(1 47 130)">{b.sketch[2]}</text></g>
    <text x="28" y="187" fontSize="9" fontFamily="monospace" fill="var(--rp-accent)">study {String(index+1).padStart(2,'0')} / paper</text>
  </svg>
}
function DesignBoards(){
  return <div className="boards">{boards.map((b,i)=><figure className="board" key={b.title}>
    <figcaption><span className="small">{b.person}</span><h3>{b.title}</h3></figcaption>
    <div className="triptych">
      <div className="stage"><strong>Pen sketch</strong><div className="sketch-bg"><Sketch b={b} index={i}/></div><span className="sr">Sketch labels: {b.sketch.join(', ')}.</span></div>
      <div className="stage"><strong>Low fidelity</strong><div className="wire"><i aria-hidden="true"/><span className="wline" aria-hidden="true"/>{b.wire.map(t=><span className="wire-item" key={t}>{t}</span>)}<span className="wline short" aria-hidden="true"/></div></div>
      <div className="stage"><strong>Proposed screen</strong><div className="screen"><i aria-hidden="true"/><small>{b.person.split(' · ')[0]} view</small><b>{b.screen[0]}</b><span className="place">{b.screen[1]}</span><span>{b.screen[3]}</span><span className="mock-primary">{b.screen[2]}</span><span className="mock-secondary">{b.screen[4]}</span></div></div>
    </div><p>{b.note}</p><p className="order"><strong>Reading order.</strong> {b.focus}</p>
  </figure>)}</div>
}

function FlowSheet() {
  return <figure className="flowsheet">
    <figcaption><strong>My first pass on paper</strong></figcaption>
    <svg viewBox="0 0 360 347" role="img" aria-labelledby="rp-flow-title rp-flow-desc">
      <title id="rp-flow-title">Hand-drawn pickup flow, with a way out</title>
      <desc id="rp-flow-desc">Find the option, agree the entrance, then wait for a parked report. In person, check the assigned captain. A verified meeting proceeds to ordinary trip start; uncertainty goes to help, rematch, or a fee-free exit.</desc>
      <g fill="var(--book)" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M16 20 Q98 16 156 20 L155 72 L16 75 Z"/><path d="M204 21 L344 18 L346 72 L203 74 Z"/>
        <path d="M205 108 Q267 102 341 106 L345 160 L204 162 Z"/><path d="M17 108 L155 105 L158 162 L17 165 Z"/>
        <path d="M15 221 L154 218 L157 272 L15 274 Z"/><path d="M204 220 L342 217 L347 273 L204 275 Z"/>
      </g>
      <g fill="none" stroke="var(--rp-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M161 45 Q179 40 197 45 M189 39 L198 45 L189 50 M274 77 Q271 89 275 100 M269 93 L275 101 L280 93"/>
        <path d="M198 132 Q182 129 164 135 M171 128 L163 135 L173 139"/>
        <path d="M75 169 Q72 187 75 213 M68 204 L75 214 L81 205"/>
        <path d="M142 166 Q207 178 262 212 M257 202 L263 213 L252 209"/>
        <path d="M245 281 Q233 293 213 295 M219 290 L212 295 L223 298" strokeDasharray="4 3"/>
      </g>
      <g fill="currentColor" fontFamily="Georgia,serif" fontSize="15" fontStyle="italic">
        <text x="29" y="43">Find the option</text><text x="29" y="61">Can I use it here?</text>
        <text x="215" y="44">Agree the point</text><text x="215" y="62">Gate 2, desk side</text>
        <text x="215" y="130">Captain reports</text><text x="215" y="149">parked at Gate 2</text>
        <text x="29" y="131">Check in person</text><text x="29" y="150">Same captain?</text>
        <text x="27" y="243">Rider agrees</text><text x="27" y="261">Then start trip</text>
        <text x="216" y="242">Help or rematch</text><text x="216" y="261">Fee-free exit</text>
      </g>
      <g fill="var(--rp-accent)" fontFamily="Georgia,serif" fontStyle="italic" fontSize="14"><text x="26" y="194">yes</text><text x="193" y="173">unsure</text><text x="48" y="321">a new match needs a new check</text></g>
    </svg><p className="small">The branch I kept in every version is the one labelled “unsure.” Reporting arrival cannot move the rider past it.</p>
  </figure>
}


type Action = readonly [string, string]
type Scene = {name:string, detail:string, state:string, actions:Action[]}
const scenes: Record<string,Scene> = {
 start:{name:'Book an auto',state:'Ordinary booking',detail:'From: Training centre. To: Community hall. You can set a named entrance before reviewing the fare.',actions:[['Pickup options','options'],['I heard about this outside the app','public']]},
 public:{name:'Check the route before you travel',state:'Public availability',detail:'In this example, the training-centre Gate 2 desk is staffed on weekdays from 4 to 8 pm. It is 6:10 pm. No account is needed to check hours. The app will check again at booking.',actions:[['Try this pickup in booking','options'],['What if the desk is closed?','closed'],['Back to booking','start']]},
 closed:{name:'Staffed pickup unavailable',state:'Coverage changed',detail:'The desk is closed. A host cannot verify a pickup now. The rider may choose an ordinary ride or leave. We would show the usual fare and conditions before an ordinary booking.',actions:[['Return to ordinary booking','start'],['Restart the open-site example','public']]},
 options:{name:'Choose a pickup point',state:'Supported point',detail:'Gate 2, enquiry-desk side. Choose this entrance or check the restrictions. Both apps will use the same named point. No location permission is needed for this selection.',actions:[['Use Gate 2, desk side','contact'],['Check coverage and hours','public'],['Back to booking','start']]},
 contact:{name:'Choose what to tell your captain',state:'One-trip permission',detail:'Preview: “Please message me when parked at Gate 2, desk side.” Only the assigned captain sees this optional instruction. The meeting point is shared for the ride either way.',actions:[['Share this message once','quoteNote'],['Share the meeting point only','quotePlain'],['Change pickup point','options']]},
 quoteNote:{name:'Review the ride',state:'Fare and consent',detail:'Auto · ₹84 example fare · pay in app. Gate 2, desk side → Community hall, main desk. Optional instruction: please message when parked. No extra pilot fee.',actions:[['Request sample auto','waiting'],['Edit my instruction','contact'],['Back to booking','start']]},
 quotePlain:{name:'Review the ride',state:'Fare and consent',detail:'Auto · ₹84 example fare · pay in app. Gate 2, desk side → Community hall, main desk. No optional contact instruction will be shared. No extra pilot fee.',actions:[['Request sample auto','waiting'],['Edit my instruction','contact'],['Back to booking','start']]},
 waiting:{name:'Captain assigned',state:'Waiting for a parked report',detail:'Captain Ravi · Auto · Gate 2, desk side. The auto has not been verified. In this demo you choose which report arrives next.',actions:[['Simulate a parked report','parked'],['Simulate loss of connection','offline'],['Cancel this pickup','cancel'],['Help with this pickup','help']]},
 offline:{name:'Connection interrupted',state:'Last known status',detail:'Last updated at 6:18 pm: captain assigned. There is no fresh arrival or start confirmation. Rechecking uses the same trip reference. No new request is created.',actions:[['Simulate connection restored','waiting'],['See offline help options','offlineHelp']]},
 offlineHelp:{name:'Offline help options',state:'No message delivered',detail:'If network voice is available, use a normal phone call to the verified support or emergency service. With no working connectivity, a pre-agreed staffed desk can offer local assistance. This demo cannot place calls.',actions:[['Back to connection status','offline']]},
 parked:{name:'Your captain reports being parked',state:'Pickup unverified',detail:'Gate 2, desk side. Meet only at the agreed point. Your captain should give the check words first. You can choose a different way to verify or report a problem.',actions:[['Reveal my sample check words','words'],['Use the staffed desk instead','host'],['Different gate or captain','mismatch'],['Help with this pickup','help']]},
 words:{name:'Your private pickup check',state:'Revealed on request',detail:'Example words: mango, river. Compare privately with the words the assigned captain gives in person. These sample words cannot start a ride. If anything feels wrong you can refuse.',actions:[['I met the captain and the check matches','verified'],['The words or person do not match','mismatch'],['Use the staffed desk','host']]},
 host:{name:'Check with the staffed desk',state:'Alternative in-person check',detail:'At the audited desk a trained host checks the stopped auto and assigned captain and communicates the result in the format you agreed. A remote message cannot verify the vehicle. What happened?',actions:[['Host checked in person and I agree','verified'],['Host is unavailable or I am unsure','mismatch']]},
 mismatch:{name:'Pause the pickup',state:'No verified boarding',detail:'Stay at your known point if it is safe. Do not board an uncertain vehicle. A different entrance requires your agreement. Choose support, a new captain, or a fee-free exit.',actions:[['See a proposed replacement point','alternative'],['Request a new captain','rematch'],['Contact pilot support','help'],['Cancel without a pickup fee','cancel']]},
 alternative:{name:'Review the proposed point',state:'Agreement needed',detail:'Example: Gate 2, covered desk on the same side. Original pickup stays in force until you agree. If you cannot identify the alternative, decline it. A new in-person check is still required.',actions:[['Decline and return to my original point','mismatch'],['Agree and check at the covered desk','altcheck']]},
 altcheck:{name:'Covered desk · verification needed',state:'New point agreed',detail:'The captain meets you at the covered desk. A trained host checks the active assignment and stationary vehicle here. Confirm only if that actually happened and you agree.',actions:[['Verified here and I agree','verified'],['I cannot verify this pickup','mismatch']]},
 rematch:{name:'New captain, new check',state:'Prior assignment expired',detail:'Captain Leena is now assigned. The previous captain and pickup words are invalid. Wait for this captain’s parked report before checking again.',actions:[['Simulate new captain parked','newParked'],['No longer want this ride','cancel']]},
 newParked:{name:'Leena reports being parked',state:'New assignment unverified',detail:'Gate 2, desk side. Compare a fresh check privately, or use the staffed desk. The previous captain’s words must not work here.',actions:[['Reveal the new sample words','newWords'],['Use staffed check','host'],['Something is wrong','mismatch']]},
 newWords:{name:'New private pickup check',state:'Revealed on request',detail:'Example words for the replacement: lotus, paper. Your assigned captain should give them first in person. Continue only if you have met and agree.',actions:[['I met the new captain and the check matches','verified'],['Mismatch or unsure','mismatch']]},
 help:{name:'Choose help',state:'Support options',detail:'For a meeting or fare issue, choose private text or a masked support call. For immediate danger use the separate emergency route. This demonstration sends no message and makes no call.',actions:[['Preview text support','support'],['Preview emergency route','emergency'],['Cancel the pickup without a fee','cancel']]},
 support:{name:'Pickup support case',state:'Illustrative acknowledgement',detail:'A human agent would see the active assignment and agreed point. They can arrange a rematch or a fee-free exit. A sent message alone must never appear as a human acknowledgement.',actions:[['Arrange a rematch','rematch'],['End the attempt','cancel']]},
 emergency:{name:'Emergency assistance',state:'Preview only',detail:'A live app must show accessible emergency contact routes, distinguish a sent request from acknowledgement, and offer a direct calling route if available. This offline demonstration never contacts emergency services.',actions:[['Back to pickup help','help']]},
 verified:{name:'Pickup verified',state:'Trip has not started',detail:'The meeting check is complete. The ordinary trip-start authorisation still applies to the current assignment. A check alone cannot start billing. You may still decline.',actions:[['Simulate separate trip-start authorisation','riding'],['Something changed before boarding','mismatch']]},
 riding:{name:'Trip in progress',state:'Destination confirmed',detail:'Community hall, main desk entrance. Trip summaries are available on demand. No automatic public reading of your destination. The safety route stays available during the live trip.',actions:[['Review the agreed drop-off','drop'],['Preview in-trip help','tripHelp']]},
 tripHelp:{name:'In-trip help',state:'Active ride',detail:'Use the existing emergency pathway for immediate danger, or contact support by text or call about the journey. Help must not secretly end the ride. This demo sends nothing.',actions:[['Return to the active ride','riding']]},
 drop:{name:'Community hall, main desk',state:'Review drop-off',detail:'The captain checks that the stopping place is the agreed entrance. If a gate is shut, choose an alternative together and review any price change before committing.',actions:[['Simulate ride ended at the agreed entrance','receipt'],['The entrance is closed','dropIssue']]},
 dropIssue:{name:'Agree a different drop-off',state:'Change pending',detail:'The captain proposes the staffed side entrance, with the same example fare. The destination remains the main desk unless you agree. Support stays available.',actions:[['Agree and simulate ride ended','receipt'],['Decline and reach support','tripHelp']]},
 receipt:{name:'Ride receipt',state:'Completed',detail:'Illustrative receipt: ₹84 total. ₹84 paid in app. ₹0 balance. Check the stopping place, charge or experience from trip history, without restarting the booking.',actions:[['Report a fee or entrance problem','report'],['Restart the demonstration','start']]},
 report:{name:'Private trip report',state:'After the ride',detail:'A real case would retain the trip reference, selected issue and your chosen reply channel. There is no need to disclose a disability to challenge a fare. Example only; no report is sent.',actions:[['Back to receipt','receipt'],['Restart the demonstration','start']]},
 cancel:{name:'Pickup cancelled',state:'Attempt saved in history',detail:'₹0 pilot pickup cancellation fee. The assignment and check are expired. You can still report a wrong gate, refusal or wait charge against this attempt.',actions:[['Preview help for this cancelled pickup','cancelHelp'],['Restart the demonstration','start']]},
 cancelHelp:{name:'Help for a cancelled pickup',state:'No active booking',detail:'Support can review the cancelled attempt and its fees. A new trip must be explicitly booked. No old verification or destination carries over automatically.',actions:[['Back to cancelled attempt','cancel'],['Restart the demonstration','start']]}
}
function PickupDemo() {
  return <section className="sim" aria-label="Interactive sample ride">
    <p className="simlabel">Practice ride · fictional data</p>
    {Object.entries(scenes).map(([id,s])=><section className="simstep" key={id} id={'rp-demo-'+id} data-scene={id}>
      <span className="state">{s.state}</span><h3 tabIndex={-1}>{s.name}</h3><p>{s.detail}</p>
      <div className="actions">{s.actions.map(([label,target],i)=><a className={i===0?'action first':'action'} href={'#rp-demo-'+target} key={label} data-to={target}>{label}</a>)}</div>
    </section>)}
  </section>
}



function ChapterIndex() {
  return <div data-index="">
    <label className="sorter">Sort sections<select data-order="" defaultValue="reading"><option value="reading">Reading order</option><option value="alpha">A–Z</option></select></label>
    <nav className="idx" aria-label="Case study sections">{indexEntries.map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}</nav>
  </div>
}

function Requirements() {
  return <><nav className="pnav" aria-label="PRD sections">{prdEntries.map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}</nav>
  <section className="prd-ch" id="prd-decision"><h3>Decision and scope</h3>
<p><strong>Product requirements document · Proposed pilot v1 · Yash Mahadik · 8 December 2026.</strong> Decision requested: fund discovery and a supervised trial of named-point auto pickups, with separate release gates for the core app. The consumer, captain, payments and safety teams must jointly sign off the pickup-to-trip-start boundary. Nothing in this specification describes a deployed Rapido feature unless explicitly attributed.</p>
<p><strong>Problem.</strong> A rider can book an auto successfully while remaining unable to determine where to wait, who arrived and what to do when the two sides disagree. Potential riders may also have no reason to discover a service they previously could not use. A successful trip preserves the rider’s control over assistance, disclosure, payment and the decision to board.</p>
<p><strong>Scope.</strong> Accessible ordinary booking, tracking, cancellation, receipts and help are baseline work. Trial the additional meeting service for eligible auto requests at two audited Mumbai pickup areas, supported destination entrances and published staffed hours. A consenting, trained captain and a working support route are required. Desktop web is a discovery and practice surface. Bikes, unattended automatic boarding, turn-by-turn walking guidance, mandatory disclosure and national promotion are outside this trial. Ordinary service remains available on its usual terms when a pilot trip is unavailable.</p>
</section>
<section className="prd-ch" id="prd-owners"><h3>Jobs, dependencies and decision rights</h3>
<div className="table-wrap" role="region" aria-label="Jobs, dependencies and decision rights table" tabIndex={0}><table>

<thead>
<tr>
<th scope="col">Person or team</th>
<th scope="col">Job and authority</th>
</tr>
</thead>
<tbody>
<tr>
<td>Rider</td>
<td>Check availability before leaving, choose and correct a place, control communication and disclosure, recognise the assignment and decline a boarding. A companion may assist at the rider’s invitation.</td>
</tr>
<tr>
<td>Captain</td>
<td>Receive the same entrance, state when parked, propose an approved alternative, conduct a check while stopped and report a refusal or blocked bay. No unilateral substitution of pickup or fare.</td>
</tr>
<tr>
<td>Site owner and host</td>
<td>Audit the side and landmark; maintain opening hours, supported formats and a fallback point. An authorised, trained host can check the assignment and vehicle in person with consent.</td>
</tr>
<tr>
<td>City operations and support</td>
<td>Own rosters, captain training, wait reimbursement and accessible text/call queues. Watch active trips through disruptions and own cases through resolution.</td>
</tr>
<tr>
<td>Product, design and engineering</td>
<td>Own task definitions, accessibility of rider and captain surfaces, state consistency, translation and usability release gates. Payments owns the fare ledger, fee suppression and reconciliation.</td>
</tr>
<tr>
<td>Accessibility lead, blind co-designers and safety lead</td>
<td>Accessibility lead can block a release for a critical path failure. Safety duty lead can suspend a site or path immediately. Rider advisers are paid and can dissent; record unresolved issues.</td>
</tr>
<tr>
<td>Growth and privacy</td>
<td>Growth owns truthful public availability, community recruitment and attribution. Privacy reviews data flows, access, deletion and incident exceptions before field exposure.</td>
</tr>
</tbody>
</table></div>
</section>
<section className="prd-ch" id="prd-stories"><h3>Prioritised requirements and acceptance tests</h3>
<p>All P0 rows block the relevant live pilot journey. P1 is a subsequent saving or scaling convenience. These are proposed pass conditions for a team to test, rather than observed results.</p>
<div className="table-wrap" role="region" aria-label="Prioritised requirements and acceptance tests table" tabIndex={0}><table>

<thead>
<tr>
<th scope="col">ID</th>
<th scope="col">Requirement</th>
<th scope="col">What QA or a participant must be able to do</th>
</tr>
</thead>
<tbody>
<tr>
<td>P0-01</td>
<td>Find availability</td>
<td>From an external plain-text link, identify the site, hours, staffing and supported mode before signing in. An expired or closed link shows the reason and alternatives. Demo uses fictional data.</td>
</tr>
<tr>
<td>P0-02</td>
<td>Discover in the ordinary app</td>
<td>From a fresh booking with location denied, find “Pickup options” after the pickup address, search by text, select entrance and side, then return to fare review with the selection intact. A deep link survives sign-in and revalidates eligibility.</td>
</tr>
<tr>
<td>P0-03</td>
<td>Sign in and pay accessibly</td>
<td>With TalkBack and VoiceOver, enter or paste an account code, correct an error and request a new code. Preserve a pending intent. Read payment amount and method; handle return from a payment app or accessible alternate method without creating another booking or charge.</td>
</tr>
<tr>
<td>P0-04</td>
<td>Control instructions</td>
<td>Preview exactly what the assigned captain sees. Default to no optional disclosure. Edit or clear this trip’s instruction. Withdrawing it stops further display; explain that a message already seen cannot be recalled. No medical declaration.</td>
</tr>
<tr>
<td>P0-05</td>
<td>Make one booking</td>
<td>Repeated requests carrying the same booking-intent key return one outcome. Show fare, product, point and hours before commitment. Do not silently move a rider to a different product or price after loss of supply.</td>
</tr>
<tr>
<td>P0-06</td>
<td>Reconcile both ends</td>
<td>Rider and captain read the same versioned point and side. Parked is a captain report, GPS is a location estimate, verification is a separate event. A newer agreed place replaces the old place on both devices.</td>
</tr>
<tr>
<td>P0-07</td>
<td>Establish a meeting</td>
<td>With a live assignment, reveal a match-specific check on demand. Captain gives words first in person, rider compares and can refuse. Support or host can offer an equivalent accessible route. Neither words alone nor a remote text unlocks trip start.</td>
</tr>
<tr>
<td>P0-08</td>
<td>Recover from failure</td>
<td>“Different gate,” “Wrong captain,” “Need help” and “Cancel pickup” are accessible during waiting. Pause disputed wait charges. Offer fee-free pilot pickup cancellation or consensual rematch. A new match expires the prior check and removes old captain access.</td>
</tr>
<tr>
<td>P0-09</td>
<td>Ride and exit</td>
<td>The ordinary start control plus valid pilot verification are required to start a pilot ride. Explicitly announce trip state; keep help and optional sharing available. Agree to changed drop-off and any changed fare before committing. Keep dispute access after ending.</td>
</tr>
<tr>
<td>P0-10</td>
<td>Maintain service parity</td>
<td>Text alternatives exist for every required visual or audio-only action. Check words are never spoken automatically. Accessible safety escalation, cancellation and support remain reachable after app resume, network loss or failed handoff. Show delivery uncertainty honestly.</td>
</tr>
<tr>
<td>P0-11</td>
<td>Operate and audit a site</td>
<td>Staff can withdraw a point immediately, remove public availability, stop new matches and identify affected active trips for human follow-up. No “host available” message without an active roster.</td>
</tr>
<tr>
<td>P0-12</td>
<td>Protect trip and payment state</td>
<td>Duplicate and out-of-order events cannot revive a cancelled assignment, reuse a challenge, start an unverified pilot ride or double-charge. Interrupted payments remain pending until reconciled by the payment service.</td>
</tr>
<tr>
<td>P1-01</td>
<td>Save a preference</td>
<td>On explicit opt-in, allow a rider to save contact preference and language, review them on each ride and delete them without losing ordinary booking access.</td>
</tr>
<tr>
<td>P1-02</td>
<td>Scale distribution</td>
<td>Add locally tested place aliases, partner referral links and additional accessible tutorials after eligible supply and human support can sustain new demand.</td>
</tr>
</tbody>
</table></div>
</section>
<section className="prd-ch" id="prd-state"><h3>State contract and data boundaries</h3>
<p>A place has a stable ID, language labels, side, hours, staffing, status, version, owner and last audit. A trip stores an agreed point version, a booking-intent ID, the active assignment version, the rider’s chosen contact instruction and its consent scope. Identity checks and ordinary trip-start credentials are separate. Use service-generated, assignment-bound short-lived checks, attempt limits and invalidation on replacement, cancellation or expiry. Security review must define threat model and expiry duration before street trials. A phrase can be overheard; a captain screenshot or device location is insufficient on its own.</p>
<div className="table-wrap" role="region" aria-label="State contract and data boundaries table" tabIndex={0}><table>

<thead>
<tr>
<th scope="col">From</th>
<th scope="col">Authorised event</th>
<th scope="col">Next state and guard</th>
</tr>
</thead>
<tbody>
<tr>
<td>Quote</td>
<td>Rider accepts current fare and eligible point</td>
<td>Requested. Snapshot quote, point and scope. If stale, request fresh consent.</td>
</tr>
<tr>
<td>Requested</td>
<td>Matching service finds trained eligible captain</td>
<td>Assigned. Issue new assignment version and accessible details. No supply leads to an explicit unavailable state.</td>
</tr>
<tr>
<td>Assigned</td>
<td>Assigned captain confirms parked</td>
<td>Parked, unverified. GPS alone never starts a wait penalty or a trip.</td>
</tr>
<tr>
<td>Parked</td>
<td>Either side reports disagreement</td>
<td>Resolving. Freeze disputed wait charges, keep original place, allow a proposed replacement awaiting rider agreement.</td>
</tr>
<tr>
<td>Parked or resolving</td>
<td>Rider confirms the active in-person check, or authorised host records in-person verification and rider affirms in an agreed format</td>
<td>Pickup verified. Wrong words, timeout or changed assignment block transition. Recheck if circumstances change.</td>
</tr>
<tr>
<td>Pickup verified</td>
<td>Ordinary start authorisation succeeds for this assignment</td>
<td>In trip. Duplicate events produce one start. Safety assistance stays reachable.</td>
</tr>
<tr>
<td>Any pre-start state</td>
<td>Rider ends attempt or consents to rematch</td>
<td>Cancelled with pilot pickup fee waived, or requested with new assignment lifecycle. Prior check expires.</td>
</tr>
<tr>
<td>In trip</td>
<td>Captain ends ride at agreed stop following normal trip process</td>
<td>Completed; fare ledger owns payment status. A missing optional arrival acknowledgement cannot keep billing open.</td>
</tr>
<tr>
<td>Any active state</td>
<td>Duty lead suspends site or a rider requests safety help</td>
<td>Safety case runs alongside the trip state. Preserve human contact, recovery and a traceable resolution; never infer “assisted” from a sent message.</td>
</tr>
</tbody>
</table></div>
<p>Delay and replay test: a captain reports parked, the rider rematches, then the old captain’s verification arrives late. The server must reject the stale assignment, preserve the new match and add no charge. Offline screens show last-confirmed state and timestamp, permit non-destructive retries and must never claim a check succeeded until acknowledged. Reconcile across mobile app restart. Stored identifiers must allow deduplication without putting passenger names or precise coordinates into the growth dashboard.</p>
</section>
<section className="prd-ch" id="prd-a11y"><h3>Accessibility and sample content</h3>
<p><strong>Required native tests.</strong> Use real Android/TalkBack and iOS/VoiceOver devices on supported OS versions, one low-memory Android, dark and light appearance, strongest supported text scaling, zoom, external keyboard, refreshable braille where supported and three languages. Exercise sign-in, permission denial, place search, payment-app return, matched captain, live status, cancellation, safety help and receipts. Require meaningful labels and roles, logical traversal, focus restoration, inline errors with a recovery action and no map-only, colour-only, voice-only, timed-only or drag-only essential task. Support completing the task after a code expires. Test with speech muted and with devices that interrupt audio.</p>
<p><strong>Visual and touch targets.</strong> Use WCAG 2.2 AA as the web design target, including normal text contrast of at least 4.5:1, meaningful non-text contrast, visible focus and reflow at 320 CSS pixels. Use at least 48 dp for native Android targets and aim for at least 44 pt on iOS with spacing and platform review. Avoid continuously announcing ETA updates. Keep enough operable time for consent and a way to request assistance when a timed security step expires. Automated checks inform the review; people using assistive technology must complete the tasks. <a href="https://www.w3.org/TR/WCAG22/">WCAG 2.2</a> · <a href="https://developer.android.com/guide/topics/ui/accessibility/apps">Android</a> · <a href="https://developer.apple.com/design/human-interface-guidelines/accessibility">Apple</a></p>
<p><strong>Copy contract.</strong> On captain report: “Your captain reports being parked at Gate 2, desk side. You can check the pickup or report a different gate.” On stale data: “Last updated at 6:18 pm. We’re checking the connection.” On mismatch: “The words don’t match. Stay at your meeting point if it is safe. Get help or cancel this pickup without a fee.” Avoid “your driver is beside you.” A hardware vibration, screen colour or device proximity never communicates a verified state alone.</p>
</section>
<section className="prd-ch" id="prd-launch"><h3>GTM and service readiness</h3>
<div className="table-wrap" role="region" aria-label="GTM and service readiness table" tabIndex={0}><table>

<thead>
<tr>
<th scope="col">Phase</th>
<th scope="col">Work and owner</th>
<th scope="col">Exit criterion</th>
</tr>
</thead>
<tbody>
<tr>
<td>Discovery</td>
<td>Research recruits paid blind and low-vision co-designers, people who stopped using ride apps, deafblind participants with their chosen support and captains. City ops walks each entrance with local participants.</td>
<td>Accessible consent and payment; written list of failed jobs and accessible alternatives. Site owner signs off landmark, legal stopping place, fallback and operating hours.</td>
</tr>
<tr>
<td>Dry run</td>
<td>Engineering, safety and local hosts rehearse correct match, wrong gate, stale check, blocked bay, no data and closed desk on stationary vehicles. Growth drafts public page, partner message, audio and transcripts.</td>
<td>No open critical blockers; reachable text and voice support; actors can find the service without a facilitator driving their phone.</td>
</tr>
<tr>
<td>Invite-only supervised pilot</td>
<td>City lead activates two sites within staffed hours. Consent-aware partner links, accessible store copy and in-product discovery direct to live availability. Fund accessible transport home if an attempt ends.</td>
<td>Weekly review of demand, independent discovery, verified pickups, rider control, equity and pilot cost; halt criteria take precedence.</td>
</tr>
<tr>
<td>Limited expansion</td>
<td>Growth invites additional neighbourhoods only after ops verifies supply and support; publish route and language limits.</td>
<td>Two consecutive review windows pass proposed gates, accessibility lead and safety lead agree, and a rollback drill succeeds.</td>
</tr>
</tbody>
</table></div>
<p>Match promotion to availability. Pause partner outreach, remove closed sites from the availability page and notify booked riders through their chosen channel when a point closes. Keep public copy readable without installing, logging in or scanning a QR code. Publish only participating partners who have explicitly agreed. Provide a staffed feedback route for people who never completed onboarding.</p>
</section>
<section className="prd-ch" id="prd-metrics"><h3>Instrumentation and pilot decision</h3>
<p><strong>Event contract.</strong> Log availability viewed, offer rendered, option opened, coverage checked, quote accepted, supply unavailable, captain assigned, parked reported, mismatch, help requested, help acknowledged, pickup verified, trip started, trip completed, fee challenged and fee resolved. Record anonymous or pseudonymous attempt IDs with deduplicating event IDs, assignment version, site, coarse time band and channel where consent permits. Never log check words, disability label, free-text instructions, recordings, precise tracks or contact numbers in discovery analytics. Review aggregate performance by language, platform, site and entry route; do not infer disability from device settings. Voluntary self-described research segments require separate consent and small-cell suppression.</p>
<div className="table-wrap" role="region" aria-label="Instrumentation and pilot decision table" tabIndex={0}><table>

<thead>
<tr>
<th scope="col">Measure</th>
<th scope="col">Definition</th>
<th scope="col">Proposed decision criterion</th>
</tr>
</thead>
<tbody>
<tr>
<td>Unaided findability</td>
<td>Participants finding pickup options and correctly stating availability within two minutes / all assigned that task; report public and app entry separately.</td>
<td>Initial target 8 of 10 per entry path. A small task study identifies failure, not a population rate.</td>
</tr>
<tr>
<td>Verified pickup</td>
<td>Unique eligible pilot requests with a valid pickup check followed by a valid start / all unique eligible pilot requests in the window. Eligibility uses published site, time, mode and requested itinerary before supply checks.</td>
<td>Proposed 85% or higher over two consecutive staffed weeks, each with at least 30 eligible requests. Missing and no-supply attempts remain in denominator. Report numerator and denominator.</td>
</tr>
<tr>
<td>Rider control</td>
<td>Optional follow-up asks whether the rider could choose how to meet, refuse a check and reach help.</td>
<td>Review negative accounts individually, report response rate and missing responses. Chosen human assistance is a valid success path.</td>
</tr>
<tr>
<td>Harm and recovery</td>
<td>Suspected wrong-vehicle boarding, missing emergency route, privacy exposure, unresolved refusal, disputed waiting fee and time to human acknowledgement.</td>
<td>One serious suspected boarding, critical emergency-path failure or sensitive disclosure pauses the affected path immediately. Two unacknowledged pilot help requests past two minutes in a shift suspend new offers there until covered.</td>
</tr>
<tr>
<td>Economics and repeat</td>
<td>Incremental staffed hours, captain compensation, training and support per verified pickup; separately report repeat among riders with another eligible trip opportunity.</td>
<td>Cost is a planning input. Review finance budget with operations; a low cost never offsets a release-blocking safety failure.</td>
</tr>
</tbody>
</table></div>
<p>No claiming causal lift from pre/post totals. Compare with a contemporaneous, matched site/time reference for descriptive base rates where available and ethical. Never remove ordinary accessibility or safety features for an experiment. Include unpaid, cancelled and support-assisted attempts in learning. If the minimum volume is missed, extend observation rather than widening exposure to meet a target.</p>
</section>
<section className="prd-ch" id="prd-safety"><h3>Privacy, incident response and open decisions</h3>
<p>Trip instructions default to one use. Purge pilot check material at completion, expiry or reassignment and remove captain-side access immediately after the assignment ends. Restrict operational data to active roles; log privileged access. Propose a short, purpose-limited retention window for routine recovery records, an exception for documented disputes/incidents and a separate schedule for consented research. Privacy and legal owners must approve exact durations, participant notices and deletion tests before collecting live data. No contact list upload or compulsory guardian. Sharing a ride is revocable, scoped and explicit.</p>
<p>A captain calls the safety lead via the normal incident route or a rider initiates the labelled emergency action. The duty lead first helps the people affected, suspends the specific site or capability, assigns a human to active attempts and documents what is known. Payments freezes disputed fees; operations arranges an alternative where appropriate. Engineering checks state history, late events and exposure without assuming the rider made a mistake. Resume only after recovery is tested with affected user needs and both safety and accessibility owners sign off. An inaccessible baseline task should be fixed for the ordinary product as well.</p>
<p><strong>Pre-pilot decisions still open.</strong> Which entrances can genuinely be served during rain and closures? Which contact and in-person verification alternatives work for deafblind participants at each site? What existing Rapido start authorisation must the proposed check coexist with? Can support meet the pilot staffing target? What host identity checks, data retention, local transport and assistance-animal policies are appropriate? Assign these respectively to city ops, accessibility, trip engineering, support, and privacy/legal with ops. A missing answer blocks the dependent promise. The first pilot is permission to learn under supervision, not a public accessibility certification.</p>
</section>
  </>
}

export default function RapidoAccessiblePickupStudy() {
  const node = useRef<HTMLElement>(null)
  useEffect(()=>{ if (node.current) return bindRideStudy(node.current) },[])
  return <main className="rp" ref={node} id="opening"><style>{studyStyles}</style><div className="shell">
    <header className="hero"><div><p className="hook">In February 2026, I interviewed with a founder of Crafto. There were two rounds. One question stayed with me. How would I design Rapido for someone who is blind? I asked a lot of questions that day. I left wishing I’d asked better ones.</p>
    <h1>Designing Rapido pickups for blind and low-vision riders</h1><p className="by">Yash Mahadik · Independent product design case study · December 2026</p>
    <nav className="toplinks" aria-label="Case study shortcuts"><a href="#prd">Read PRD</a><a href="#summary">TL;DR</a><a href="#drawings">See the designs</a><a href="#prototype">Try the pickup</a></nav></div><StreetDrawing /></header>
    <section className="summary" id="summary"><h2>TL;DR</h2><p>I would keep booking, fares, cancellation and help accessible in the ordinary Rapido app, then pilot named meeting points for autos at two staffed Mumbai sites. A rider could check coverage before installing, choose an entrance and contact method, verify the assigned captain in person, and get a fee-free exit or rematch if the pickup goes wrong. Local disability-led partners, a public practice page and an in-app pickup option would make it discoverable. Paid co-design and supervised trips would test whether riders find it, retain control and board the right vehicle; a serious verification or emergency-access failure would pause the pilot.</p></section>
    <div className="layout"><aside className="rail" aria-label="Reading index"><b>In this case study</b><ChapterIndex/></aside>
    <details className="mobileindex"><summary>In this case study</summary><ChapterIndex/></details>
    <article className="reader">
    <section className="chapter" id="interview"><h2>The question I wish I’d asked</h2>
<p>I was early in my product career and I remember asking a fair number of clarifying questions. I can’t give you a transcript of what I asked. I do remember the uncomfortable part: I had spent time clarifying the assignment and still couldn’t picture the person trying to take the ride.</p>
<p>The scale of the team made an impression on me. Looking it up for this piece, Google Play shows <strong>100M+ downloads for Crafto and 50M+ for Kutumb</strong>. Crafto also has an Indian App Store listing. Those are the public Android download bands I could verify in December. They don’t tell me how many distinct people in India used either app in February. <a href="https://play.google.com/store/apps/details?id=com.crafto.android">Crafto on Google Play</a> · <a href="https://play.google.com/store/apps/details?id=com.kutumb.android">Kutumb on Google Play</a> · <a href="https://apps.apple.com/in/app/crafto-app/id6444877212">Crafto on the App Store</a></p>
<p>Almost ten months later, I wanted another go. I couldn’t call the interviewer back and ask for a different brief. I could ask AI to give me a situation, make the assumptions visible and take responsibility for the choices myself. The first question I’d ask today is much smaller: <strong>where, exactly, do the rider and the captain expect to find each other?</strong></p>
<p>That question changes what I would draw. Improving the “Book” button matters if it’s the thing stopping the rider. But imagine the booking has succeeded. The captain is at one entrance, the rider is at another, and both phones say “arrived.” Another spoken announcement of the same information does very little for either person.</p>
</section>
<section className="chapter" id="brief"><h2>The brief I asked AI to give me</h2>
<p>I used AI as a scenario setter. Below is an illustrated reconstruction of the exercise, written for this case study. The answers define a fictional trip. They are neither statements by the founder nor testimony from a blind rider.</p>
<ChatBrief />
<p>I kept the imaginary gate deliberately ordinary. A desk is useful because it has a name two strangers can repeat, a person who can report when it closes, and a place the captain can describe without referring to colours. “Outside Gate 2” sounds specific until you learn there are two sides to the gate. That missing detail should become the platform’s operating problem.</p>
</section>
<section className="chapter" id="evidence"><h2>What blind riders and the public record already tell us</h2>
<p>A qualitative study of ride-hailing use by people with visual impairments in metropolitan India describes independence as social and dependent on the situation. One implication for this design is that asking a person for assistance can be an independent choice. Scoring every call to a volunteer, captain or support agent as a failed ride would reward the team for making help harder to reach. I would measure whether riders could finish with the assistance they <em>chose</em>. <a href="https://doi.org/10.1145/3274354">Research on independence and ride-hailing in India</a></p>
<p>There is a particularly important piece of history here. In April 2026, after my February interview, the Delhi High Court recorded complaints about core tasks including booking, cancellation and tracking. The judgment also records that feedback had been incorporated into a March Android update and that an earlier undertaking remained in force. This case is my independent proposal for improving a particular journey. The judgment is evidence of people already doing this work and of the importance of maintaining access as software changes. It cannot tell me whether a particular control in today’s app works on a rider’s handset. I haven’t audited the current app with participants. <a href="https://delhihighcourt.nic.in/app/showFileJudgment/59616042026CW147352023_132857.pdf">Delhi High Court judgment, 16 April 2026, especially paragraphs 4, 6 and 11–16</a></p>
<p>Rapido describes an emergency response option, support and ride sharing in its own safety material. Uber documents optional pickup preferences for eligible trips in supported places. These establish useful starting points: a new flow must preserve routes to existing help, and a preference that only works on certain trips needs an honest availability message. The following pilot areas, words, screens, operating hours and thresholds are my design proposals. <a href="https://rapido.bike/Safety">Rapido safety features</a> · <a href="https://rapido.bike/RapidoSafetyGuidelines.pdf">Rapido safety guide</a> · <a href="https://help.uber.com/en/driving-and-delivering/article/pickup-preferences?nodeId=79da7e22-af70-4634-9dda-d41320d2e6a7">Uber pickup preferences</a></p>
</section>
<section className="chapter" id="scope"><h2>The ride I would design first</h2>
<p>My fictional rider, Asha, is leaving a training centre in Mumbai after an evening class. She knows the desk at the entrance and uses TalkBack. Her destination has both a vehicle gate and a pedestrian entrance. The briefing gives her a task and some habits. It makes no claim that all blind riders use screen readers, live in cities, carry headphones or want the same amount of contact.</p>
<p>She chooses an auto for this trip. I’d start a staffed, limited-hours pilot with autos at two audited pickup areas and a small set of named destination entrances. A captain can describe where the auto has stopped and agree a meeting place while parked. An accessibility baseline for booking, cancellation, status and help belongs across ride types. The additional meeting service is the part I’d restrict. A cab requires its own boarding and door-side testing. With bikes, mounting, helmet arrangements, communication in traffic and carrying a folded cane create different design questions. Blind riders who use or want to use bikes should shape that work; a pilot boundary must never become a judgement about who may ride.</p>
<p>Asha shouldn’t need a second app, a disability certificate or somebody else’s account. Put a text-first way to select pickup and destination inside the standard booking flow. Let anyone choose “Pickup options.” Show a plain list of supported meeting points, including entrance, side, hours and a recognisable landmark. Always offer manual address entry and a way to correct an assumption. Denying location permission costs the platform the convenience of a suggested origin. It should not cost the rider the ability to search.</p>
<p>I would pass three types of information between people. The <strong>place</strong> belongs to the trip and both sides need it. The <strong>instruction</strong>, such as “please message when parked,” belongs to the rider and is shared only after preview and consent. The <strong>pickup check</strong> belongs to one match and expires when that assignment ends. A profile field that says “blind passenger” does none of these jobs particularly well. It can also tell a stranger something the rider did not choose to disclose.</p>
</section>
<section className="chapter" id="journey"><h2>From hearing about it to reaching the entrance</h2>
<div className="table-wrap" role="region" aria-label="From hearing about it to reaching the entrance table" tabIndex={0}><table>

<thead>
<tr>
<th scope="col">Moment</th>
<th scope="col">What the rider needs to know</th>
<th scope="col">What the service owes them</th>
</tr>
</thead>
<tbody>
<tr>
<td>Before installing</td>
<td>Will this work for my route and phone?</td>
<td>A public, text-first availability page, service hours, audio with transcript and a route into ordinary booking.</td>
</tr>
<tr>
<td>First launch</td>
<td>Can I sign in, find a place and check the fare?</td>
<td>Labelled sign-in, editable search, code entry with paste, resend and recovery; fare, ride type and payment method before commitment.</td>
</tr>
<tr>
<td>Before booking</td>
<td>What will the captain learn about me?</td>
<td>Exact instruction preview; edit, use once, or share nothing optional. No extra rider fee for the pilot feature.</td>
</tr>
<tr>
<td>Waiting</td>
<td>Has someone accepted, or is the app still looking?</td>
<td>Stable status, captain identity on assignment, fresh ETA when available, last-update time on stale data and accessible cancellation.</td>
</tr>
<tr>
<td>Meeting</td>
<td>Are we at the same entrance, and is this my assigned captain?</td>
<td>Separate “captain reports parked,” “meeting point agreed” and “pickup check.” Each has a correction path.</td>
</tr>
<tr>
<td>Riding</td>
<td>Has the trip actually started? Can I get help privately?</td>
<td>A clear trip-start event, optional summaries on demand, text and voice help, and sharing only at the rider’s choice.</td>
</tr>
<tr>
<td>Leaving and paying</td>
<td>Have we reached the agreed entrance and what will I pay?</td>
<td>Captain confirmation of the stopping place, an accessible itemised fare and a way to dispute a fee or a payment status.</td>
</tr>
<tr>
<td>Later</td>
<td>Can I report the pickup even if I cancelled?</td>
<td>The attempted trip stays in history, with trip reference, receipt where applicable, and private follow-up options.</td>
</tr>
</tbody>
</table></div>
<p>A map can stay on screen for sighted and low-vision users who find it useful. The test I would give the team is to complete the same trip with the map untouched. Then try the opposite: mute the device, enlarge the text and complete it through text and touch. A product that just replaces the map with an unsolicited voice has moved the dependency from one sense to another.</p>
</section>
<section className="chapter" id="drawings"><h2>The first thing I drew was the gap between two people</h2>
<p>Before polishing a screen I put two statements next to each other: “I am at the desk” and “I have arrived.” Both can be true while the two people are on different streets. The rough drawings below are digital pen-and-paper-style illustrations I made for this case. Across each row you can see what changed from the sketch to the low-fidelity layout to the proposed screen. All messages, fares and places in the exhibits are fictional.</p>
<FlowSheet /><DesignBoards />
<p>I discarded a flashing-car icon fairly early in the design. It could help some people, but it makes the person who cannot use the signal responsible for inventing an alternative. A horn has a similar problem in a line of autos. Either cue could supplement an agreed meeting. Neither should be the only test of who turned up.</p>
<p>Another discarded idea was a permanent accessibility mode introduced during account setup. Someone might first need the option months later, or might prefer it only at unfamiliar places. Keeping it beside the pickup address makes the control visible when a person has a reason to use it. Remembering a preference is a separate, revocable choice. There’s no reason a particular ride should enroll someone in a permanent programme.</p>
</section>
<section className="chapter" id="prototype"><h2>Try the pickup, including the trip that goes wrong</h2>
<p>In this small working model, you can find the feature, inspect the fare, meet the captain, take the wrong-gate branch, or end a failed pickup without a fee. The figures and replies are sample data. Nothing is booked, charged or sent. Under the proposed policy, uncertainty stops the boarding flow; it never stops a rider from seeking help.</p>
<PickupDemo />
<p>The order of the checks matters. An assigned captain first reports being parked at the named point. The rider can privately inspect two check words; the captain says them first when they meet. The rider can still say that something is wrong even when the words match. These short-lived words help distinguish two plausible pickups. They can be overheard and they cannot establish the identity of a vehicle on their own. Existing trip-start authorisation remains separate. The team would reconcile the design with Rapido’s actual start controls before any pilot.</p>
<p>For a rider who cannot use speech or hearing, ordinary messaging can establish the point but cannot prove who is physically present. At an explicitly staffed site, the rider can choose a trained host who checks the stationary vehicle’s registration and assigned captain against the trip and communicates an agreed confirmation in a usable format. If that method isn’t available or accessible to that rider, show exactly what is unavailable, offer another arrangement or a fee-free exit, and keep support reachable. Never turn an incoming “I’m outside” message into permission to board.</p>
</section>
<section className="chapter" id="captain"><h2>The captain’s app is part of the rider experience</h2>
<p>If the captain sees a pin labelled “training centre” while Asha hears “Gate 2, desk side,” I’ve built two different products. Both should receive the same place identifier, translated label, entrance and side. The captain needs a short instruction in their chosen language and an easy way to report that the agreed stopping point is blocked. Free text can help explain a landmark. It must not silently replace the rider’s agreed meeting point.</p>
<p>Before matching, dispatch checks capability, service area, live site status and whether trained captains and support are available. Captains can opt into the pilot and finish a practice pickup before becoming eligible. They see the rider’s exact instruction on assignment. No disability badge is exposed to invite selective acceptance. Monitor reassignment and refusal after instructions become visible; policy alone can’t tell us whether the flow is equitable. Preserve an accessible standard booking option when pilot supply runs out.</p>
<p>“Reached” becomes “I’m parked at the agreed point.” Offer this action while stopped. If the point is inaccessible, a captain can propose an approved alternative with its side and landmark. The original point stays in force until the rider accepts. If the legal stopping point is on the opposite side of traffic, do not turn an unverified route across the road into a walking instruction. Hold, rematch or end the attempt under the pilot protection.</p>
<p>Extra time to find the right person is labour. I’d compensate eligible stationary coordination time from a pilot budget and show how it is calculated. Pause rider wait charges during a disputed pickup; in the pilot, waive the pickup-related cancellation fee. Review unusual repeated claims separately with a human, never with an automatic rider penalty. If every captain has to call support for every trip, the problem is probably the choice of sites or the design of the handoff. “Train harder” is an expensive way to leave a bad meeting point in place.</p>
</section>
<section className="chapter" id="access"><h2>Accessibility decisions that change the interface</h2>
<p><strong>The screen reader needs a quiet editor.</strong> A changed arrival state merits one announcement. Six GPS refreshes do not. Keep focus on the control the rider is using, provide a “Repeat status” action, and read out when the last reliable update arrived. On an explicit page transition, land focus at the new heading. Do not speak the check words, destination or payment details through the speaker on arrival; let the user reveal them deliberately with their chosen output. Lock-screen messages should be generic.</p>
<p><strong>Large text must change the layout.</strong> Stack fare summaries and buttons at large sizes; a clipped place name can conceal which entrance was selected. Put a text label on each action, preserve platform navigation and external keyboard order, and expose meaningful names, roles, values and errors. Use vibration only as an optional redundant cue. Continuous voice guidance can mask street sounds or fight with TalkBack. Offer audio, text and compatible assistive technology paths. Pinch, drag, colour and a visual map should each be optional. Android recommends touch targets of at least 48 dp; use platform guidance and device tests for native controls. <a href="https://developer.android.com/guide/topics/ui/accessibility/apps">Android accessibility guidance</a> · <a href="https://developer.apple.com/design/human-interface-guidelines/accessibility">Apple accessibility guidance</a> · <a href="https://www.w3.org/TR/WCAG22/">WCAG 2.2</a></p>
<p><strong>Language can change the pickup.</strong> Keep “Gate 2” and the side stable across Marathi, Hindi and English. Have local speakers check the actual spoken strings, numbers and common landmark names on low-end devices. An illustrative Marathi instruction is “<span lang="mr">गेट २, चौकशी कक्षाच्या बाजूला.</span>” A real rider must be able to tell if that means the same place a captain names aloud. Where people use a different local name, store aliases under the same audited place. Do not machine-translate a free-text address and silently change the destination.</p>
<p><strong>Help has to work after an unsuccessful booking.</strong> Include a labelled emergency action through Rapido’s existing safety pathway and a separate non-emergency text or masked-call support route. A dispatcher handling a wrong gate should see the assignment, place version and last confirmed state. They need permission to waive a fee or arrange a rematch. They do not need a medical history. If assistance cannot be delivered, say so plainly rather than leaving a person waiting for a callback that was never queued. <a href="https://rapido.bike/Safety">Rapido’s published safety routes</a></p>
</section>
<section className="chapter" id="gtm"><h2>How someone learns the service exists</h2>
<p>My first launch question is about a person who has <em>already decided ride apps are too much hassle</em>. An announcement inside Rapido will never reach someone who stopped opening it. And a person can hear about an accessible ride, install the app, and get stuck on an unlabelled sign-in control before we record a single booking. Discoverability needs a promise small enough for somebody to verify before leaving home.</p>
<p><strong>Before installation.</strong> Publish a lightweight page that answers three questions in this order: where the pilot runs, when the meeting points are staffed and how to try a practice pickup without booking. Give each point a plain-text name and entrance description. Offer audio with a matching transcript and an ordinary short link someone can dictate. On app-store listings, describe the booking path and constraints in text. At physical locations, offer a short URL and a staff-assisted explanation alongside any QR code. A QR-only poster hides its own instructions from part of its audience.</p>
<p><a href="#rp-demo-public">Try the public route-checking entry in the practice ride</a>. It starts before sign-in. Follow it into booking, or choose the closed-desk example to see how the promise changes.</p>
<p><strong>Through people who already have trust.</strong> Invite local blind-led organisations, trainers and mobility groups to <em>paid</em> design and launch sessions, subject to their interest. Do not print any organisation’s name as an endorsement before it agrees. Offer an accessible WhatsApp text, short audio demonstration and transcript that a person can forward privately. Train individual venue staff and captain leads on one real entrance. A partner demo should end with the learner finding the pickup option again without the trainer driving their phone. A caregiver can forward a link; the rider should still control booking, consent and sharing.</p>
<p><strong>Inside the app.</strong> Put “Pickup options” directly after the pickup address in visual and screen-reader order. Make it searchable in Help using phrases such as “find my driver,” “meeting point” and their local-language equivalents. Show a dismissible introduction for eligible routes, to anyone using that route. Deep links from a partner demonstration should survive sign-in, recheck current availability, and open the relevant option. If the site is closed, the page should say so before the rider makes plans. No profiling a person’s assistive-technology use to decide who sees the offer.</p>
<p><strong>On the supply side.</strong> The week before inviting riders, pay captains and hosts to run rehearsal pickups at both entrances, including a deliberate wrong-gate scenario. A local operations owner signs off the spoken landmark, accessible stopping arrangement, training roster and hours. Staff the support queue for the advertised window and put a dated availability entry on the public page. If a gate closes, one operational change should update public discovery, matching and both apps. Stop promoting the site while that information is uncertain.</p>
<p><strong>What I’d test first.</strong> Give one group the task “find out if you can use this when leaving the centre tomorrow” from a public link; give another the same task from an ordinary booking start. Record unaided option discovery, correct answers about hours and the next action. Then compare invited starts, eligible attempts, verified pickups and repeat use by entry route. Report absolute counts next to percentages. A partner workshop can generate installs that never become rides, and organic users may already know the route. I would randomise competing explanatory copy within an entry route if volume permits. I would not withhold baseline accessibility to create a control group.</p>
<p>My launch message would be: <em>At participating pickup points you can choose a named entrance, tell your captain how to contact you, and get help if you can’t find each other. Check your route before booking.</em> I would buy wider distribution only once the operator can deliver that sentence consistently. Local pilot recruitment is appropriate; a national promise ahead of supply is not.</p>
</section>
<section className="chapter" id="exceptions"><h2>Where the ordinary flow breaks</h2>
<p>The edge cases I care most about are ones in which both people have done what the interface asked. “Captain arrived” and “rider absent” might both be labels for a pin placed on the wrong side of a building. Store competing reports as reports, and attach a named owner to recovery.</p>
<div className="table-wrap" role="region" aria-label="Where the ordinary flow breaks table" tabIndex={0}><table>

<thead>
<tr>
<th scope="col">Situation</th>
<th scope="col">Rider-facing decision</th>
<th scope="col">Captain, support or payment action</th>
</tr>
</thead>
<tbody>
<tr>
<td>Two entrances have the same name, or GPS is denied</td>
<td>Choose a listed site by text, inspect entrance and side, or enter an address manually.</td>
<td>Dispatch only after a specific meeting point is agreed. An unsupported point remains eligible for any ordinary ride the user chooses.</td>
</tr>
<tr>
<td>Captain stops across traffic or the agreed bay closes</td>
<td>Stay at the known point, review an approved alternative, rematch or exit with no pilot pickup fee.</td>
<td>Captain reports blocked access while parked. Operations marks the point unavailable and suppresses new promises.</td>
</tr>
<tr>
<td>Two autos arrive or the words do not match</td>
<td>Do not board. Choose another check with support or leave the attempt.</td>
<td>Freeze pilot boarding confirmation; a reassignment invalidates prior words, driver details and captain access.</td>
</tr>
<tr>
<td>Early trip start or reported refusal</td>
<td>Reach safety help or text support from the current or recent attempt.</td>
<td>Flag the trip, reconcile the fare, preserve the reports, offer human review and follow up using the rider’s chosen channel.</td>
</tr>
<tr>
<td>Deafblind rider, no headphones or noisy street</td>
<td>Use readable or refreshable-braille-compatible text. Choose the staffed verification route where workable.</td>
<td>Never require a public spoken code, honking or a phone call. If verification remains uncertain, withhold the pickup claim and offer an exit.</td>
</tr>
<tr>
<td>Low signal, duplicate tap or delayed event</td>
<td>Show last known state and time, the trip reference, and an accessible retry.</td>
<td>Retry the same booking intent. Server state controls assignment, start and charge. Do not infer arrival or payment from silence.</td>
</tr>
<tr>
<td>No available captain, captain cancels, or site closes mid-wait</td>
<td>Show the actual loss of service. Ask before offering a different product, fare or site.</td>
<td>Stop the wait timer; new matches start a fresh identity check. Demand stays in the pilot denominator.</td>
</tr>
<tr>
<td>Rider changes their mind, travels with a companion, cane or assistance animal</td>
<td>Keep cancellation, optional coordination and private reporting available; ask before giving physical assistance.</td>
<td>Train on respectful pickup, record refusals for review, validate local policy and capacity before advertising particular arrangements.</td>
</tr>
<tr>
<td>Battery dies during pickup</td>
<td>If agreed beforehand, use a staffed point and a booking reference for assistance; do not rely on the dead phone.</td>
<td>Support can end or rematch under its verified-account process. Without a workable verification path, do not start the trip.</td>
</tr>
<tr>
<td>Destination entrance is shut, or the rider wants to change it</td>
<td>Offer approved alternatives, read back any price or itinerary change and wait for agreement.</td>
<td>Stop legally, never push a rider to leave at an unconfirmed unsafe point, escalate if needed, and don’t extend billing just to collect feedback.</td>
</tr>
<tr>
<td>Payment pending or cash already paid</td>
<td>Show one outstanding status and the receipt or reference; allow a dispute in text.</td>
<td>Suppress duplicate collection, reconcile provider events and issue an accessible outcome. Support owns unresolved cases.</td>
</tr>
<tr>
<td>Emergency or network-wide incident</td>
<td>Keep the emergency route distinct from an ordinary pickup problem; show when a request has not been delivered.</td>
<td>Safety operations follow the existing emergency process. Pause new pilot bookings at affected sites; one incident owner coordinates active trips.</td>
</tr>
</tbody>
</table></div>
</section>
<section className="chapter" id="research"><h2>How I’d decide if this deserves to launch</h2>
<p>I’d pay blind and low-vision riders to investigate the brief <em>before</em> committing to the screen designs. Include people who travel independently, people who choose assistance, screen-reader experts and newer users, people using magnification, and deafblind participants with their preferred communication support. Recruit through more than one organisation and include people who abandoned ride-hailing. Budget for transport, interpreters, accessible consent and participants’ time, including sessions where they decide to stop. Captains, hosts and support staff need separate sessions so riders can speak freely. <a href="https://www.w3.org/WAI/test-evaluate/involving-users/">W3C guidance on involving people with disabilities</a></p>
<p>I’d start indoors with a fictional fare and recorded status changes. Give a rider an ordinary booking start and ask them to find out how to meet someone at Gate 2. Don’t name the control. Ask what will be shared, then deliberately change the captain. Can the rider tell what expired? Next, rehearse with stationary vehicles in a controlled area. Only after those stages pass would I run supervised live trips at the audited locations. Use an agreed stop phrase or text action, a paid access facilitator and alternative transport. A blindfolded colleague supplies no substitute for the lived experience we need to learn from.</p>
<p>My primary operational measure would be <strong>verified pickups per eligible pilot request</strong>. A participant choosing a human host can count as success. Alongside it I want rider-reported control, wrong-vehicle and near-miss reports, refusals, fee errors, payment disputes, resolution time and whether someone found the feature unaided. The numerator excludes an unverified start, even if the fare was collected and the trip looks complete in the driver ledger. Show no-supply attempts, cancellations and unresolved outcomes. Removing them would let the service improve its rate by abandoning its hardest work.</p>
<p>Cost is part of the release decision. In a fictional week, ₹4,800 of additional captain time, ₹6,000 of staffed site shifts and ₹3,600 of support and training allocation total ₹14,400. If 120 eligible requests produce 90 verified pickups, that is ₹160 incremental cost per verified pickup. At 60 it becomes ₹240 on the same spend. These are illustrative planning inputs, not Rapido costs. I would investigate shifting the staffed hours toward actual demand and improving meeting-point clarity before asking riders to pay more for access.</p>
<p>One serious suspected wrong-vehicle boarding or an inaccessible emergency route is enough to pause the affected pilot path for investigation. Sparse data cannot demonstrate that a rare hazard is gone. Even if conversion rises, a rider losing control of private information or having to pay for the captain’s wrong gate is a product failure. The PRD below names the thresholds, owners and recovery decisions I’d take to a launch review.</p>
</section>
<section className="chapter" id="verdict"><h2>What I would tell the founder now</h2>
<p>I’d begin by asking where the rider is standing when the booking succeeds. Then I’d ask what each person knows, who can resolve a disagreement, and how a rider who stopped using these apps learns that the trip might now be possible. I’d ask these questions before deciding whether the answer needs voice, a map, a person at a desk or a change to a captain’s wait timer.</p>
<p>My recommendation is to fix the standard journey wherever it blocks independent use, then test a small, staffed pickup service at named entrances. I’d expand when riders can discover it, make sense of it in their own language and recover when either side is wrong. If riders show me that the real problem starts earlier, perhaps at sign-in or fare review, that evidence changes the order of the roadmap. That is the answer I wish I had been able to give in February.</p>
</section>
    <section id="prd" aria-labelledby="requirements-title"><header className="prd-head"><h2 id="requirements-title">Product requirements document</h2><p>Rapido named pickup points · Proposed Mumbai auto pilot</p><a href="#opening">Return to the case study opening ↑</a></header><Requirements/></section>
    <footer className="foot"><a href="#opening">Back to the opening ↑</a></footer>
    </article></div></div></main>
}
