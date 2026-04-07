import Link from "next/link"

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 pt-16">
      <div className="max-w-3xl mx-auto text-center">
        {/* Main Title */}
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light tracking-wide mb-8">
          The Entity Awakens
        </h1>

        {/* Clarifying Subline */}
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-12 text-balance">
          A living archive of symbolic objects, rituals and creations — a cultural system built through artifacts, not
          transactions.
        </p>

        {/* User Path Guidance */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link
            href="#artifacts"
            className="px-8 py-3 bg-foreground text-background text-xs tracking-[0.2em] hover:bg-foreground/90 transition-colors"
          >
            EXPLORE ARTIFACTS
          </Link>
          <Link
            href="#doctrine"
            className="px-8 py-3 border border-foreground/20 text-xs tracking-[0.2em] hover:bg-foreground/5 transition-colors"
          >
            READ DOCTRINE
          </Link>
        </div>

        {/* Subtle guidance for new visitors */}
        <p className="text-xs tracking-wider text-muted-foreground/60">First time here? Start with Revelations.</p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-muted-foreground/30 to-transparent" />
      </div>
    </section>
  )
}
