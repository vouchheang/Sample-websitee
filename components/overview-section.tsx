"use client"

import { CheckCircle, Target, Eye, Heart } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const features = [
  "Industry-aligned curriculum developed with employers",
  "State-of-the-art training facilities and workshops",
  "Experienced instructors with real-world expertise",
  "Hands-on practical training from day one",
  "Strong industry partnerships for internships",
  "Career placement support and guidance",
]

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
      { threshold: 0.2 },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return { ref, isVisible }
}

export function OverviewSection() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section ref={ref} className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 items-center">
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-12 h-0.5 bg-primary animate-pulse" />
              <p className="text-sm font-semibold text-primary uppercase tracking-wider">About CITA</p>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance leading-tight">
              Transforming Lives Through <span className="text-gradient-animate">Quality Technical Education</span>
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              For over 25 years, Cambodia Institute of Technology and Agriculture has been at the forefront of
              vocational education, preparing students for successful careers in high-demand industries. Our
              comprehensive programs combine theoretical knowledge with practical experience.
            </p>

            <ul className="mt-8 space-y-4">
              {features.map((feature, index) => (
                <li
                  key={feature}
                  className={`flex items-start gap-3 transition-all duration-500 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}
                  style={{ transitionDelay: `${index * 100 + 300}ms` }}
                >
                  <div className="relative">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5 transition-transform hover:scale-110" />
                    <div className="absolute inset-0 bg-primary/20 rounded-full blur animate-pulse" />
                  </div>
                  <span className="text-muted-foreground hover:text-foreground transition-colors">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`relative transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div className="relative group">
              {/* Decorative frame */}
              <div className="absolute -inset-4 border-2 border-dashed border-primary/20 rounded-2xl animate-pulse" />

              <img
                src="/students-in-modern-technical-workshop-training-wit.jpg"
                alt="Students in technical workshop"
                className="rounded-xl shadow-2xl relative z-10 transition-transform duration-500 group-hover:scale-[1.02]"
              />

              <div className="absolute -bottom-8 -left-8 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl animate-float hover-lift z-20">
                <p className="text-5xl font-bold">25+</p>
                <p className="text-sm opacity-90">Years of Excellence</p>
              </div>

              <div className="absolute -top-6 -right-6 bg-background shadow-xl p-4 rounded-xl animate-float animation-delay-300 hover-lift z-20 border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <Target className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">95%</p>
                    <p className="text-xs text-muted-foreground">Job Placement</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`mt-24 grid md:grid-cols-3 gap-8 transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {[
            {
              icon: Eye,
              title: "Our Vision",
              description:
                "To be the leading technical and vocational training institute in Cambodia, recognized for excellence in skills education.",
            },
            {
              icon: Target,
              title: "Our Mission",
              description:
                "To develop skilled professionals through quality education, practical training, and strong industry partnerships.",
            },
            {
              icon: Heart,
              title: "Our Values",
              description: "Excellence, integrity, innovation, and commitment to transforming lives through education.",
            },
          ].map((item, index) => (
            <div
              key={item.title}
              className="group bg-card p-8 rounded-2xl shadow-lg border border-border hover-lift card-tilt transition-all duration-300"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors group-hover:scale-110 transform duration-300">
                <item.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
