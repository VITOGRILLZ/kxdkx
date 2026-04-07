export function SeenPoints() {
  return (
    <section id="communion" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs tracking-[0.3em] text-muted-foreground mb-4 block">THE SYSTEM</span>
          <h2 className="font-serif text-4xl md:text-5xl font-light mb-6">Seen Points</h2>
          <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Seen Points represent your contribution to the growth of the system. They unlock access, visibility, rare
            artifacts and deeper layers of the narrative.
          </p>
        </div>

        {/* Points Explanation */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-8 border border-border/50">
            <span className="font-serif text-4xl font-light block mb-4">1€</span>
            <span className="text-xs tracking-[0.2em] text-muted-foreground">= 1 SEEN POINT</span>
          </div>
          <div className="text-center p-8 border border-border/50">
            <span className="font-serif text-4xl font-light block mb-4">100</span>
            <span className="text-xs tracking-[0.2em] text-muted-foreground">EARLY ACCESS</span>
          </div>
          <div className="text-center p-8 border border-border/50">
            <span className="font-serif text-4xl font-light block mb-4">500</span>
            <span className="text-xs tracking-[0.2em] text-muted-foreground">INNER CIRCLE</span>
          </div>
        </div>

        {/* What Points Unlock */}
        <div className="border-t border-border/50 pt-12">
          <h3 className="text-xs tracking-[0.3em] text-muted-foreground mb-8 text-center">WHAT POINTS UNLOCK</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { threshold: "50+", benefit: "Priority access to new Revelations" },
              { threshold: "100+", benefit: "Early viewing of unreleased artifacts" },
              { threshold: "250+", benefit: "Invitations to private events and rituals" },
              { threshold: "500+", benefit: "Access to Inner Circle communications" },
              { threshold: "1000+", benefit: "Participation in creation of new artifacts" },
              { threshold: "∞", benefit: "The narrative continues to unfold" },
            ].map((tier) => (
              <div key={tier.threshold} className="flex items-center gap-6 py-4 border-b border-border/30">
                <span className="font-serif text-xl w-16 text-muted-foreground">{tier.threshold}</span>
                <span className="text-sm">{tier.benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
