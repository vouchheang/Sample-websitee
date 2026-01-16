import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { OverviewSection } from "@/components/overview-section"
import { FeaturedCourses } from "@/components/featured-courses"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CTASection } from "@/components/cta-section"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
          <OverviewSection />
          <FeaturedCourses />
          <TestimonialsSection />
          <CTASection />
      </main>
      <Footer />
    </div>
  )
}
