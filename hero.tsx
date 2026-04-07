import Image from "next/image"
import Link from "next/link"

export function FeaturedProduct() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-8">
          <span className="text-xs tracking-[0.3em] text-muted-foreground">LATEST REVELATION</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Product Images */}
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] relative bg-card overflow-hidden">
              <Image
                src="/images/img-2128.jpeg"
                alt="Mathematical Symbols Crewneck - Vista frontal"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="aspect-[3/4] relative bg-card overflow-hidden">
              <Image
                src="/images/img-2132.jpeg"
                alt="Mathematical Symbols Crewneck - Vista plana"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="aspect-[3/4] relative bg-card overflow-hidden">
              <Image
                src="/images/img-2130.jpeg"
                alt="Mathematical Symbols Crewneck - Vista lateral derecha"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="aspect-[3/4] relative bg-card overflow-hidden">
              <Image
                src="/images/img-2131.jpeg"
                alt="Mathematical Symbols Crewneck - Vista lateral izquierda"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:pl-8">
            <span className="text-xs tracking-[0.2em] text-muted-foreground mb-4 block">VESTMENT 001</span>
            <h2 className="font-serif text-3xl md:text-4xl font-light mb-6">The Language of Constants</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              A meditation on mathematical permanence. Pi, Euler&apos;s number, the imaginary unit, omega — symbols that
              exist beyond culture, time, and interpretation. Wearable artifacts for those who find meaning in what
              remains unchanged.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between py-3 border-b border-border/50">
                <span className="text-sm text-muted-foreground">Material</span>
                <span className="text-sm">Heavy Cotton 400gsm</span>
              </div>
              <div className="flex justify-between py-3 border-b border-border/50">
                <span className="text-sm text-muted-foreground">Fit</span>
                <span className="text-sm">Oversized</span>
              </div>
              <div className="flex justify-between py-3 border-b border-border/50">
                <span className="text-sm text-muted-foreground">Edition</span>
                <span className="text-sm">Limited — 50 pieces</span>
              </div>
              <div className="flex justify-between py-3 border-b border-border/50">
                <span className="text-sm text-muted-foreground">Seen Points</span>
                <span className="text-sm">+120 with purchase</span>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <span className="text-2xl font-light">€120</span>
              <Link
                href="#"
                className="flex-1 py-4 bg-foreground text-background text-center text-xs tracking-[0.2em] hover:bg-foreground/90 transition-colors"
              >
                ACQUIRE ARTIFACT
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
