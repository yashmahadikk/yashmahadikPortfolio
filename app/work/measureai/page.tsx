"use client"

import Link from "next/link"
import { ArrowLeft, Scan, Clock, Target, Cpu } from "lucide-react"

export default function MeasureAIProject() {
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
            COMPUTER VISION
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-foreground mb-6 leading-tight">
            MeasureAI - AI Dimension Mapper
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed mb-8">
            A computer-vision dimension-mapping concept for furniture and retail workflows. Existing summaries mix capture time, inference time, end-to-end task time, and accuracy; without the underlying sample and definitions, I am not presenting a percentage lift or verified performance result.
          </p>
        </div>
      </section>

      {/* Visual */}
      <section className="px-6 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="aspect-video bg-emerald-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Scan size={80} className="text-emerald-600 mx-auto mb-4" />
              <span className="text-4xl font-bold text-emerald-600/50">MeasureAI</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-6 bg-emerald-50">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-3 text-2xl font-bold text-foreground">What a useful evaluation must separate</h2>
          <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
            <li>Time to capture an image, model inference time, and complete task time.</li>
            <li>Measurement error by object type, dimensions, device, and lighting conditions.</li>
            <li>Sample size, ground-truth method, and how often a person corrects the result.</li>
            <li>Return reduction only after a controlled test links measurement quality to purchase outcomes.</li>
          </ul>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-start">
              <Cpu className="text-primary mb-4" size={32} />
              <h3 className="font-bold text-foreground mb-2">Computer Vision</h3>
              <p className="text-muted-foreground">Advanced ML models for accurate real-time dimension detection and measurement.</p>
            </div>
            <div className="flex flex-col items-start">
              <Clock className="text-primary mb-4" size={32} />
              <h3 className="font-bold text-foreground mb-2">Instant Processing</h3>
              <p className="text-muted-foreground">Inference latency and measurement accuracy need separate definitions, samples, and ground truth before a performance claim is made.</p>
            </div>
            <div className="flex flex-col items-start">
              <Target className="text-primary mb-4" size={32} />
              <h3 className="font-bold text-foreground mb-2">Precision Mapping</h3>
              <p className="text-muted-foreground">Millimeter-level accuracy for manufacturing and quality control.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Role */}
      <section className="py-16 px-6 bg-slate-50 dark:bg-slate-900/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8">My Role</h2>
          <div className="prose prose-lg text-muted-foreground">
            <p>The current project record describes a dimension-mapping concept but does not include the study, model, or evaluation records needed to verify performance or outcomes.</p>
            <ul className="mt-6 list-disc space-y-2 pl-5">
              <li>Define capture, inference, and end-to-end task-time boundaries.</li>
              <li>Document the ground-truth method and measurement error by object and device.</li>
              <li>Record correction rates, failure cases, and sample composition.</li>
              <li>Connect any later return-rate claim to an eligible population and controlled evidence.</li>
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
