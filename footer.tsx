"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowRight, X } from "lucide-react"
import { cn } from "@/lib/utils"

const products = {
  Revelations: [
    {
      id: 1,
      name: "Mathematical Symbols Crewneck",
      price: "$148",
      image: "/images/img-2128.jpeg",
    },
  ],
  Vestments: [
    {
      id: 2,
      name: "Mathematical Symbols Crewneck",
      price: "$148",
      image: "/images/img-2132.jpeg",
    },
    {
      id: 7,
      name: "Voicast Industries Set",
      price: "Inquire",
      image: "/images/voicast-set.jpeg",
    },
  ],
  Relics: [
    {
      id: 3,
      name: "Sylvester Ice Pendant",
      price: "Inquire",
      image: "/images/69a48984-1d36-45f6-8341-ad5d1a52a794.jpeg",
    },
    {
      id: 4,
      name: "Ghost Pendant",
      price: "Inquire",
      image: "/images/ca7839c0-38da-4b9a-8554-37979bdcf7a5.jpeg",
    },
    {
      id: 5,
      name: "Gold Gorilla Pendant",
      price: "Inquire",
      image: "/images/img-5327.jpeg",
    },
    {
      id: 6,
      name: "74 MAD Crown Pendant",
      price: "Inquire",
      image: "/images/833c7b82-bddc-4606-8145-073752b07839.jpeg",
    },
  ],
  Timepieces: [
    {
      id: 8,
      name: "Cartier Santos - Blue Cathedral",
      price: "Not Available",
      image: "/images/cartier-blue.jpeg",
      limited: "1 of 3",
    },
    {
      id: 9,
      name: "Cartier Santos - Green Cathedral",
      price: "Not Available",
      image: "/images/cartier-green.jpeg",
      limited: "1 of 3",
    },
  ],
  Shrouds: [],
  Crowns: [],
}

const categories = [
  {
    name: "Revelations",
    description: "Limited conceptual releases that introduce new ideas into the system.",
    count: 1,
  },
  {
    name: "Vestments",
    description: "Wearable artifacts that allow members to embody the narrative.",
    count: 2,
  },
  {
    name: "Relics",
    description: "Objects carrying symbolic memory or history.",
    count: 4,
  },
  {
    name: "Timepieces",
    description: "Artifacts connected to time, cycles, and permanence.",
    count: 2,
  },
  {
    name: "Shrouds",
    description: "Coverings that transform space and presence.",
    count: 0,
  },
  {
    name: "Crowns",
    description: "Pieces that mark distinction and recognition within the system.",
    count: 0,
  },
]

export function Artifacts() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)

  const toggleCategory = (name: string) => {
    setExpandedCategory(expandedCategory === name ? null : name)
  }

  return (
    <section id="artifacts" className="py-24 px-6 bg-card/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs tracking-[0.3em] text-muted-foreground mb-4 block">THE ARCHIVE</span>
          <h2 className="font-serif text-4xl md:text-5xl font-light mb-6">Artifacts</h2>
          <p className="text-muted-foreground leading-relaxed">
            Each category holds objects of specific symbolic weight. Browse by meaning, not by product type.
          </p>
        </div>

        <div className="flex flex-col gap-px bg-border">
          {categories.map((category) => {
            const isExpanded = expandedCategory === category.name
            const categoryProducts = products[category.name as keyof typeof products] || []

            return (
              <div key={category.name} className="bg-background">
                {/* Category Header */}
                <button
                  onClick={() => toggleCategory(category.name)}
                  className="w-full p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-card transition-colors text-left"
                >
                  <div className="flex-1">
                    <div className="flex items-center justify-between md:justify-start gap-4 mb-2">
                      <h3 className="font-serif text-2xl font-light">{category.name}</h3>
                      <span className="text-xs text-muted-foreground">{category.count}</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-md">{category.description}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors">
                    <span>{isExpanded ? "CLOSE" : "EXPLORE"}</span>
                    {isExpanded ? <X className="h-3 w-3" /> : <ArrowRight className="h-3 w-3" />}
                  </div>
                </button>

                <div
                  className={cn(
                    "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-border overflow-hidden transition-all duration-500",
                    isExpanded ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0",
                  )}
                >
                  {categoryProducts.map((product) => (
                    <div
                      key={product.id}
                      className="group bg-background p-4 cursor-pointer hover:bg-card transition-colors"
                    >
                      <div className="aspect-square relative mb-4 overflow-hidden bg-neutral-900">
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {"limited" in product && product.limited && (
                          <div className="absolute top-2 left-2 bg-background/90 backdrop-blur-sm px-2 py-1 text-[10px] tracking-wider text-muted-foreground">
                            {product.limited}
                          </div>
                        )}
                      </div>
                      <h4 className="text-sm font-light mb-1">{product.name}</h4>
                      <p className="text-xs text-muted-foreground">{product.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Collector guidance */}
        <p className="text-center text-xs tracking-wider text-muted-foreground/60 mt-12">
          Collectors usually begin with Artifacts. Those seeking deeper access explore Communion.
        </p>
      </div>
    </section>
  )
}
