import Link from 'next/link';
import { Mail, Linkedin, Twitter, Github, FileText } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-20">
        {/* Main Footer Content */}
        <div className="mb-10 grid grid-cols-1 gap-8 md:mb-16 md:grid-cols-4 md:gap-12">
          {/* Left Column - Bio and Social */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold text-foreground mb-2">Yash Mahadik</h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Creating Products People Will Love
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-4 mb-6">
              <a aria-label="Email Yash" href="mailto:yashmahadik2005@gmail.com?subject=Let's Connect - Product Management Discussion&body=Hi Yash,%0A%0AI'd like to connect with you regarding product management, strategy, or a potential collaboration.%0A%0ALooking forward to hearing from you!%0A%0ABest regards" className="inline-flex size-11 items-center justify-center rounded text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <Mail aria-hidden="true" size={20} />
              </a>
              <a aria-label="LinkedIn profile" href="https://linkedin.com/in/yashmahadik2" target="_blank" rel="noopener noreferrer" className="inline-flex size-11 items-center justify-center rounded text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" title="Product and strategy insights">
                <Linkedin aria-hidden="true" size={20} />
              </a>
              <a aria-label="X profile" href="https://x.com/yash_mahadik" target="_blank" rel="noopener noreferrer" className="inline-flex size-11 items-center justify-center rounded text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <Twitter aria-hidden="true" size={20} />
              </a>
              <a aria-label="GitHub profile" href="https://github.com/yashmahadikk" target="_blank" rel="noopener noreferrer" className="inline-flex size-11 items-center justify-center rounded text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <Github aria-hidden="true" size={20} />
              </a>
            </div>

          </div>

          {/* Middle Column - General Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-6">General</h4>
            <nav className="space-y-3">
              <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                Home
              </Link>
              <Link href="/blog" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                Blog
              </Link>
              <Link href="/work" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                Projects
              </Link>
              <Link href="/case-studies" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                Case Studies
              </Link>
              <Link href="/bucket-list" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                Bucket List
              </Link>
            </nav>
          </div>

          {/* Middle-Right Column - The Website Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-6">The Website</h4>
            <nav className="space-y-3">
              <Link href="/journey" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                Journey
              </Link>
              <Link href="/tools" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                Tools
              </Link>
              <Link href="/books" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                Books
              </Link>
              <Link href="/movies" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                Movies
              </Link>
              <Link href="/games" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                Games
              </Link>
              <Link href="/certificates" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                Certificates
              </Link>
              <Link href="/mentors" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                Mentors
              </Link>
              <Link href="/curated-links" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                Curated Links
              </Link>
              <Link href="/bucket-list" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                Bucket List
              </Link>
            </nav>
          </div>

          {/* Right Column - Connect Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-6">Connect</h4>
            <nav className="space-y-3">
              <a href="mailto:yashmahadik2005@gmail.com?subject=Let's Connect - Product Management Discussion&body=Hi Yash,%0A%0AI'd like to connect with you regarding product management, strategy, or a potential collaboration.%0A%0ALooking forward to hearing from you!%0A%0ABest regards" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                Email
              </a>
              <a href="tel:+917977922735" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                Phone
              </a>
              <a href="https://linkedin.com/in/yashmahadik2" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                LinkedIn
              </a>
              <a href="https://x.com/yash_mahadik" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                Twitter / X
              </a>
              <a href="https://github.com/yashmahadikk" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors block">
                GitHub
              </a>
              <a href="https://drive.google.com/drive/folders/1jll4Xyqc_uIfkDlBFyuh_4Y6SufN_P5D?usp=drive_link" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors block flex items-center gap-2">
                <FileText size={14} /> Resume
              </a>
            </nav>
          </div>
        </div>

        {/* Bottom Divider and Copyright */}
        <div className="border-t border-border pt-8">
          <p className="text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} Yash Mahadik. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
