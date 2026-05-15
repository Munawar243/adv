import { Navigation } from "@/components/public/navigation"
import { HeroSection } from "@/components/public/hero-section"
import { ServicesSection } from "@/components/public/services-section"
import { FeaturesSection } from "@/components/public/features-section"
import { TestimonialsSection } from "@/components/public/testimonials-section"
import { CTASection } from "@/components/public/cta-section"
import { Footer } from "@/components/public/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  )
}
