"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

const navigation = [
  { name: "Artifacts", href: "#artifacts" },
  { name: "Doctrine", href: "#doctrine" },
  { name: "Communion", href: "#communion" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <nav className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="text-lg tracking-[0.3em] font-light">
            KXDKX
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-xs tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.name.toUpperCase()}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-6">
            <span className="text-xs tracking-wider text-muted-foreground">0 Seen Points</span>
            <Link
              href="#"
              className="text-xs tracking-[0.15em] px-4 py-2 border border-foreground/20 hover:bg-foreground hover:text-background transition-all"
            >
              ENTER
            </Link>
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2" aria-label="Toggle menu">
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-6 border-t border-border/50">
            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.name.toUpperCase()}
                </Link>
              ))}
              <div className="pt-4 mt-4 border-t border-border/50">
                <span className="text-xs tracking-wider text-muted-foreground">0 Seen Points</span>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
