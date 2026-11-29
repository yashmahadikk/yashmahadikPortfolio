import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import GamesHub from '@/components/games-hub'

export const metadata = {
  title: 'Games | Yash Mahadik',
  description: 'Play classic arcade and strategy games, including AI-powered challenges.'
}

export default function GamesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      <section className="px-4 py-6 md:px-6 md:py-24 md:pt-32">
        <div className="mx-auto max-w-6xl">
          <GamesHub backHref="/" />
        </div>
      </section>

      <Footer />
    </main>
  )
}
