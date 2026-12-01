"use client"

import Link from "next/link"
import { ArrowLeft, Film, Sparkles, Zap, Play, ArrowUpRight } from "lucide-react"

export default function AgarProject() {
  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <Link href="/work" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={18} />
            Back to Portfolio
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-primary text-sm font-semibold tracking-wider mb-4">
            AI ENTERTAINMENT
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-foreground mb-6 leading-tight">
            Agar - AI Movies/Web Series Creation
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed mb-4">
            AGAR is an AI-native cinema concept: a viewer shapes a story and watches a personalized screen experience. The initial product question is narrower than a full film—what short, complete experience can meet a quality bar at a wait and cost users will accept? Generation cost, quality, and demand are still being investigated.
          </p>
          <p className="text-xl text-muted-foreground leading-relaxed mb-8">
            Currently building the MVP — optimizing video generation unit economics and time-to-generate to reach production viability.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://canva.link/rwk5uu8nrkfhuu1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-md"
            >
              View the deck
              <ArrowUpRight size={20} />
            </a>
            <Link
              href="/case-studies/agar-unit-economics"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground font-semibold hover:border-primary hover:text-primary transition-colors rounded-md"
            >
              Read the feasibility and economics study
              <ArrowUpRight size={18} />
            </Link>
            <a
              href="https://forms.gle/YH1cJnupbnoYiS1BA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-transparent text-foreground font-semibold border border-border hover:border-primary hover:text-primary transition-colors rounded-md"
            >
              Join the Waitlist
              <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Visual */}
      <section className="px-6 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="aspect-video bg-cyan-100 dark:bg-cyan-900/40 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Film size={80} className="text-cyan-600 dark:text-cyan-400 mx-auto mb-4" />
              <span className="text-4xl font-bold text-cyan-600/50 dark:text-cyan-500/50">Agar</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6 bg-cyan-50 dark:bg-cyan-900/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-start">
              <Sparkles className="text-primary mb-4" size={32} />
              <h3 className="font-bold text-foreground mb-2">Generative AI</h3>
              <p className="text-muted-foreground">State-of-the-art AI models for script generation, scene composition, and visual storytelling.</p>
            </div>
            <div className="flex flex-col items-start">
              <Play className="text-primary mb-4" size={32} />
              <h3 className="font-bold text-foreground mb-2">Content Creation</h3>
              <p className="text-muted-foreground">End-to-end pipeline from concept to finished video content ready for distribution.</p>
            </div>
            <div className="flex flex-col items-start">
              <Zap className="text-primary mb-4" size={32} />
              <h3 className="font-bold text-foreground mb-2">Visual Storytelling</h3>
              <p className="text-muted-foreground">Cinematic quality output with AI-driven camera angles, lighting, and post-production.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Role */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8">My Role</h2>
          <div className="prose prose-lg text-muted-foreground">
            <p>The concept is being assessed for feasibility; the current work is product discovery around a bounded first experience and its generation economics. No production-quality full-film capability, user demand result, or generation performance is claimed here.</p>
            <ul className="mt-6 list-disc space-y-2 pl-5">
              <li>Compare a short scene, short episodic segment, and long-form ambition.</li>
              <li>Define a quality rubric for coherence, character continuity, visual stability, and watchability.</li>
              <li>Model retries, discarded shots, assembly, storage, support, fees, and refunds.</li>
              <li>Propose demand and willingness-to-wait validation before expanding scope.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Yash Mahadik. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
