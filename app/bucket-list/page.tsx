import { BucketListSection } from '@/components/bucket-list-section'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'Bucket List | Yash Mahadik',
  description: 'A personal roadmap of places to go, things to build, and ideas to explore.',
}

export default function BucketListPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <BucketListSection />
      <Footer />
    </main>
  )
}
