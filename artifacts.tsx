import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Artifacts } from "@/components/artifacts"
import { FeaturedProduct } from "@/components/featured-product"
import { SeenPoints } from "@/components/seen-points"
import { Doctrine } from "@/components/doctrine"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <FeaturedProduct />
      <Artifacts />
      <SeenPoints />
      <Doctrine />
      <Footer />
    </main>
  )
}
