"use client"

import Link from "next/link"
import { ArrowLeft, Bot, Users, TrendingUp, RefreshCw } from "lucide-react"

export default function AgileShiftProject() {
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
            TRANSFORMATION
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-foreground mb-6 leading-tight">
            AgileShift - Organization Transformation Framework
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed mb-8">
            A transformation framework for moving teams toward iterative product delivery. The archive and detail page use different population counts, and the project materials do not reconcile them; adoption and time-to-market figures are therefore omitted as verified outcomes.
          </p>
        </div>
      </section>

      {/* Visual */}
      <section className="px-6 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="aspect-video bg-violet-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Bot size={80} className="text-violet-600 mx-auto mb-4" />
              <span className="text-4xl font-bold text-violet-600/50">AgileShift</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-6 bg-violet-50">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-3 text-2xl font-bold text-foreground">Measurement record</h2>
          <p className="leading-relaxed text-muted-foreground">The project archive describes a 50-person organization while this page refers to 200+ people trained. They may refer to different scopes, but no source here resolves the difference. I have removed the adoption and delivery-speed percentages rather than infer a reconciliation. A future report should define the eligible population, adoption event, baseline, and time-to-market measure.</p>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8">Key Components</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-start">
              <RefreshCw className="text-primary mb-4" size={32} />
              <h3 className="font-bold text-foreground mb-2">Process Redesign</h3>
              <p className="text-muted-foreground">End-to-end workflow transformation from waterfall to iterative delivery.</p>
            </div>
            <div className="flex flex-col items-start">
              <Users className="text-primary mb-4" size={32} />
              <h3 className="font-bold text-foreground mb-2">Cultural Shift</h3>
              <p className="text-muted-foreground">Training programs and change management for sustainable adoption.</p>
            </div>
            <div className="flex flex-col items-start">
              <TrendingUp className="text-primary mb-4" size={32} />
              <h3 className="font-bold text-foreground mb-2">Metrics Framework</h3>
              <p className="text-muted-foreground">OKRs and velocity tracking to measure transformation success.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Role */}
      <section className="py-16 px-6 bg-slate-50 dark:bg-slate-900/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8">My Role</h2>
          <div className="prose prose-lg text-muted-foreground">
            <p>The project record presents a transformation framework, but its reported organization and participant counts do not reconcile and its adoption and time-to-market measures are undefined.</p>
            <ul className="mt-6 list-disc space-y-2 pl-5">
              <li>Reconcile whether organization size and training reach describe different populations.</li>
              <li>Define the eligible teams and observable behavior used to count adoption.</li>
              <li>Specify the time-to-market baseline, start/end events, and cohort before comparing outcomes.</li>
              <li>Report a verified scope and period before retaining impact figures.</li>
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
