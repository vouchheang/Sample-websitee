"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Phone, Sparkles, GraduationCap, Briefcase, Award } from "lucide-react"
import { useEffect, useRef, useState } from "react"

function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return { ref, isVisible }
}

export function CTASection() {
  const { ref, isVisible } = useScrollAnimation()

  const stats = [
    { icon: GraduationCap, value: "5,000+", label: "Graduates" },
    { icon: Briefcase, value: "95%", label: "Employment" },
    { icon: Award, value: "25+", label: "Years" },
  ]

  return (
    <section ref={ref} className="relative py-20 lg:py-28 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-primary/80 animate-gradient-shift" />

      {/* Animated shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating circles */}
        <div className="absolute top-10 left-10 w-32 h-32 border border-primary-foreground/10 rounded-full animate-float" />
        <div className="absolute top-20 right-20 w-48 h-48 border border-primary-foreground/10 rounded-full animate-float animation-delay-300" />
        <div className="absolute bottom-10 left-1/4 w-24 h-24 border border-primary-foreground/10 rounded-full animate-float animation-delay-500" />

        {/* Morphing blob */}
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary-foreground/5 rounded-full blur-3xl animate-morph" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-morph animation-delay-1000" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />

        {/* Animated lines */}
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-primary-foreground/20 to-transparent animate-shimmer"
            style={{
              top: `${20 + i * 15}%`,
              left: 0,
              right: 0,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
        <div className="text-center">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm text-primary-foreground text-sm font-medium mb-8 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <Sparkles className="w-4 h-4 animate-pulse" />
            Limited seats available for 2024-2025
          </div>

          {/* Heading */}
          <h2
            className={`text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl text-balance transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            Ready to{" "}
            <span className="relative inline-block">
              Transform
              <svg
                className="absolute -bottom-2 left-0 w-full h-3 text-accent animate-text-reveal"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,6 Q50,0 100,6 T200,6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            Your Future?
          </h2>

          <p
            className={`mt-6 text-lg lg:text-xl text-primary-foreground/80 max-w-2xl mx-auto transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            Join thousands of successful graduates who have transformed their careers through our programs. Your journey
            to a better future starts here.
          </p>

          {/* Stats */}
          <div
            className={`mt-10 flex flex-wrap justify-center gap-8 lg:gap-16 transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center group cursor-default"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-center gap-2 mb-1">
                  <stat.icon className="w-6 h-6 text-accent group-hover:scale-110 group-hover:rotate-12 transition-transform" />
                  <span className="text-3xl lg:text-4xl font-bold text-primary-foreground">{stat.value}</span>
                </div>
                <span className="text-sm text-primary-foreground/70">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div
            className={`mt-12 flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="group relative overflow-hidden hover:scale-105 transition-transform shadow-xl"
            >
              <Link href="/admissions">
                <span className="relative z-10 flex items-center">
                  Apply Now
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-2" />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/90 to-secondary animate-shimmer" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="group bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all duration-300 hover:scale-105"
              asChild
            >
              <Link href="/contact">
                <Phone className="mr-2 h-4 w-4 transition-transform group-hover:rotate-12" />
                Contact Us
              </Link>
            </Button>
          </div>

          {/* Trust badges */}
          <div
            className={`mt-12 flex flex-wrap justify-center items-center gap-6 text-primary-foreground/60 text-sm transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              Government Recognized
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              Industry Certified
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              Scholarship Available
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
