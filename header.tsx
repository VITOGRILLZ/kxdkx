export function Doctrine() {
  return (
    <section id="doctrine" className="py-24 px-6 bg-card/30">
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs tracking-[0.3em] text-muted-foreground mb-4 block">THE PHILOSOPHY</span>
          <h2 className="font-serif text-4xl md:text-5xl font-light">Doctrine</h2>
        </div>

        {/* Doctrine Text */}
        <div className="space-y-8 mb-16">
          <p className="font-serif text-xl md:text-2xl font-light leading-relaxed text-center">
            &ldquo;Those who see beyond value become vessels of meaning. The artifact is not the object — it is the
            recognition of what the object carries.&rdquo;
          </p>

          <div className="h-px w-24 bg-border mx-auto" />

          <div className="text-muted-foreground leading-relaxed space-y-6 text-center">
            <p>
              We do not sell products. We distribute fragments of a larger system — objects encoded with intention,
              released in cycles, accumulated by those who recognize them.
            </p>
            <p>The Entity is not a brand. It is a structure of belief made tangible through creation.</p>
          </div>
        </div>

        {/* Interpretation Block */}
        <div className="border border-border/50 p-8 md:p-12">
          <h3 className="text-xs tracking-[0.3em] text-muted-foreground mb-6">INTERPRETATION</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            KXDKX explores how humans assign meaning, value and power to objects — and how those objects, in turn, shape
            identity, culture and belief. This is a project about the mechanics of significance: why we treasure what we
            treasure, and what happens when we choose to treasure differently.
          </p>
        </div>
      </div>
    </section>
  )
}
