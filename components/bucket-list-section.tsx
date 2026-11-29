"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { ArrowDown, ArrowUpRight, CheckCircle2, Circle, Clock3, Compass, LayoutGrid, List, RefreshCw, Search, X, AlertCircle } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

/* Database: public.bucket_list. Read only. No image column or migrations. */
type Row = {
  id: string | number
  title?: string | null
  description?: string | null
  category?: string | null
  status?: string | null
  order_position?: number | null
  created_at?: string | null
  updated_at?: string | null
  // Optional legacy properties: not required or selected separately.
  completed?: boolean | null
  link?: string | null
}
type Status = "To Do" | "In Progress" | "Done" | "Other"
type Goal = { id: string; title: string; description: string; category: string; status: Status; originalStatus: string; link: string | null }
const STATUSES: { id: Status; heading: string; note: string; color: string }[] = [
  { id: "To Do", heading: "Someday.", note: "Things still to experience.", color: "#A395B3" },
  { id: "In Progress", heading: "In the making.", note: "Ideas becoming reality.", color: "#B5A078" },
  { id: "Done", heading: "Made it happen.", note: "Milestones worth remembering.", color: "#86A397" },
  { id: "Other", heading: "Still undefined.", note: "Goals with an unrecognized status.", color: "#929B98" },
]
const INITIAL_LIMIT = 4
const PAGE_SIZE = 200
function clean(value: unknown): string { return typeof value === "string" ? value.trim() : "" }
function safeLink(value: unknown): string | null {
  try { const url = new URL(clean(value)); return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password ? url.href : null } catch { return null }
}
function getStatus(row: Row): Status {
  const value = clean(row.status).toLowerCase()
  if (value === "to do" || value === "todo") return "To Do"
  if (value === "in progress") return "In Progress"
  if (value === "done" || value === "completed") return "Done"
  if (!value) return row.completed ? "Done" : "To Do"
  return "Other"
}
function normalizeRow(row: Row): Goal {
  return { id: String(row.id), title: clean(row.title) || "Untitled goal", description: clean(row.description),
    category: typeof row.category === "string" && row.category.trim() ? row.category : "General",
    status: getStatus(row), originalStatus: clean(row.status), link: safeLink(row.link) }
}

/* ===== Procedural SVG system =====
   Classification is entirely local. Title-specific matches precede category
   matches. Descriptions supply additional context, not new database fields.
   Hashing gives every goal a stable accent and decorative geometry. Status
   changes do not change its artwork. Unknown titles/categories get a compass.
   All graphics are conceptual, not photographic destination references. */
type Motif = "shanghai" | "ooty" | "delhi" | "japan" | "mountains" | "temple" | "city" | "travel" | "funding" | "film" | "games" | "ai" | "book" | "education" | "career" | "startup" | "product" | "research" | "fitness" | "farm" | "music" | "art" | "home" | "compass"
function hash(value: string) {
  let h = 2166136261
  for (let i = 0; i < value.length; i++) h = Math.imul(h ^ value.charCodeAt(i), 16777619)
  return h >>> 0
}
function classify(goal: Pick<Goal, "title" | "category" | "description">): Motif {
  const title = goal.title.toLowerCase(), category = goal.category.toLowerCase(), description = goal.description.toLowerCase()
  // Keep specific existing goals recognizable, even when their category is broad.
  const rules: [RegExp, Motif][] = [
    [/\bshanghai\b/, "shanghai"], [/\booty\b/, "ooty"], [/\bdelhi\b/, "delhi"], [/\bjapan\b|\bfuji\b/, "japan"],
    [/\bhimalayas?\b|\bmountains?\b|\btrek(?:king)?\b|\beverest\b|\bhike\b/, "mountains"],
    [/\btemples?\b|\barchitecture\b|\bheritage\b/, "temple"], [/\bsingapore\b|\bsilicon valley\b|\bnew york\b|\blondon\b/, "city"],
    [/\bfunding\b|\bfundrais\w*\b|\binvest\w*\b|\bfinancial\b|\bfinance\b|\bwealth\b|\bsavings\b/, "funding"],
    [/\bfilms?\b|\bfilmmak\w*\b|\bmovies?\b|\bcinema\b|\bagar\b|\bcinematograph\w*\b/, "film"],
    [/\bgames?\b|\barcade\b|\bgaming\b/, "games"], [/\bai\b|\bmachine learning\b|\bllm\b|\bneural\b|\binterview simulator\b/, "ai"],
    [/\bcattle\b|\bfarm\b|\bfarming\b|\bcows?\b|\bgarden\b/, "farm"], [/\bfitness\b|\bmarathon\b|\bgym\b|\bexercise\b|\bworkout\b|\bswim\w*\b/, "fitness"],
    [/\bmusic\b|\bguitar\b|\bpiano\b|\bsing\w*\b/, "music"], [/\bpaint\w*\b|\bsketch\w*\b|\bphotograph\w*\b|\bart\b/, "art"],
    [/\bdegree\b|\bbba\b|\bmba\b|\bgraduat\w*\b|\bdiploma\b|\bcertif\w*\b/, "education"],
    [/\bresearch\b|\bcase stud(?:y|ies)\b|\bexperiment\b|\bvalidate\b/, "research"],
    [/\bbooks?\b|\blibrary\b|\breading\b|\bwriting\b|\bauthor\b|\bpublish\b|\blearn\b|\blanguage\b/, "book"],
    [/\bstartup\b|\bfounder\b|\bco-found\w*\b|\bentrepreneur\w*\b|\bsaas\b/, "startup"],
    [/\bvisit\b|\btravel\b|\btrip\b|\bvacation\b|\bexplore\b|\bjourney\b/, "travel"],
    [/\bcareer\b|\bjob\b|\bmentor\w*\b|\bworking\b|\btalk\b|\boperations\b|\bmanagement\b/, "career"],
    [/\bportfolio\b|\bproducts?\b|\bprototype\w*\b|\bbuild\w*\b|\bwebsite\b|\bapp\b|\bsoftware\b/, "product"],
    [/\bhome\b|\bhouse\b|\bapartment\b/, "home"],
  ]
  for (const [re, motif] of rules) if (re.test(title)) return motif
  const categories: [RegExp, Motif][] = [
    [/travel|adventure|places|destination/, "travel"], [/finance|funding|money|investment/, "funding"],
    [/education|degree|academic/, "education"], [/career|professional|work/, "career"], [/learning|writing|reading|books/, "book"],
    [/research|science/, "research"], [/entrepreneur|startup|business/, "startup"], [/build|product|technology|software/, "product"],
    [/fitness|health|sport/, "fitness"], [/music/, "music"], [/creative|art|design/, "art"], [/film|movie|cinema/, "film"], [/\bai\b/, "ai"],
  ]
  for (const [re, motif] of categories) if (re.test(category)) return motif
  for (const [re, motif] of rules) if (re.test(description)) return motif
  return "compass"
}
const ACCENTS = ["#86A397", "#819BB8", "#B5A078", "#A395B3", "#B88A83", "#83A6A5", "#B49B82", "#929B98"]
function getVisual(goal: Pick<Goal, "title" | "category" | "description">) {
  const seed = hash(`${goal.category}\u0000${goal.title}`)
  return { motif: classify(goal), seed, color: ACCENTS[seed % ACCENTS.length] }
}
function Artwork({ motif }: { motif: Motif }) {
  // Artwork coordinate system: 260 × 112. Shared stroke and fill inherit color.
  switch (motif) {
    case "shanghai": return <g><path d="M28 96H232M42 96V54H62V96M73 96V40H91V96M130 96V8M116 96L130 57L144 96M160 96V15H183V96M195 96V43H218V96"/><circle cx="130" cy="32" r="13" fill="currentColor" fillOpacity=".13"/><circle cx="130" cy="58" r="7"/><path d="M164 26H179M164 36H179M164 46H179" opacity=".5"/></g>
    case "ooty": return <g><path d="M15 80L68 25L109 80M79 80L146 17L244 80" fill="currentColor" fillOpacity=".08"/>{[57,67,77,87,97].map(y=><path key={y} d={`M15 ${y}Q76 ${y+19} 130 ${y}T245 ${y}`} opacity=".6"/>)}</g>
    case "mountains": return <g><path d="M12 93L77 27L113 67L154 9L247 93Z" fill="currentColor" fillOpacity=".08"/><path d="M60 45L77 27L96 48M137 29L154 9L176 31L166 29L156 38L147 28Z"/><path d="M32 101H228"/><circle cx="218" cy="20" r="11" opacity=".5"/></g>
    case "delhi": return <g><path d="M50 95H210M68 95V32H192V95M62 32H198L192 22H68ZM78 22V13H182V22M115 95V67A15 15 0 0 1 145 67V95M82 42H178M82 49H104M156 49H178"/><path d="M78 13H182M55 102H205" opacity=".5"/></g>
    case "japan": return <g><circle cx="192" cy="26" r="17" fill="currentColor" fillOpacity=".15"/><path d="M18 94L102 14L181 94ZM76 39L102 14L128 40" fill="currentColor" fillOpacity=".07"/><path d="M164 94V52M215 94V52M151 49Q189 56 229 49M155 43Q190 51 225 43M158 63H221M178 94H201"/></g>
    case "temple": return <g><path d="M32 98H228M52 90H208V98H52ZM66 80H194V90H66ZM84 80V48H176V80M76 48H184L130 12ZM102 80V58M119 80V58M141 80V58M158 80V58" fill="currentColor" fillOpacity=".07"/><path d="M103 37H157M118 26H142"/></g>
    case "city": return <g><path d="M22 96H238M38 96V37H73V96M86 96V20H120V96M133 96V46H167V96M181 96V13H221V96" fill="currentColor" fillOpacity=".07"/>{[48,60,96,108,143,155,191,205].map((x,i)=><path key={x} d={`M${x} ${i<2?48:i<4?32:i<6?58:24}V85`} strokeDasharray="5 5" opacity=".6"/>)}</g>
    case "travel": return <g><circle cx="126" cy="56" r="41"/><ellipse cx="126" cy="56" rx="18" ry="41"/><path d="M85 56H167M93 32H159M93 80H159M32 91Q60 0 211 23" strokeDasharray="4 4"/><path d="M196 9L230 22L196 37L204 23Z" fill="currentColor" fillOpacity=".35"/></g>
    case "funding": return <g><path d="M48 13V95H218"/>{[23,40,57,74].map((h,i)=><rect key={i} x={62+i*38} y={91-h} width="25" height={h} rx="2" fill="currentColor" fillOpacity=".16"/>)}<path d="M65 56L106 38L145 25L204 7M189 7H204V22" strokeWidth="2"/></g>
    case "film": return <g><rect x="42" y="15" width="176" height="82" rx="5"/><path d="M42 30H218M42 82H218"/>{Array.from({length:7},(_,i)=><g key={i}><rect x={49+i*24} y="20" width="16" height="6" rx="1" fill="currentColor" fillOpacity=".25"/><rect x={49+i*24} y="86" width="16" height="6" rx="1" fill="currentColor" fillOpacity=".25"/></g>)}<path d="M117 40L148 56L117 72Z" fill="currentColor" fillOpacity=".22"/></g>
    case "games": return <g><path d="M82 30H178Q197 30 205 66L208 79Q211 96 192 88L163 71H97L68 88Q49 96 52 79L55 66Q63 30 82 30Z" fill="currentColor" fillOpacity=".1"/><path d="M87 40V64M75 52H99" strokeWidth="5"/>{[[172,41],[183,52],[161,52],[172,63]].map(([x,y])=><circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="currentColor"/>)}<path d="M118 55H142"/></g>
    case "ai": return <g>{[[48,23],[48,89],[130,14],[130,56],[130,98],[212,23],[212,89]].map(([x,y])=><g key={`${x}-${y}`}><path d={`M130 56L${x} ${y}`} opacity=".6"/><circle cx={x} cy={y} r="10" fill="currentColor" fillOpacity=".15"/></g>)}<circle cx="130" cy="56" r="18" strokeDasharray="3 4"/></g>
    case "book": return <g><path d="M130 27Q89 10 43 24V90Q88 76 130 96Q172 76 217 90V24Q171 10 130 27ZM130 27V96" fill="currentColor" fillOpacity=".08"/>{[38,49,60,71].map(y=><path key={y} d={`M57 ${y}Q88 ${y-7} 115 ${y+2}M145 ${y+2}Q172 ${y-7} 203 ${y}`} opacity=".55"/>)}</g>
    case "education": return <g><path d="M40 37L130 9L220 37L130 65Z" fill="currentColor" fillOpacity=".13"/><path d="M78 50V73Q130 104 182 73V50M220 37V82M215 89H225L220 77Z"/><path d="M40 37L130 65L220 37"/></g>
    case "career": return <g><rect x="53" y="31" width="154" height="66" rx="5" fill="currentColor" fillOpacity=".06"/><path d="M104 31V17H156V31M53 58H207"/><rect x="122" y="52" width="16" height="12" rx="2" fill="currentColor" fillOpacity=".35"/></g>
    case "startup": return <g><path d="M130 9Q169 35 148 78H112Q91 35 130 9Z" fill="currentColor" fillOpacity=".12"/><circle cx="130" cy="42" r="13"/><path d="M112 58L92 84H116M148 58L168 84H144M119 85L130 106L141 85"/><path d="M74 26H94M166 20H186M58 70H82M183 66H204" strokeDasharray="3 4" opacity=".5"/></g>
    case "product": return <g><rect x="37" y="15" width="186" height="82" rx="5"/><path d="M37 30H223M51 43H126M51 53H101"/>{[47,106,165].map(x=><rect key={x} x={x} y="66" width="48" height="20" rx="3" fill="currentColor" fillOpacity=".14"/>)}<path d="M159 44H208M159 53H193" opacity=".45"/>{[47,57,67].map(x=><circle key={x} cx={x} cy="22" r="2" fill="currentColor"/>)}</g>
    case "research": return <g><rect x="63" y="13" width="99" height="85" rx="4" fill="currentColor" fillOpacity=".07"/>{[27,39,51,63,75].map(y=><path key={y} d={`M76 ${y}H145`} opacity=".55"/>)}<circle cx="173" cy="59" r="24" fill="currentColor" fillOpacity=".11"/><path d="M190 77L214 101" strokeWidth="6" strokeLinecap="round"/></g>
    case "fitness": return <g><path d="M53 56H207" strokeWidth="7"/>{[37,53,191,207].map(x=><rect key={x} x={x} y="27" width="16" height="58" rx="4" fill="currentColor" fillOpacity=".19"/>)}<path d="M103 16L116 16L122 7L130 25L138 16H157" opacity=".6"/></g>
    case "farm": return <g><path d="M20 97H240M34 97V54L86 17L138 54V97M28 54L86 12L144 54M65 97V69H106V97M65 69L106 97M106 69L65 97" fill="currentColor" fillOpacity=".07"/><path d="M169 96V39M169 53Q149 40 154 25Q177 25 169 53M169 65Q192 50 197 34Q173 32 169 65M206 96V62M206 76L189 64M206 76L222 62"/></g>
    case "music": return <g><path d="M42 37H218M42 48H218M42 59H218M42 70H218M42 81H218" opacity=".35"/><path d="M102 76V22L173 12V65M102 37L173 27" strokeWidth="3"/><ellipse cx="90" cy="77" rx="13" ry="8" fill="currentColor" fillOpacity=".3"/><ellipse cx="161" cy="66" rx="13" ry="8" fill="currentColor" fillOpacity=".3"/></g>
    case "art": return <g><rect x="53" y="12" width="130" height="84" rx="3"/><circle cx="146" cy="36" r="13" fill="currentColor" fillOpacity=".13"/><path d="M61 87L100 45L130 73L152 57L175 87Z" fill="currentColor" fillOpacity=".09"/><path d="M182 77L216 16L225 21L191 82L177 88Z" fill="currentColor" fillOpacity=".23"/></g>
    case "home": return <g><path d="M41 53L130 9L219 53M60 45V97H200V45M115 97V65H145V97M78 58H100V79H78ZM160 58H182V79H160Z" fill="currentColor" fillOpacity=".07"/></g>
    default: return <g><circle cx="130" cy="56" r="40"/><circle cx="130" cy="56" r="31" strokeDasharray="2 5" opacity=".6"/><path d="M130 16V27M130 85V96M90 56H101M159 56H170M149 35L137 63L111 77L123 49Z" fill="currentColor" fillOpacity=".15"/><circle cx="130" cy="56" r="3" fill="currentColor"/><path d="M44 77Q69 8 91 22M169 89Q205 104 219 36" strokeDasharray="4 5" opacity=".45"/></g>
  }
}
function GoalVisual({ goal, compact = false }: { goal: Goal; compact?: boolean }) {
  const { motif, seed, color } = getVisual(goal)
  return <div className={`relative isolate overflow-hidden rounded-sm ${compact ? "w-20 shrink-0 sm:w-28" : "w-full"}`} style={{ backgroundColor: `${color}16`, color }}>
    <svg viewBox="0 0 260 112" className="block h-auto w-full" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {Array.from({ length: 65 }, (_, i) => <circle key={i} cx={10 + (i % 13) * 20} cy={9 + Math.floor(i / 13) * 23} r=".7" fill="currentColor" stroke="none" opacity={.12 + ((seed + i * 7) % 5) * .045} />)}
      <g opacity=".17"><circle cx={20 + seed % 54} cy={22 + (seed >>> 5) % 50} r={15 + seed % 19} /><circle cx={222 - (seed >>> 8) % 35} cy={74 - seed % 21} r={9 + seed % 15} /></g>
      <Artwork motif={motif} />
    </svg>
  </div>
}

function RoadmapIllustration() {
  return <svg viewBox="0 0 340 185" className="h-auto w-full text-foreground" aria-hidden="true" fill="none">
    {[32,47,62,77].map(r=><ellipse key={r} cx="182" cy="96" rx={r*1.55} ry={r} transform="rotate(-22 182 96)" stroke="currentColor" opacity=".12"/>)}
    <path d="M35 156C92 112 54 97 132 106S221 129 216 65S271 49 298 18" stroke="#86A397" strokeWidth="2" strokeDasharray="5 5"/>
    {[[35,156],[132,106],[216,65]].map(([x,y])=><g key={`${x}-${y}`}><circle cx={x} cy={y} r="10" fill="#86A397" opacity=".12"/><circle cx={x} cy={y} r="4" fill="#86A397"/></g>)}
    <path d="M298 9V37M277 9H298V23H277Z" stroke="#B5A078" fill="#B5A078" fillOpacity=".23"/>
    <circle cx="58" cy="38" r="19" stroke="currentColor" opacity=".35"/><path d="M58 23L64 43L52 36Z" fill="currentColor" opacity=".6"/><text x="58" y="13" fill="currentColor" opacity=".5" textAnchor="middle" fontSize="8">N</text>
  </svg>
}
function StatusIcon({ status }: { status: Status }) {
  const Icon = status === "Done" ? CheckCircle2 : status === "In Progress" ? Clock3 : status === "Other" ? AlertCircle : Circle
  return <Icon size={15} strokeWidth={1.6} className="shrink-0" aria-hidden="true" />
}
function GoalCard({ goal }: { goal: Goal }) {
  return <article className="group min-w-0 rounded-md border border-border bg-card/50 p-3 transition-colors hover:border-primary/50 sm:p-4">
    <GoalVisual goal={goal}/>
    <div className="pt-3">
      <p className="break-words text-[10px] font-medium uppercase tracking-[.12em] text-muted-foreground">{goal.category}</p>
      <h3 className="mt-1.5 break-words font-sans text-sm font-semibold leading-snug md:text-base">{goal.title}</h3>
      {goal.description && <details className="mt-2 text-xs leading-relaxed text-muted-foreground"><summary className="w-fit cursor-pointer select-none py-1 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">About this goal</summary><p className="mt-1 whitespace-pre-wrap break-words">{goal.description}</p></details>}
      {goal.link && <a href={goal.link} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-1 text-xs text-primary hover:underline">Related link <ArrowUpRight size={12}/></a>}
      {goal.status === "Done" && <p className="mt-3 flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400"><StatusIcon status="Done"/> Achieved</p>}
      {goal.status === "Other" && <p className="mt-2 break-words text-xs text-muted-foreground">Status: {goal.originalStatus}</p>}
    </div>
  </article>
}
function GoalListRow({ goal }: { goal: Goal }) {
  return <article className="flex min-w-0 items-start gap-3 border-b border-border py-4 sm:gap-5">
    <GoalVisual goal={goal} compact/>
    <div className="min-w-0 flex-1"><p className="text-[10px] uppercase tracking-wider text-muted-foreground">{goal.category}</p><h3 className="mt-1 break-words text-sm font-semibold sm:text-base">{goal.title}</h3>
      {goal.description && <details className="mt-2 text-xs leading-relaxed text-muted-foreground"><summary className="cursor-pointer hover:text-foreground">About this goal</summary><p className="mt-1 whitespace-pre-wrap break-words">{goal.description}</p></details>}
      {goal.link && <a href={goal.link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1 text-xs text-primary">Related link <ArrowUpRight size={12}/></a>}
      <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground sm:hidden"><StatusIcon status={goal.status}/>{goal.status === "Other" ? goal.originalStatus : goal.status}</p>
    </div>
    <span className="hidden shrink-0 items-center gap-2 text-xs text-muted-foreground sm:flex"><StatusIcon status={goal.status}/>{goal.status === "Other" ? goal.originalStatus : goal.status}</span>
  </article>
}

export function BucketListSection() {
  const [goals, setGoals] = useState<Goal[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [reload, setReload] = useState(0)
  const [category, setCategory] = useState<string | null>(null)
  const [query, setQuery] = useState("")
  const [view, setView] = useState<"board" | "list">("board")
  const [mobileStatus, setMobileStatus] = useState<Status>("To Do")
  const [expanded, setExpanded] = useState<Status[]>([])
  const [listLimit, setListLimit] = useState(12)

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true); setError(false)
      try {
        const supabase = createClient()
        const all: Row[] = []
        for (let offset = 0; ; offset += PAGE_SIZE) {
          const { data, error: fetchError } = await supabase.from("bucket_list").select("*")
            .order("order_position", { ascending: true, nullsFirst: false })
            .order("created_at", { ascending: false, nullsFirst: false })
            .order("id", { ascending: true }).range(offset, offset + PAGE_SIZE - 1)
          if (fetchError) throw fetchError
          const batch = (data ?? []) as Row[]
          if (cancelled) return
          all.push(...batch)
          if (batch.length < PAGE_SIZE) break
        }
        if (!cancelled) setGoals(Array.from(new Map(all.map(r => [String(r.id), normalizeRow(r)])).values()))
      } catch (err) { if (!cancelled) { console.error("Bucket list fetch failed", err); setError(true) } }
      finally { if (!cancelled) setLoading(false) }
    }
    void load()
    return () => { cancelled = true }
  }, [reload])

  const counts = useMemo(() => {
    const result: Record<Status, number> = { "To Do": 0, "In Progress": 0, Done: 0, Other: 0 }
    for (const goal of goals) result[goal.status]++
    return result
  }, [goals])
  const categories = useMemo(() => {
    const result = new Map<string, number>()
    goals.forEach(goal => result.set(goal.category, (result.get(goal.category) ?? 0) + 1))
    return Array.from(result.entries())
  }, [goals])
  const activeCategory = category !== null && categories.some(([name]) => name === category) ? category : null
  const visibleStatuses = STATUSES.filter(s => s.id !== "Other" || counts.Other > 0)
  const activeStatus = visibleStatuses.some(s => s.id === mobileStatus) ? mobileStatus : "To Do"
  const filtered = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return goals.filter(goal => (activeCategory === null || goal.category === activeCategory) && terms.every(term => `${goal.title} ${goal.description} ${goal.category}`.toLowerCase().includes(term)))
  }, [goals, activeCategory, query])
  const filteredByStatus = useMemo(() => {
    const groups: Record<Status, Goal[]> = { "To Do": [], "In Progress": [], Done: [], Other: [] }
    filtered.forEach(goal => groups[goal.status].push(goal))
    return groups
  }, [filtered])
  const resetLimits = useCallback(() => { setExpanded([]); setListLimit(12) }, [])
  const percent = goals.length ? Math.round(counts.Done * 100 / goals.length) : 0
  const canShowData = !loading && !error
  const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

  return <section data-layout="bucket-list-life-roadmap-v2" className="px-5 pb-10 pt-24 text-foreground md:px-8 lg:px-12 2xl:px-16">
    <div className="mx-auto w-full max-w-[1600px]">
      <header className="grid items-center gap-4 pb-7 lg:grid-cols-[1.8fr_1fr] lg:gap-12 lg:pb-9">
        <div><p className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[.18em] text-muted-foreground"><Compass size={14}/> The life roadmap / A work in progress</p>
          <h1 className="font-serif text-[36px] font-normal leading-[1.08] tracking-[-.035em] sm:text-[46px] lg:text-[clamp(44px,4vw,62px)]">One life.<span className="block italic text-muted-foreground">So much left to do.</span></h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">Places to go. Things to build. Ideas to explore. A life still being written.</p>
          <a href="#life-roadmap" className={`mt-3 inline-flex min-h-11 items-center gap-2 text-xs text-muted-foreground hover:text-foreground ${focus}`}>Explore the roadmap <ArrowDown size={13}/></a>
        </div><div className="hidden w-full max-w-[340px] justify-self-end lg:block"><RoadmapIllustration/></div>
      </header>
      {canShowData && <section aria-label="Bucket list progress" className="border-y border-border py-5 md:py-6">
        <div className={`grid grid-cols-2 gap-5 ${counts.Other ? "sm:grid-cols-3 lg:grid-cols-5" : "sm:grid-cols-4"}`}>
          {[{ label: "Life goals", n: goals.length }, { label: "Yet to begin", n: counts["To Do"] }, { label: "In progress", n: counts["In Progress"] }, { label: "Achieved", n: counts.Done }, ...(counts.Other ? [{label:"Other status",n:counts.Other}] : [])].map(stat=><div key={stat.label}><p className={`font-serif text-3xl tabular-nums md:text-4xl ${stat.label === "Achieved" ? "text-emerald-700 dark:text-emerald-400" : ""}`}>{String(stat.n).padStart(2,"0")}</p><p className="mt-1 text-xs text-muted-foreground">{stat.label}</p></div>)}
        </div>
        <div className="mt-5 flex h-1.5 overflow-hidden rounded-full bg-muted" role="img" aria-label={`${counts.Done} of ${goals.length} listed goals achieved`}>
          {visibleStatuses.map(s=><div key={s.id} style={{width: `${goals.length ? counts[s.id] / goals.length * 100 : 0}%`,backgroundColor:s.color}}/>)}
        </div><div className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-muted-foreground"><span>{goals.length ? `${percent}% of listed goals achieved` : "No goals listed yet"}</span><span>Not a race. Never was.</span></div>
      </section>}
      <div id="life-roadmap" className="scroll-mt-24 py-6 md:py-8">
        {loading ? <div role="status" className="space-y-4" aria-label="Loading goals"><div className="h-12 animate-pulse rounded-md bg-muted motion-reduce:animate-none"/><div className="grid gap-4 lg:grid-cols-3">{[0,1,2].map(i=><div key={i} className="h-52 animate-pulse rounded-md bg-muted motion-reduce:animate-none"/>)}</div></div>
        : error ? <div role="alert" className="border-y border-border py-12 text-center"><AlertCircle className="mx-auto text-muted-foreground" size={28}/><h2 className="mt-4 font-serif text-2xl">The roadmap is unavailable.</h2><p className="mt-2 text-sm text-muted-foreground">The goals could not be retrieved from the database.</p><button onClick={()=>setReload(x=>x+1)} className={`mt-5 inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 text-sm hover:bg-muted ${focus}`}><RefreshCw size={14}/> Try again</button></div>
        : <>
          <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-[10px] uppercase tracking-[.16em] text-muted-foreground">Explore by interest</p><button type="button" onClick={()=>setReload(x=>x+1)} className={`inline-flex min-h-11 items-center gap-2 text-xs text-muted-foreground hover:text-foreground ${focus}`}><RefreshCw size={13}/> Refresh goals</button></div>
          <nav aria-label="Goal categories" className="flex gap-2 overflow-x-auto pb-2 lg:flex-wrap">
            <button type="button" aria-pressed={activeCategory===null} onClick={()=>{setCategory(null);resetLimits()}} className={`min-h-11 shrink-0 rounded-md border px-3 text-xs ${activeCategory===null?"border-foreground bg-foreground text-background":"border-border text-muted-foreground hover:bg-muted"} ${focus}`}>All goals <span className="ml-1 opacity-70">{goals.length}</span></button>
            {categories.map(([name,count])=><button type="button" key={name} aria-pressed={activeCategory===name} onClick={()=>{setCategory(name);resetLimits()}} className={`min-h-11 shrink-0 whitespace-pre rounded-md border px-3 text-xs ${activeCategory===name?"border-foreground bg-foreground text-background":"border-border text-muted-foreground hover:bg-muted"} ${focus}`}>{name} <span className="ml-1 opacity-70">{count}</span></button>)}
          </nav>
          <div className="my-4 flex flex-wrap items-center gap-3">
            <div className="relative min-w-[180px] flex-1"><Search aria-hidden="true" size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"/><input type="search" value={query} onChange={e=>{setQuery(e.target.value);resetLimits()}} aria-label="Search goals" placeholder="Find a goal..." className="h-11 w-full rounded-md border border-border bg-background pl-10 pr-10 text-base outline-none focus:border-primary md:text-sm"/>{query&&<button type="button" onClick={()=>{setQuery("");resetLimits()}} aria-label="Clear search" className={`absolute right-1 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded ${focus}`}><X size={15}/></button>}</div>
            <div className="inline-flex rounded-md border border-border p-1" role="group" aria-label="Display layout">{(["board","list"] as const).map(v=>{const Icon=v==="board"?LayoutGrid:List;return <button type="button" key={v} aria-pressed={view===v} onClick={()=>setView(v)} className={`inline-flex min-h-9 items-center gap-2 rounded-sm px-3 text-xs capitalize ${view===v?"bg-muted text-foreground":"text-muted-foreground"} ${focus}`}><Icon size={14}/>{v}</button>})}</div>
          </div>
          <p aria-live="polite" className="mb-4 text-xs text-muted-foreground">{filtered.length} {filtered.length===1?"goal":"goals"}{activeCategory!==null?` in ${activeCategory}`:""}</p>
          {!goals.length ? <div className="border-y border-border py-12 text-center"><Compass size={30} className="mx-auto text-muted-foreground"/><h2 className="mt-4 font-serif text-2xl">A blank map.</h2><p className="mt-2 text-sm text-muted-foreground">New goals will appear here when added.</p></div>
          : !filtered.length ? <div className="border-y border-border py-12 text-center"><h2 className="font-serif text-2xl">No matching goals.</h2><button type="button" onClick={()=>{setCategory(null);setQuery("");resetLimits()}} className={`mt-4 min-h-11 rounded-md border border-border px-4 text-sm ${focus}`}>Clear filters</button></div>
          : view==="board" ? <>
            <nav aria-label="Goal status" className="mb-4 flex gap-2 overflow-x-auto pb-1 lg:hidden">{visibleStatuses.map(s=><button key={s.id} type="button" onClick={()=>setMobileStatus(s.id)} aria-pressed={activeStatus===s.id} className={`min-h-11 shrink-0 rounded-md border px-3 text-xs ${activeStatus===s.id?"border-foreground bg-foreground text-background":"border-border text-muted-foreground"} ${focus}`}>{s.id} <span className="ml-1 opacity-70">{filteredByStatus[s.id].length}</span></button>)}</nav>
            <div className={`grid min-w-0 grid-cols-1 gap-5 ${counts.Other?"lg:grid-cols-4":"lg:grid-cols-3"} xl:gap-7`}>
              {visibleStatuses.map(s=>{const group=filteredByStatus[s.id], isExpanded=expanded.includes(s.id);return <section key={s.id} className={`min-w-0 ${activeStatus===s.id?"block":"hidden lg:block"}`}>
                <div className="mb-4 border-t-2 pt-3" style={{borderColor:s.color}}><div className="flex items-center justify-between gap-2"><p className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-muted-foreground"><StatusIcon status={s.id}/>{s.id}</p><span className="font-mono text-xs tabular-nums text-muted-foreground">{group.length}</span></div><h2 className="mt-2 font-serif text-2xl tracking-tight xl:text-[28px]">{s.heading}</h2><p className="mt-1 text-xs text-muted-foreground">{s.note}</p></div>
                <div className="space-y-3">{group.slice(0,isExpanded?undefined:INITIAL_LIMIT).map(goal=><GoalCard key={goal.id} goal={goal}/>)}{!group.length&&<div className="rounded-md border border-dashed border-border py-8 text-center text-xs text-muted-foreground">No matching goals here.</div>}</div>
                {group.length>INITIAL_LIMIT&&<button type="button" aria-expanded={isExpanded} onClick={()=>setExpanded(prev=>prev.includes(s.id)?prev.filter(x=>x!==s.id):[...prev,s.id])} className={`mt-3 min-h-11 w-full rounded-md border border-border text-xs font-medium hover:bg-muted ${focus}`}>{isExpanded?"Show less":`View ${group.length-INITIAL_LIMIT} more`}</button>}
              </section>})}
            </div>
          </> : <div className="border-t border-border">{filtered.slice(0,listLimit).map(goal=><GoalListRow key={goal.id} goal={goal}/>)}{filtered.length>listLimit&&<button type="button" onClick={()=>setListLimit(n=>n+12)} className={`mx-auto mt-5 block min-h-11 rounded-md border border-border px-6 text-sm hover:bg-muted ${focus}`}>Load more ({filtered.length-listLimit} remaining)</button>}</div>}
        </>}
      </div>
      <footer className="border-t border-border py-10 text-center lg:py-14"><h2 className="font-serif text-2xl font-normal leading-tight tracking-tight md:text-3xl">Life isn't a checklist.<span className="mt-1 block italic text-muted-foreground">But it's nice to have a direction.</span></h2><p className="mt-4 text-xs text-muted-foreground">Continuously evolving. Just like me.</p></footer>
    </div>
  </section>
}
