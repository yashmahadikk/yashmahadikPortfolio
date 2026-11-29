import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import GamesHub from '@/components/games-hub'

export const metadata = {
  title: 'Games | Yash Mahadik',
  description: 'A personal arcade of original mini-games and timeless classics.',
}

export default function GamesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto w-full max-w-[1600px] px-3 pb-10 pt-4 sm:px-6 sm:pb-16 lg:px-10 lg:pt-24 2xl:px-12">
        <GamesHub />
      </main>
      <Footer />
    </div>
  )
}
