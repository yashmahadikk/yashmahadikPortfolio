"use client"

import Link from "next/link"
import { useEffect, useReducer, useState } from "react"
import { ArrowLeft, ArrowRight, Pause, Play, Trophy, Lock } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const DURATION = 75
const STORAGE = "portfolio-arcade-scope-creep-v1"
const REQUESTS = [
 {at:4,id:"dark",from:"Design",name:"Add dark mode",quote:"It should just be a few CSS changes.",effort:8},
 {at:10,id:"ai",from:"CEO",name:"Put AI in checkout",quote:"I saw a demo on LinkedIn. Can we do that?",effort:14},
 {at:17,id:"csv",from:"Sales",name:"Export everything to Excel",quote:"One enterprise prospect absolutely needs it.",effort:9},
 {at:24,id:"redesign",from:"Marketing",name:"Redesign the checkout",quote:"The green button doesn’t feel premium enough.",effort:12},
 {at:31,id:"language",from:"International sales",name:"Support twelve languages",quote:"It’s literally just translating some text.",effort:10},
 {at:38,id:"loyalty",from:"CEO",name:"Build a loyalty programme",quote:"My nephew thinks this would be huge.",effort:15},
 {at:45,id:"mobile",from:"Customer success",name:"Make a native mobile app",quote:"We already have the website. Just convert it.",effort:18},
 {at:53,id:"logo",from:"Marketing",name:"Make the logo bigger",quote:"URGENT. The investor demo is tomorrow.",effort:3},
 {at:61,id:"analytics",from:"Growth",name:"Add a checkout analytics dashboard",quote:"How will we measure the thing we haven’t shipped?",effort:9},
 {at:67,id:"undo",from:"CEO",name:"Go back to the original design",quote:"Actually, I liked the first version better.",effort:6},
]
type Task = {id:string;name:string;effort:number;remaining:number;core:boolean;done:boolean;assigned:number|null}
type Engineer = {name:string;task:string|null;active:boolean}
type Request = typeof REQUESTS[number] & {expires:number}
type Decision = "accept"|"negotiate"|"defer"|"reject"
type Game = {phase:"intro"|"play"|"result";elapsed:number;paused:boolean;budget:number;trust:number;morale:number;accepted:number;rejected:number;deferred:number;negotiated:number;overtimeUntil:number;departures:number;engineers:Engineer[];tasks:Task[];inbox:Request[];requestIndex:number;selected:number;flags:string[];logs:{at:number;text:string}[];notice:string;reason:"deadline"|"shipped"|null}
type Action = {type:"start"|"pause"|"overtime"|"lunch"|"ship"}|{type:"tick";dt:number}|{type:"assign";id:string}|{type:"engineer";index:number}|{type:"decide";decision:Decision;id:string}
type Saved = {best:number;unlocked:string[]}
const clamp=(v:number,lo=0,hi=100)=>Math.max(lo,Math.min(hi,v))
const fmt=(n:number)=>Math.round(n).toString()
const task=(id:string,name:string,effort:number,core=true):Task=>({id,name,effort,remaining:effort,core,done:false,assigned:null})
function fresh(phase:Game["phase"]="intro"):Game{return {phase,elapsed:0,paused:false,budget:40,trust:75,morale:90,accepted:0,rejected:0,deferred:0,negotiated:0,overtimeUntil:0,departures:0,engineers:[{name:"Aditi",task:null,active:true},{name:"Rahul",task:null,active:true}],tasks:[task("login","Customer login",9),task("checkout","Payment and checkout",15),task("receipt","Order confirmation",8),task("qa","QA and launch checks",7)],inbox:[],requestIndex:0,selected:0,flags:[],logs:[],notice:"Kickoff complete. The scope document has already been signed. Allegedly.",reason:null}}
function message(g:Game,text:string){g.notice=text;g.logs.unshift({at:g.elapsed,text})}
const coreCount=(g:Game)=>g.tasks.filter(t=>t.core&&t.done).length
const blocked=(g:Game,t:Task)=>t.id==="qa"&&g.tasks.some(x=>x.core&&x.id!=="qa"&&!x.done)
const available=(g:Game)=>g.engineers.some(e=>e.active&&e.task===null)
const canShip=(g:Game)=>g.elapsed>=45&&coreCount(g)===4
function detach(g:Game,t:Task){if(t.assigned!==null){g.engineers[t.assigned].task=null;t.assigned=null}}
function resignation(g:Game){if(g.morale<25&&g.departures===0){const e=g.engineers[1];const t=g.tasks.find(t=>t.id===e.task);if(t)detach(g,t);e.active=false;e.task=null;g.departures++;g.morale=clamp(g.morale+10);if(g.selected===1)g.selected=0;message(g,"Rahul submitted his notice. Fictional Glassdoor review: ‘Agile means running away from this company.’")}}
function reopenQA(g:Game){const q=g.tasks.find(t=>t.id==="qa")!;if(q.done){q.done=false;q.remaining=3;q.effort+=3;message(g,"QA reopened. Apparently the final build was not final.")}else if(q.assigned!==null){detach(g,q);q.remaining=Math.min(q.effort,q.remaining+2);message(g,"QA interrupted by a new change request.")}}
function finish(g:Game,reason:Game["reason"]){g.phase="result";g.reason=reason;g.paused=false}
function reduce(prev:Game,a:Action):Game{
 if(a.type==="start")return fresh("play")
 if(prev.phase!=="play")return prev
 if(a.type==="pause")return {...prev,paused:!prev.paused}
 if(prev.paused)return prev
 const g=structuredClone(prev)
 switch(a.type){
 case "tick": {
  const dt=Math.min(Math.max(0,a.dt),DURATION-g.elapsed);if(!dt)return prev
  // Split work at the overtime boundary; a background tab cannot work beyond the deadline.
  const boosted=Math.max(0,Math.min(dt,g.overtimeUntil-g.elapsed));const work=(dt+boosted)*(g.morale<40?.7:1)
  g.elapsed+=dt
  for(const e of g.engineers){if(!e.active||e.task===null)continue;const t=g.tasks.find(t=>t.id===e.task)!;const amount=Math.min(t.remaining,work,g.budget/.13);t.remaining-=amount;g.budget=Math.max(0,g.budget-amount*.13);if(t.remaining<=.0001){t.remaining=0;t.done=true;detach(g,t);message(g,e.name+" completed "+t.name+"."+(t.id==="qa"?" QA has signed off. Please stop touching things.":""))}}
  while(g.requestIndex<REQUESTS.length&&REQUESTS[g.requestIndex].at<=g.elapsed){const r=REQUESTS[g.requestIndex++];g.inbox.push({...r,expires:r.at+16});message(g,r.from+" sent a new request: "+r.name+".")}
  while(g.inbox.length&&g.inbox[0].expires<=g.elapsed){const r=g.inbox.shift()!;g.trust=clamp(g.trust-6);g.deferred++;message(g,r.from+": ‘Following up on the below.’ Request moved to backlog.")}
  if(g.elapsed>=DURATION)finish(g,"deadline");break
 }
 case "assign": {
  const t=g.tasks.find(t=>t.id===a.id);if(!t||t.done||t.assigned!==null||blocked(g,t)||!available(g)||g.budget<=0)return prev
  let i=g.selected;if(!g.engineers[i].active||g.engineers[i].task!==null)i=g.engineers.findIndex(e=>e.active&&e.task===null)
  t.assigned=i;g.engineers[i].task=t.id;const free=g.engineers.findIndex(e=>e.active&&e.task===null);g.selected=free<0?i:free;message(g,g.engineers[i].name+" started "+t.name+".");break
 }
 case "engineer": {
  const e=g.engineers[a.index];if(!e?.active)return prev
  if(e.task!==null){const t=g.tasks.find(t=>t.id===e.task)!;detach(g,t);t.remaining=Math.min(t.effort,t.remaining+1);g.morale=clamp(g.morale-3);message(g,"Context switch! One unit of progress lost. "+e.name+" is updating their résumé in another tab.")}
  g.selected=a.index;break
 }
 case "decide": {
  if(g.inbox[0]?.id!==a.id)return prev
  const r=g.inbox.shift()!;const d=a.decision
  if(d==="accept"||d==="negotiate"){
   g.accepted++;g.tasks.push(task(r.id,r.name,r.effort,false));g.flags.push(r.id)
   if(d==="accept"){g.trust=clamp(g.trust+8);g.morale=clamp(g.morale-9);message(g,r.from+": ‘Amazing. I knew it was a small change.’")}
   else{g.negotiated++;g.budget+=6;g.trust=clamp(g.trust+1);g.morale=clamp(g.morale+3);message(g,"Change order approved. Six budget units added. Finance has requested twelve signatures.")}
   reopenQA(g)
   if(r.id==="redesign"&&g.flags.includes("dark")){const t=g.tasks.find(t=>t.id==="dark")!;t.done=false;t.remaining+=5;t.effort+=5;g.morale=clamp(g.morale-8);message(g,"Dark mode must be redesigned too. Design called it a minor refinement.")}
   if(r.id==="csv"&&g.flags.includes("ai")){g.tasks.push(task("audit","AI data compliance review",5,false));message(g,"Legal discovered the AI export feature. A compliance review has joined the roadmap.")}
   if(r.id==="undo"&&g.flags.includes("redesign")){g.morale=clamp(g.morale-15);message(g,"The CEO wants the old design back. The designer is staring silently out the window.")}
  }else if(d==="defer"){g.deferred++;g.trust=clamp(g.trust-3);g.morale=clamp(g.morale+3);message(g,"Moved to phase two: the beautiful imaginary place where features go to retire.")}
  else{g.rejected++;g.trust=clamp(g.trust-11);g.morale=clamp(g.morale+5);message(g,r.from+": ‘Let’s take this offline.’ A calendar invitation has appeared.");if(g.rejected===3){g.trust=clamp(g.trust-5);message(g,"Stakeholder escalation: someone has created a group chat without you.")}}
  break
 }
 case "overtime":if(g.overtimeUntil>g.elapsed)return prev;g.overtimeUntil=g.elapsed+10;g.morale=clamp(g.morale-25);message(g,"Overtime activated for 10 seconds. Engineering: ‘It’s just one weekend, again.’");break
 case "lunch":if(g.budget<5)return prev;g.budget-=5;g.morale=clamp(g.morale+18);message(g,"Team lunch approved. Employees would also like realistic deadlines.");break
 case "ship":if(!canShip(g))return prev;finish(g,"shipped");break
 }
 resignation(g);return g
}
function report(g:Game){const core=coreCount(g),extras=g.tasks.filter(t=>!t.core&&t.done).length,unfinished=g.tasks.filter(t=>!t.core&&!t.done).length;const pending=g.inbox.length;const score=Math.round(clamp(core/4*55+g.morale*.18+g.trust*.17+Math.min(10,extras*3)-unfinished*5-g.departures*10-pending*2));return {core,extras,unfinished,pending,score,success:core===4,title:core<4?"Launching soon™.":g.departures?"You shipped. Your engineer shipped their resignation.":unfinished>3?"You promised the world. Delivered a checkout.":score>=85?"Scope creep exterminator.":"Against all odds, you shipped."}}
const ACHIEVEMENTS=[
 ["delivered","Actually delivered what you promised","Complete original scope and every accepted commitment."],
 ["yes","Professional Yes Person","Accept at least six change requests."],
 ["phase2","Phase Two Architect","Defer at least four requests."],
 ["change","Change Order Capitalist","Negotiate at least three change orders."],
 ["notice","Open to Work — on behalf of your team","Lose an engineer."],
 ["audit","Accidental Compliance Department","Accept AI and Excel export."],
 ["committee","Design by Committee","Accept the redesign and its reversal."],
 ["sacred","The Sacred Scope Document","Complete the core project without accepting extras."],
] as const
function unlock(g:Game){const r=report(g);return [r.success&&r.unfinished===0&&r.pending===0?"delivered":"",g.accepted>=6?"yes":"",g.deferred>=4?"phase2":"",g.negotiated>=3?"change":"",g.departures?"notice":"",g.flags.includes("ai")&&g.flags.includes("csv")?"audit":"",g.flags.includes("redesign")&&g.flags.includes("undo")?"committee":"",r.success&&g.accepted===0?"sacred":""].filter(Boolean)}
const panel="rounded-[4px] border border-border bg-card text-card-foreground"
const button="inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] border border-border px-3 py-2 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40 disabled:pointer-events-none"
const primary=`${button} bg-primary text-primary-foreground border-primary hover:bg-primary/90`
const muted="text-xs text-muted-foreground"
function Meter({value,color="#86a397"}:{value:number;color?:string}){return <div className="h-1.5 overflow-hidden rounded-sm bg-muted" role="progressbar" aria-valuenow={Math.round(clamp(value))} aria-valuemin={0} aria-valuemax={100}><div className="h-full rounded-sm transition-[width] duration-100" style={{width:`${clamp(value)}%`,backgroundColor:color}}/></div>}
function Stat({label,value,warn=false}:{label:string;value:string|number;warn?:boolean}){return <div className={`${panel} min-w-0 p-2 sm:p-3`}><div className={muted}>{label}</div><div className={`break-words text-lg font-medium tabular-nums sm:text-2xl ${warn?"text-red-500":""}`}>{value}</div></div>}
function Illustration(){return <svg viewBox="0 0 340 140" className="mx-auto w-full max-w-[360px]" aria-hidden="true"><g fill="none" stroke="currentColor" opacity=".65"><rect x="24" y="12" width="292" height="116" rx="4"/><path d="M24 33H316M120 33V128M216 33V128"/>{[[35,45],[35,80],[131,45],[227,45]].map(([x,y],i)=><g key={i}><rect x={x} y={y} width="74" height="27" rx="3" fill={i===2?"#b5a07830":"#86a39730"}/><path d={`M${x+10} ${y+9}h52m-52 8h39`}/></g>)}</g><g fill="currentColor" opacity=".7" fontSize="8"><text x="35" y="26">TO DO</text><text x="131" y="26">IN PROGRESS</text><text x="227" y="26">DONE</text></g><g transform="translate(224 87) rotate(-8 43 18)"><rect width="87" height="36" rx="3" fill="#b88a83"/><text x="43" y="14" textAnchor="middle" fontSize="8" fill="#201b19">URGENT REQUEST</text><text x="43" y="27" textAnchor="middle" fontSize="11" fill="#201b19">Just add AI.</text></g></svg>}
export default function ScopeCreepPage(){
 const [g,dispatch]=useReducer(reduce,undefined,()=>fresh())
 const [saved,setSaved]=useState<Saved>({best:0,unlocked:[]})
 const [tab,setTab]=useState<"team"|"board"|"activity">("board")
 useEffect(()=>{try{const raw=localStorage.getItem(STORAGE);if(raw){const v=JSON.parse(raw);setSaved({best:Number.isFinite(v.best)?clamp(v.best):0,unlocked:Array.isArray(v.unlocked)?v.unlocked.filter((x:unknown)=>typeof x==="string"):[]})}}catch{}},[])
 useEffect(()=>{if(g.phase!=="play"||g.paused)return;let last=performance.now();const timer=window.setInterval(()=>{const now=performance.now();dispatch({type:"tick",dt:(now-last)/1000});last=now},100);return ()=>window.clearInterval(timer)},[g.phase,g.paused])
 useEffect(()=>{if(g.phase!=="play"||g.paused)return;const hide=()=>{if(document.hidden)dispatch({type:"pause"})};document.addEventListener("visibilitychange",hide);return()=>document.removeEventListener("visibilitychange",hide)},[g.phase,g.paused])
 useEffect(()=>{if(g.phase!=="result")return;const earned=unlock(g),score=report(g).score;setSaved(old=>{const next={best:Math.max(old.best,score),unlocked:Array.from(new Set([...old.unlocked,...earned]))};try{localStorage.setItem(STORAGE,JSON.stringify(next))}catch{}return next})},[g.phase]) // result is immutable until restart
 const start=()=>{setTab("board");dispatch({type:"start"})}
 const r=report(g),req=g.inbox[0],remaining=Math.max(0,Math.ceil(DURATION-g.elapsed)),effort=g.tasks.reduce((n,t)=>n+t.effort,0)
 const locked=g.paused||g.budget<=0
 const team=<section className={`${panel} p-3 sm:p-4`}><div className="flex items-center justify-between gap-2"><h2 className="font-medium">Engineering team</h2><span className={muted}>{g.engineers.filter(e=>e.active&&e.task!==null).length} working</span></div><div className="mt-3 grid grid-cols-2 gap-2">{g.engineers.map((e,i)=>{const t=g.tasks.find(t=>t.id===e.task);return <div key={e.name} className={`${panel} p-2 sm:p-3`}><div className="flex items-center gap-2"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold">{e.name[0]}</span><div className="min-w-0"><p className="text-sm font-medium">{e.name}</p><p className={muted}>{!e.active?"Resigned":t?"Developing":g.selected===i?"Selected · Available":"Available"}</p></div></div><p className="my-3 min-h-10 text-xs">{!e.active?"Left the company.":t?.name??"Waiting for assignment"}</p><Meter value={t?(1-t.remaining/t.effort)*100:0}/><button className={`${button} mt-2 w-full text-xs`} disabled={g.paused||!e.active} onClick={()=>dispatch({type:"engineer",index:i})}>{t?"Pause task":"Select engineer"}</button></div>})}</div><div className="mt-3 grid grid-cols-2 gap-2"><button className={`${button} flex-col items-start text-left`} disabled={g.paused||g.overtimeUntil>g.elapsed} onClick={()=>dispatch({type:"overtime"})}>{g.overtimeUntil>g.elapsed?`Overtime · ${Math.ceil(g.overtimeUntil-g.elapsed)}s`:"Overwork engineers"}<span className={muted}>2× speed · −25 morale</span></button><button className={`${button} flex-col items-start text-left`} disabled={g.paused||g.budget<5} onClick={()=>dispatch({type:"lunch"})}>Buy team lunch<span className={muted}>−5 budget · +18 morale</span></button></div></section>
 const board=<section className={`${panel} p-3 sm:p-4`}><div className="flex items-center justify-between gap-2"><h2 className="font-medium">Project board</h2><span className={muted}>{r.core}/4 core complete</span></div><p className={`${muted} mt-1`}>Assign tasks to free engineers. QA depends on the original three build tasks.</p><div className="mt-3 space-y-2">{g.tasks.map(t=><div key={t.id} className={`${panel} p-2.5`}><div className="flex items-center gap-2"><div className="min-w-0 flex-1"><p className="text-sm font-medium">{t.name}</p><p className={muted}>{t.core?"Original scope":"Scope addition"} · {t.done?"Completed":`${Math.ceil(t.remaining)} work units`}</p></div>{t.done?<span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">Done</span>:t.assigned!==null?<span className="text-xs text-muted-foreground">{g.engineers[t.assigned].name}</span>:<button className={button} disabled={locked||blocked(g,t)||!available(g)} onClick={()=>dispatch({type:"assign",id:t.id})}>{blocked(g,t)?"Blocked":"Assign"}</button>}</div>{!t.done&&<div className="mt-2"><Meter value={(1-t.remaining/t.effort)*100}/></div>}</div>)}</div></section>
 const activity=<section className={`${panel} p-3 sm:p-4`}><h2 className="font-medium">Activity feed</h2><div className="mt-2 space-y-2">{g.logs.slice(0,10).map((l,i)=><p key={`${l.at}-${i}`} className="border-t border-border pt-2 text-xs text-muted-foreground"><span className="tabular-nums">{Math.floor(l.at)}s</span> · {l.text}</p>)}{!g.logs.length&&<p className={muted}>The sprint is about to begin.</p>}</div></section>
 return <div className="min-h-screen bg-background text-foreground"><Navigation/><main className="mx-auto w-full max-w-[1600px] px-3 pb-10 pt-4 sm:px-6 lg:pt-24"><div className="mb-4 flex items-center gap-3"><Link href="/games" aria-label="Back to games" className={`${button} size-11 shrink-0 p-0`}><ArrowLeft className="size-4"/></Link><div className="min-w-0"><p className="text-[10px] uppercase tracking-[.18em] text-muted-foreground">Personal arcade / Game 05</p><h1 className="font-serif text-2xl leading-tight sm:text-4xl">Scope creep.</h1></div><span className="ml-auto shrink-0 text-xs text-muted-foreground">Best {saved.best}/100</span></div>
 {g.phase==="intro"?<div className={`${panel} grid gap-5 p-4 sm:p-8 lg:grid-cols-2 lg:items-center`}><div><h2 className="font-serif text-4xl leading-tight sm:text-5xl">Just one small change.</h2><p className="mt-3 text-sm text-muted-foreground">Two engineers. One checkout launch. Ten increasingly unreasonable requests.</p><div className="my-4 grid grid-cols-3 gap-2"><Stat label="Deadline" value="75s"/><Stat label="Engineers" value="2"/><Stat label="Original scope" value="4 tasks"/></div><p className="text-sm">Assign engineers, resolve incoming requests, negotiate change orders and protect the deadline. Finish the original four tasks before time runs out.</p><button className={`${primary} mt-5 w-full sm:w-auto`} onClick={start}>Start project kickoff <ArrowRight className="size-4"/></button><p className={`${muted} mt-3`}>Fictional project, budget and employee reviews.</p></div><Illustration/></div>:g.phase==="play"?<>
 <div className="sticky top-14 z-20 -mx-3 border-b border-border bg-background/95 px-3 py-2 backdrop-blur sm:static sm:mx-0 sm:border-0 sm:px-0"><div className="flex items-center justify-between gap-2"><p className="text-xs uppercase tracking-wider text-muted-foreground">Checkout project / Live sprint</p><button className={button} onClick={()=>dispatch({type:"pause"})}>{g.paused?<Play className="size-4"/>:<Pause className="size-4"/>}{g.paused?"Resume":"Pause"}</button></div><div className="my-2 grid grid-cols-3 gap-2"><Stat label="Time remaining" value={`${remaining}s`} warn={remaining<=15}/><Stat label="Team morale" value={`${fmt(g.morale)}%`} warn={g.morale<35}/><Stat label="Stakeholder trust" value={`${fmt(g.trust)}%`} warn={g.trust<35}/></div><Meter value={remaining/DURATION*100} color={remaining<=15?"#b88a83":"#86a397"}/></div>
 {g.paused&&<p className="my-3 rounded-[4px] border border-border bg-muted p-3 text-sm" role="status">Paused. Stakeholders are temporarily unable to have ideas.</p>}
 <div className="my-3 grid grid-cols-3 gap-2"><Stat label="Budget units" value={fmt(g.budget)}/><Stat label="Scope" value={`${g.tasks.length} tasks`}/><Stat label="Core ready" value={`${r.core}/4`}/></div><div className="mb-4"><div className="flex h-3 overflow-hidden rounded-sm bg-muted"><span style={{width:`${39/effort*100}%`,background:"#86a397"}}/><span style={{width:`${100-39/effort*100}%`,background:"#b5a078"}}/></div><div className={`mt-1 flex justify-between ${muted}`}><span>Original scope</span><span>+{Math.round((effort-39)/39*100)}% added effort</span></div></div>
 <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]"><div className="space-y-3"><section className={`${panel} border-[#b5a078]/70 p-3 sm:p-4`} aria-label="Incoming change request">{req?<><div className="flex flex-wrap justify-between gap-1"><span className="text-xs uppercase tracking-wide text-muted-foreground">{req.from} · {g.inbox.length} pending</span><span className="text-xs font-medium tabular-nums">Reply in {Math.max(0,Math.ceil(req.expires-g.elapsed))}s</span></div><h2 className="mt-2 font-serif text-2xl">{req.name}</h2><p className="mt-1 text-sm">“{req.quote}”</p><p className={`${muted} mt-2`}>Adds {req.effort} work units</p><div className="mt-3 grid grid-cols-2 gap-2">{([["accept","Say yes","Trust +8 · Morale −9"],["negotiate","Raise change order","+6 budget · Added scope"],["defer","Move to phase 2","Trust −3 · Morale +3"],["reject","Absolutely not","Trust −11 · Morale +5"]] as const).map(([d,n,desc])=><button key={d} className={`${d==="accept"?primary:button} flex-col items-start text-left`} disabled={g.paused} onClick={()=>dispatch({type:"decide",decision:d,id:req.id})}>{n}<span className="text-[11px] opacity-80">{desc}</span></button>)}</div></>:<><p className="font-medium">No pending change requests.</p><p className={muted}>For now. The next stakeholder is preparing a message.</p></>}</section><div className="hidden lg:block">{team}</div><div className="hidden lg:block">{activity}</div></div><div><div className="mb-3 grid grid-cols-3 gap-1 lg:hidden" role="group" aria-label="Project views">{(["board","team","activity"] as const).map(t=><button key={t} aria-pressed={tab===t} className={tab===t?primary:button} onClick={()=>setTab(t)}>{t==="board"?"Tasks":t==="team"?"Team":"Activity"}</button>)}</div><div className="lg:hidden">{tab==="board"?board:tab==="team"?team:activity}</div><div className="hidden lg:block">{board}</div></div></div><p className="my-3 border-l-2 border-[#b5a078] bg-muted p-3 text-sm" role="status">{g.notice}</p><div className="sticky bottom-0 z-20 -mx-3 border-t border-border bg-background/95 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur sm:static sm:mx-0 sm:border-0 sm:px-0"><button className={`${primary} w-full`} disabled={g.paused||!canShip(g)} onClick={()=>dispatch({type:"ship"})}>{r.core<4?"Complete original scope to ship":g.elapsed<45?"Awaiting stakeholder sign-off":"Ship project now"}</button><p className={`${muted} mt-1 text-center`}>Sign-off opens at 30s remaining. Unfinished commitments reduce your score.</p></div>
 </>:<div className="space-y-4"><section className={`${panel} p-4 text-center sm:p-8`}><p className="text-xs uppercase tracking-widest text-muted-foreground">Project retrospective</p><div className="my-3 font-serif text-6xl tabular-nums">{r.score}<span className="text-2xl text-muted-foreground">/100</span></div><h2 className="font-serif text-3xl">{r.title}</h2><p className="mt-2 text-sm text-muted-foreground">{r.success?"Original checkout successfully delivered.":"Original checkout is incomplete. The launch announcement has been quietly deleted."}</p><p className={`${muted} mt-1`}>{g.reason==="shipped"?"Shipped early":"Deadline reached"} · {Math.ceil(g.elapsed)} seconds elapsed</p></section><div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"><Stat label="Core tasks" value={`${r.core}/4`}/><Stat label="Extra tasks" value={`${r.extras}/${r.extras+r.unfinished}`}/><Stat label="Team morale" value={`${fmt(g.morale)}%`}/><Stat label="Trust" value={`${fmt(g.trust)}%`}/><Stat label="Budget left" value={fmt(g.budget)}/><Stat label="Unfinished extras" value={r.unfinished}/></div><div className={`${panel} p-4`}><h3 className="font-medium">Fictional employee review · {(1+g.morale*.04).toFixed(1)}/5</h3><p className="mt-2 text-sm italic text-muted-foreground">“{g.departures?"The job description said fast-paced. I did not realize it meant a different project every day.":g.morale<50?"The roadmap is a suggestion box with deadlines.":g.morale<75?"Great colleagues. Very creative interpretations of scope.":"Management actually protected the team. I suspect this is a bug."}”</p></div><details className={`${panel} p-4`} open><summary className="cursor-pointer font-medium">Achievements · {new Set([...saved.unlocked,...unlock(g)]).size}/{ACHIEVEMENTS.length}</summary><div className="mt-3 grid gap-2 sm:grid-cols-2">{ACHIEVEMENTS.map(([id,n,desc])=>{const earned=saved.unlocked.includes(id)||unlock(g).includes(id);return <div key={id} className={`${panel} flex items-start gap-3 p-3`}>{earned?<Trophy className="mt-1 size-4 shrink-0 text-[#b5a078]"/>:<Lock className="mt-1 size-4 shrink-0 text-muted-foreground"/>}<div><p className="text-sm font-medium">{n}</p><p className={muted}>{desc}</p></div></div>})}</div></details><details className={`${panel} p-4`}><summary className="cursor-pointer font-medium">Project history · {g.logs.length} events</summary><div className="mt-3 space-y-2">{g.logs.map((l,i)=><p key={i} className="border-t border-border pt-2 text-xs text-muted-foreground">{Math.floor(l.at)}s · {l.text}</p>)}</div></details><button className={`${primary} w-full`} onClick={start}>Start another innocent little project</button><p className={`${muted} text-center`}>Next project: a simple landing page. What could possibly go wrong?</p></div>}
 </main><Footer/></div>
}
