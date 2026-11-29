import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Gamepad2 } from 'lucide-react'

type GameId = 'p0' | 'escape' | 'startup' | 'mumbai' | 'scope' | 'tic' | 'tetris' | 'snake'
type Game = { id: GameId; title: string; category: string; description: string; accent: string; href: string }

const originals: Game[] = [
  { id: 'p0', title: 'Everything Is P0', category: 'Product management', description: 'Eight stakeholders. Zero alignment.', accent: '#b88a83', href: '/games/mini/everything-is-p0' },
  { id: 'escape', title: 'Escape the Dark Pattern', category: 'UX & design', description: "Cancelling a subscription shouldn't be a full-time job.", accent: '#a395b3', href: '/games/mini/escape-the-dark-pattern' },
  { id: 'startup', title: 'Startup Simulator', category: 'Entrepreneurship', description: 'Fake it till you fund it.', accent: '#86a397', href: '/games/mini/startup-simulator' },
  { id: 'mumbai', title: 'Mumbai Local Simulator', category: 'Real-time arcade', description: 'Getting to work is the actual work.', accent: '#819bb8', href: '/games/mini/mumbai-local-simulator' },
  { id: 'scope', title: 'Scope Creep', category: 'Project management', description: 'It was supposed to be a small project.', accent: '#b5a078', href: '/games/mini/scope-creep' },
]
const classics: Game[] = [
  { id: 'tic', title: 'Infinite Tic Tac Toe', category: 'Strategy', description: 'Play an AI opponent on a 3×3 board where older pieces cycle out.', accent: '#86a397', href: '/games/infinite-tic-tac-toe' },
  { id: 'tetris', title: 'Tetris', category: 'Arcade', description: 'Stack falling pieces, clear lines, and chase a high score.', accent: '#a395b3', href: '/games/tetris' },
  { id: 'snake', title: 'Snake', category: 'Nokia classic', description: 'Guide the snake, collect food, and beat your best score.', accent: '#819bb8', href: '/games/snake' },
]

function Cover({ game }: { game: Game }) {
  const c = game.accent
  return (
    <div className="relative isolate flex aspect-[1.8/1] w-full items-center justify-center overflow-hidden rounded-sm border border-border" style={{ backgroundColor: `${c}17` }}>
      <div aria-hidden="true" className="absolute inset-0 opacity-[.15]" style={{ color: c, backgroundImage: 'radial-gradient(currentColor .75px, transparent .75px)', backgroundSize: '14px 14px' }} />
      <svg aria-hidden="true" viewBox="0 0 160 92" className="relative h-full w-full p-2 transition-transform duration-300 motion-safe:group-hover:scale-[1.035] sm:p-3" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {game.id === 'p0' ? [0, 1, 2].map(j => (
          <g key={j} transform={`translate(${26+j*9} ${10+j*19}) rotate(${j%2===0?-7:7} 45 14)`}>
            <rect width="90" height="28" rx="2" className="fill-background" stroke={c} />
            <rect x="5" y="6" width="20" height="16" rx="2" fill={c} fillOpacity=".2" />
            <text x="15" y="17" textAnchor="middle" fontSize="10" fontWeight="bold" fill={c}>P0</text>
            <path d="M32 10H79M32 18H66" stroke="currentColor" opacity=".5" />
          </g>
        )) : game.id === 'escape' ? <>
          <rect x="14" y="10" width="132" height="72" rx="3" className="fill-background" stroke={c}/><path d="M14 23H146" stroke={c}/>
          {[21,28,35].map(x=><circle key={x} cx={x} cy="16.5" r="1.5" fill={c}/>)}
          <rect x="38" y="32" width="84" height="40" rx="2" stroke={c} fill={c} fillOpacity=".13"/>
          <path d="M49 42H107M49 49H88" stroke="currentColor" opacity=".5"/><rect x="49" y="57" width="45" height="8" rx="1" fill={c}/><path d="M99 61H113" stroke="currentColor" opacity=".5"/>
          <path d="M112 64L123 84L125 75L134 73Z" fill={c} className="stroke-background"/>
        </> : game.id === 'startup' ? <>
          <path d="M22 12V76H142" stroke={c}/>
          {[19,32,25,47,63].map((h,j)=><rect key={j} x={30+j*22} y={76-h} width="14" height={h} fill={c} fillOpacity=".23" stroke={c} rx="1"/>)}
          <path d="M33 57L55 38L77 45L99 20L128 11M117 11H128V22" stroke={c} strokeWidth="1.5"/>
          <text x="23" y="87" fontSize="6.5" fill="currentColor" opacity=".65">MONTH 08</text>
        </> : game.id === 'mumbai' ? <>
          <rect x="20" y="9" width="120" height="18" rx="2" stroke={c} className="fill-background"/>
          <text x="80" y="20" textAnchor="middle" fontSize="8" fill="currentColor" fontFamily="monospace">CHURCHGATE · 2m</text>
          <rect x="15" y="36" width="130" height="39" rx="4" stroke={c} fill={c} fillOpacity=".18"/>
          {[0,1,2,3,4].map(j=><rect key={j} x={23+j*24} y="43" width="18" height="15" rx="2" stroke={c} className="fill-background"/>)}
          <path d="M15 65H145M8 84H152" stroke={c}/><circle cx="35" cy="77" r="5" fill={c}/><circle cx="125" cy="77" r="5" fill={c}/>
        </> : game.id === 'scope' ? <>
          <rect x="10" y="10" width="140" height="70" rx="2" stroke={c} className="fill-background"/><path d="M10 24H150M57 24V80M104 24V80" stroke={c}/>
          {[0,1,2].map(j=><g key={j}><text x={18+j*47} y="19" fontSize="6" fill="currentColor" opacity=".75">{['TO DO','BUILDING','DONE'][j]}</text><rect x={16+j*47} y="30" width="35" height="15" rx="2" stroke={c} fill={c} fillOpacity=".15"/><rect x={16+j*47} y="51" width="35" height="15" rx="2" stroke={c} fill={c} fillOpacity=".08"/></g>)}
          <g transform="translate(84 59) rotate(-8)"><rect width="65" height="24" rx="2" className="fill-background" stroke={c}/><text x="32.5" y="15" fontSize="8" textAnchor="middle" fill="currentColor">Just add AI.</text></g>
        </> : game.id === 'tic' ? <>
          <path d="M66 12V80M94 12V80M38 35H122M38 57H122" stroke={c} strokeWidth="1.5"/>
          {[[52,23],[80,46],[108,68]].map(([x,y],i)=><path key={i} d={`M${x-6} ${y-6}l12 12m0 -12l-12 12`} stroke="#b5a078" strokeWidth="2.5"/>)}
          {[[108,23],[52,46],[80,68]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="7" stroke="#819bb8" strokeWidth="2" opacity={i===2?.45:1}/>)}
        </> : game.id === 'tetris' ? <>
          <rect x="44" y="5" width="72" height="82" rx="2" stroke={c}/>
          {Array.from({length:8},(_,y)=>Array.from({length:7},(_,x)=><rect key={`${x}-${y}`} x={45+x*10} y={6+y*10} width="9" height="9" stroke={c} strokeOpacity=".12"/>))}
          {[[0,6],[0,7],[1,7],[2,7],[3,6],[4,6],[3,7],[4,7],[5,7],[6,7],[6,6],[6,5],[2,1],[3,1],[3,2],[4,2]].map(([x,y],j)=><rect key={j} x={45+x*10} y={6+y*10} width="9" height="9" rx="1" fill={['#86a397','#819bb8','#b5a078','#a395b3'][Math.floor(j/4)]}/>)}
        </> : <>
          <rect x="23" y="12" width="114" height="68" rx="3" stroke={c} fill={c} fillOpacity=".08"/>
          <path d="M38 64H85V48H57V28H113" stroke={c} strokeWidth="9" strokeLinecap="square"/><circle cx="125" cy="56" r="4" fill="#b88a83"/><circle cx="114" cy="26" r="1" className="fill-background"/>
        </>}
      </svg>
    </div>
  )
}

function HeroIllustration() {
  return <svg aria-hidden="true" viewBox="0 0 340 160" className="hidden h-auto w-full max-w-[340px] shrink-0 sm:block" fill="none">
    <g stroke="currentColor" opacity=".35" strokeWidth=".8">{Array.from({length:9},(_,y)=>Array.from({length:19},(_,x)=><circle key={`${x}-${y}`} cx={8+x*18} cy={8+y*18} r=".8"/>))}</g>
    <g stroke="#86a397" strokeWidth="1.5"><rect x="23" y="26" width="114" height="102" rx="4" className="fill-background"/><path d="M23 44H137"/><path d="M37 35h15M61 35h15"/><path d="M71 55v62M98 55v62M43 76h82M43 97h82"/><path d="M49 60l13 11m0 -11l-13 11M77 80l13 12m0 -12l-13 12"/><circle cx="112" cy="65" r="7"/></g>
    <g transform="translate(143 55) rotate(-9 57 34)" stroke="#a395b3" strokeWidth="1.5"><rect width="120" height="65" rx="20" className="fill-background"/><path d="M25 22v22M14 33h22"/><circle cx="91" cy="23" r="5"/><circle cx="102" cy="34" r="5"/><circle cx="80" cy="34" r="5"/><circle cx="91" cy="45" r="5"/><path d="M49 37h8m5 0h8"/></g>
    <g transform="translate(249 13)" fill="#b5a078">{[[0,0],[1,0],[1,1],[2,1]].map(([x,y],i)=><rect key={i} x={x*15} y={y*15} width="13" height="13" rx="1"/>)}</g>
    <path d="M268 111h35v18h-14v17" stroke="#819bb8" strokeWidth="8" strokeLinecap="square"/><circle cx="319" cy="144" r="4" fill="#b88a83"/>
  </svg>
}

function GameCard({ game, index, original }: { game: Game; index: number; original: boolean }) {
  return <Link href={game.href} className="group flex min-w-0 flex-col gap-3 rounded-sm border border-border bg-background p-2.5 transition-colors hover:border-foreground/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-3">
    <Cover game={game}/>
    <div className="flex flex-1 flex-col px-1 pb-1 sm:px-2 sm:pb-2">
      <p className="text-[10px] uppercase tracking-[.13em] text-muted-foreground">{original ? `${String(index+1).padStart(2,'0')} / ` : ''}{game.category}</p>
      <h3 className="mt-2 break-words font-serif text-xl leading-tight sm:text-2xl">{game.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{game.description}</p>
      <span className="mt-auto flex min-h-11 items-center justify-between gap-2 pt-2 text-sm font-medium"><span>Play game<span className="sr-only">: {game.title}</span></span><ArrowUpRight aria-hidden="true" className="size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"/></span>
    </div>
  </Link>
}

function GameSection({ id, title, description, games, original=false }: { id: string; title: string; description: string; games: Game[]; original?: boolean }) {
  return <section aria-labelledby={id} className="border-t border-border py-7 sm:py-9 lg:py-12">
    <div className="mb-4 flex items-start justify-between gap-3 sm:mb-6">
      <div className="min-w-0"><h2 id={id} className="font-serif text-[27px] leading-tight tracking-tight sm:text-4xl">{title}</h2><p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{description}</p></div>
      <span className="shrink-0 pt-1 text-xs tabular-nums text-muted-foreground">{String(games.length).padStart(2,'0')} games</span>
    </div>
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
      {games.map((game,index)=><GameCard key={game.id} game={game} index={index} original={original}/>)}
    </div>
  </section>
}

export default function GamesHub() {
  const total = originals.length + classics.length
  return <>
    <header className="pb-6 sm:pb-8 lg:pb-10">
      <div className="mb-3 flex items-center gap-3">
        <Link href="/" aria-label="Back to home" className="inline-flex size-11 shrink-0 items-center justify-center rounded-sm border border-border transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><ArrowLeft className="size-4" aria-hidden="true"/></Link>
        <p className="min-w-0 text-[10px] uppercase tracking-[.16em] text-muted-foreground sm:text-xs">The Playground / Personal Arcade</p>
      </div>
      <div className="flex items-center justify-between gap-6">
        <div className="min-w-0">
          <h1 className="font-serif text-[clamp(2.2rem,5vw,4.75rem)] leading-[1.06] tracking-tight">A little less serious.</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">Not everything has to be productive. Sometimes, it's just about playing.</p>
          <p className="mt-4 inline-flex items-center gap-2 text-xs text-muted-foreground sm:mt-5"><Gamepad2 aria-hidden="true" className="size-4"/><span>{total} games to play · {originals.length} originals · {classics.length} classics</span></p>
        </div>
        <HeroIllustration/>
      </div>
    </header>
    <GameSection id="original-games" title="Things I Built for Fun" description="Games inspired by product management, corporate chaos, startup culture and everyday life." games={originals} original/>
    <GameSection id="classic-games" title="The Classics" description="Some things never get old." games={classics}/>
    <div className="border-t border-border py-8 text-center sm:py-12"><p className="font-serif text-lg italic leading-relaxed text-muted-foreground sm:text-xl">Because even product managers need a break from productivity.</p></div>
  </>
}
