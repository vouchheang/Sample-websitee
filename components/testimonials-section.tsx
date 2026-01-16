"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react"
import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    quote:
      "The hands-on training at CITA prepared me perfectly for my career. I landed a job within weeks of graduating. The instructors truly care about student success.",
    author: "Sokha Pich",
    role: "Agriculture Graduate, 2024",
    image: "/testimonial-sokha.jpg",
    rating: 5,
    company: "Green Fields Cambodia",
  },
  {
    quote:
      "The instructors are true professionals who share real industry experience. The practical skills I gained are invaluable in my daily work.",
    author: "Visal Chheng",
    role: "Technology Graduate, 2023",
    image: "/testimonial-visal.jpg",
    rating: 5,
    company: "Tech Solutions Co.",
  },
  {
    quote:
      "CITA gave me the confidence and skills to start my own construction business. Best investment I ever made in my future.",
    author: "Dara Sok",
    role: "Construction Graduate, 2022",
    image: "/testimonial-dara.jpg",
    rating: 5,
    company: "Dara Construction",
  },
  {
    quote:
      "The mechanical program exceeded my expectations. The workshop facilities are world-class and the training is extremely thorough.",
    author: "Chantha Kim",
    role: "Mechanic Graduate, 2024",
    image: "/testimonial-chantha.jpg",
    rating: 5,
    company: "Toyota Cambodia",
  },
  {
    quote:
      "I went from knowing nothing about electrical systems to becoming a certified electrician. CITA changed my life completely.",
    author: "Sreyleak Meas",
    role: "Electrical Graduate, 2023",
    image: "/testimonial-sreyleak.jpg",
    rating: 5,
    company: "Power Systems Ltd.",
  },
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

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const { ref, isVisible } = useScrollAnimation()

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToPrevious = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToNext = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  return (
    <section ref={ref} className="py-20 lg:py-32 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute w-64 h-64 border border-primary/5 rounded-full animate-ping-slow"
              style={{
                left: `${20 + i * 15}%`,
                top: `${10 + i * 20}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + i}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
        <div
          className={`text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-0.5 bg-accent" />
            <p className="text-sm font-semibold text-accent uppercase tracking-wider">Success Stories</p>
            <div className="w-8 h-0.5 bg-accent" />
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            What Our <span className="text-gradient-animate">Graduates</span> Say
          </h2>
        </div>

        {/* Main testimonial carousel */}
        <div
          className={`mt-16 relative transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
        >
          <div className="relative max-w-4xl mx-auto">
            {/* Navigation buttons */}
            <Button
              variant="outline"
              size="icon"
              onClick={goToPrevious}
              className="absolute -left-4 lg:-left-16 top-1/2 -translate-y-1/2 z-10 rounded-full shadow-lg hover:scale-110 transition-transform bg-background/80 backdrop-blur-sm"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={goToNext}
              className="absolute -right-4 lg:-right-16 top-1/2 -translate-y-1/2 z-10 rounded-full shadow-lg hover:scale-110 transition-transform bg-background/80 backdrop-blur-sm"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>

            {/* Testimonial card */}
            <Card className="relative overflow-hidden border-0 shadow-2xl bg-gradient-to-br from-card to-card/80">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

              <CardContent className="p-8 lg:p-12 relative">
                <Quote className="h-12 w-12 text-primary/20 absolute top-6 left-6 animate-pulse" />

                <div className="text-center">
                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 text-accent fill-accent animate-scale-in"
                        style={{ animationDelay: `${i * 100}ms` }}
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-xl lg:text-2xl text-foreground leading-relaxed font-medium animate-fade-in-scale">
                    &ldquo;{testimonials[currentIndex].quote}&rdquo;
                  </p>

                  {/* Author info */}
                  <div className="mt-8 flex flex-col items-center gap-4">
                    <div className="relative">
                      <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
                      <img
                        src={testimonials[currentIndex].image || "/placeholder.svg?height=80&width=80"}
                        alt={testimonials[currentIndex].author}
                        className="h-20 w-20 rounded-full object-cover border-4 border-background shadow-xl relative z-10 animate-scale-in"
                      />
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-lg text-foreground">{testimonials[currentIndex].author}</p>
                      <p className="text-sm text-muted-foreground">{testimonials[currentIndex].role}</p>
                      <p className="text-sm text-primary font-medium mt-1">{testimonials[currentIndex].company}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Dots indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIsAutoPlaying(false)
                    setCurrentIndex(index)
                  }}
                  className={`transition-all duration-300 rounded-full ${
                    index === currentIndex ? "w-8 h-2 bg-primary" : "w-2 h-2 bg-primary/30 hover:bg-primary/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Mini testimonials below */}
        <div
          className={`mt-16 grid md:grid-cols-3 gap-6 transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div
              key={testimonial.author}
              className={`p-6 rounded-xl bg-secondary/50 hover-lift cursor-pointer transition-all duration-300 ${index === currentIndex ? "ring-2 ring-primary" : ""}`}
              onClick={() => {
                setIsAutoPlaying(false)
                setCurrentIndex(index)
              }}
            >
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image || "/placeholder.svg?height=48&width=48"}
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
