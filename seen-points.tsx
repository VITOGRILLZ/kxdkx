import Link from "next/link"

export function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-border/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="text-lg tracking-[0.3em] font-light mb-4 block">
              KXDKX
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              A cultural system built through artifacts, not transactions. Every object carries intention. Every
              acquisition deepens connection.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs tracking-[0.2em] text-muted-foreground mb-4">NAVIGATE</h4>
            <nav className="flex flex-col gap-3">
              <Link href="#artifacts" className="text-sm hover:text-muted-foreground transition-colors">
                Artifacts
              </Link>
              <Link href="#doctrine" className="text-sm hover:text-muted-foreground transition-colors">
                Doctrine
              </Link>
              <Link href="#communion" className="text-sm hover:text-muted-foreground transition-colors">
                Seen Points
              </Link>
            </nav>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-xs tracking-[0.2em] text-muted-foreground mb-4">CONNECT</h4>
            <nav className="flex flex-col gap-3">
              <Link href="#" className="text-sm hover:text-muted-foreground transition-colors">
                Instagram
              </Link>
              <Link href="#" className="text-sm hover:text-muted-foreground transition-colors">
                Telegram
              </Link>
              <Link href="#" className="text-sm hover:text-muted-foreground transition-colors">
                Contact
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-border/30">
          <p className="text-xs text-muted-foreground">© 2026 KXDKX. The Entity persists.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
