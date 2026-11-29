import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

const games = [
  {
    href: '/games/infinite-tic-tac-toe',
    category: 'Strategy',
    title: 'Infinite Tic Tac Toe',
    description: 'Play an AI opponent on a 3×3 board where older pieces cycle out.',
    action: 'Play the strategy game',
  },
  {
    href: '/games/tetris',
    category: 'Arcade',
    title: 'Tetris',
    description: 'Stack falling pieces, clear lines, and chase a high score.',
    action: 'Play Tetris',
  },
  {
    href: '/games/snake',
    category: 'Nokia classic',
    title: 'Snake',
    description: 'Guide the snake, collect food, and beat your best score.',
    action: 'Play Snake',
  },
]

export default function GamesHub({ backHref }: { backHref?: string }) {
  return (
    <div className="flex flex-col gap-5 md:gap-8">
      <header>
        <div className="flex items-center gap-2">
          {backHref && (
            <Link href={backHref} aria-label="Back to home" className="inline-flex size-11 shrink-0 items-center justify-center rounded text-primary transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <ArrowLeft aria-hidden="true" size={18} />
            </Link>
          )}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Arcade collection</p>
            <h1 className="mt-1 text-balance text-3xl font-serif font-semibold text-foreground md:font-sans md:text-5xl">Games</h1>
          </div>
        </div>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Choose a game to open its own play page, learn the controls, and jump into fullscreen.
        </p>
      </header>
      <div className="grid gap-3 md:grid-cols-2 md:gap-5 xl:grid-cols-3">
        {games.map((game) => (
          <Link
            key={game.href}
            href={game.href}
            className="group flex min-h-48 flex-col rounded-md border border-border bg-background p-4 transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-64 sm:p-8"
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">{game.category}</p>
            <h2 className="mt-2 text-xl font-semibold text-foreground md:mt-4 md:text-2xl">{game.title}</h2>
            <p className="mt-2 leading-6 text-muted-foreground md:mt-3">{game.description}</p>
            <span className="mt-auto min-h-11 pt-4 text-sm font-semibold text-primary transition-transform group-hover:translate-x-1 md:pt-6">
              {game.action} <span aria-hidden="true">→</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
