"use client"

import type React from "react"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play, ChevronDown, Sparkles, GraduationCap, Users, Award } from "lucide-react"
import { useEffect, useState, useRef } from "react"
import { VideoBackground } from "@/components/ui/video-background"

function AnimatedCounter({
  target,
  suffix = "",
  duration = 2000,
}: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.5 },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return

    const steps = 60
    const increment = target / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [target, duration, isVisible])

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-primary/20 rounded-full animate-particle-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${4 + Math.random() * 4}s`,
          }}
        />
      ))}
    </div>
  )
}

function TypewriterText({ texts }: { texts: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentText = texts[currentIndex]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentText.length) {
            setDisplayText(currentText.slice(0, displayText.length + 1))
          } else {
            setTimeout(() => setIsDeleting(true), 2000)
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1))
          } else {
            setIsDeleting(false)
            setCurrentIndex((prev) => (prev + 1) % texts.length)
          }
        }
      },
      isDeleting ? 50 : 100,
    )

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentIndex, texts])

  return (
    <span className="text-primary">
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  )
}

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) / 50
    const y = (e.clientY - rect.top - rect.height / 2) / 50
    setMousePosition({ x, y })
  }

  return (
    <section className="relative overflow-hidden min-h-screen flex items-center" onMouseMove={handleMouseMove}>
      {/* Video background only for hero */}
      <VideoBackground 
        videoSrc="/36950-415142664_small.mp4" 
        overlayOpacity={0.6}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent">
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-transparent" />
      </div>

      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-morph"
          style={{ transform: `translate(${mousePosition.x * 2}px, ${mousePosition.y * 2}px)` }}
        />
        <div
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl animate-morph animation-delay-500"
          style={{ transform: `translate(${-mousePosition.x * 2}px, ${-mousePosition.y * 2}px)` }}
        />
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-primary/5 rounded-full blur-2xl animate-pulse animation-delay-1000" />
      </div>

      <FloatingParticles />

      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 hover-glow cursor-default group">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span className="relative">
                Enrollment Open for 2024-2025
                <span className="absolute inset-0 animate-shimmer" />
              </span>
              <span className="w-2 h-2 bg-green-500 rounded-full animate-ping-slow" />
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl leading-tight">
              <span className="block overflow-hidden">
                <span
                  className={`inline-block transition-transform duration-700 ${isVisible ? "translate-y-0" : "translate-y-full"}`}
                >
                  Build Your Future
                </span>
              </span>
              <span className="block mt-2 overflow-hidden">
                <span
                  className={`inline-block transition-transform duration-700 delay-200 ${isVisible ? "translate-y-0" : "translate-y-full"}`}
                >
                  With{" "}
                  <span className="text-gradient-animate">Practical Skills</span>
                </span>
              </span>
            </h1>

            <p
              className={`mt-6 text-lg leading-relaxed text-muted-foreground max-w-xl transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              Cambodia Institute of Technology and Agriculture (CITA) offers industry-recognized vocational and
              technical programs designed to equip you with hands-on skills for successful careers.
            </p>

            <div
              className={`mt-10 flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              <Button
                size="lg"
                asChild
                className="group relative overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/25"
              >
                <Link href="/admissions">
                  <span className="relative z-10 flex items-center">
                    Apply Now
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-2" />
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-primary animate-gradient-shift" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="group transition-all duration-300 hover:scale-105 bg-transparent hover:bg-primary/5"
              >
                <Link href="/courses">
                  <Play className="mr-2 h-4 w-4 transition-transform group-hover:scale-125" />
                  Explore Courses
                </Link>
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6">
              {[
                { icon: GraduationCap, value: 5000, suffix: "+", label: "Graduates", delay: 600 },
                { icon: Award, value: 95, suffix: "%", label: "Employment Rate", delay: 800 },
                { icon: Users, value: 20, suffix: "+", label: "Programs", delay: 1000 },
              ].map((stat, index) => (
                <div
                  key={stat.label}
                  className={`group cursor-default transition-all duration-700 hover-lift ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                  style={{ transitionDelay: `${stat.delay}ms` }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <stat.icon className="w-5 h-5 text-accent transition-transform group-hover:scale-110 group-hover:rotate-12" />
                    <p className="text-2xl lg:text-3xl font-bold text-primary">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right content - Logo showcase with enhanced animations */}
          <div
            className={`relative flex items-center justify-center transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
          >
            <div className="absolute w-[450px] h-[450px] lg:w-[550px] lg:h-[550px]">
              {/* Outer ring */}
              <div className="absolute inset-0 border border-primary/10 rounded-full animate-rotate-slow" />
              {/* Second ring */}
              <div className="absolute inset-6 border-2 border-dashed border-primary/20 rounded-full animate-rotate-reverse" />
              {/* Third ring */}
              <div className="absolute inset-12 border border-accent/30 rounded-full animate-rotate-slow animation-delay-500" />
              {/* Inner ring */}
              <div className="absolute inset-20 border-2 border-primary/15 rounded-full animate-pulse" />
            </div>

            <div className="absolute w-4 h-4 bg-primary rounded-full top-20 left-20 animate-bounce-subtle" />
            <div className="absolute w-3 h-3 bg-accent rounded-full bottom-32 right-16 animate-bounce-subtle animation-delay-300" />
            <div className="absolute w-5 h-5 bg-primary/50 rounded-full top-40 right-10 animate-float animation-delay-500" />
            <div className="absolute w-2 h-2 bg-accent/70 rounded-full bottom-20 left-32 animate-float animation-delay-700" />

            <div
              className="relative z-10 animate-float-rotate"
              style={{ transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)` }}
            >
              <div className="relative">
                {/* Pulsing glow behind logo */}
                <div className="absolute inset-0 bg-primary/30 rounded-full blur-3xl animate-pulse scale-110" />
                <div className="absolute inset-0 bg-accent/20 rounded-full blur-2xl animate-pulse animation-delay-500 scale-105" />

                <Image
                  src="/cita-logo.png"
                  alt="CITA - Cambodia Institute of Technology and Agriculture"
                  width={300}
                  height={300}
                  className="relative z-10 w-60 h-60 lg:w-80 lg:h-80 drop-shadow-2xl animate-glow-pulse"
                  priority
                />
              </div>
            </div>

            <div className="absolute top-5 right-5 lg:top-10 lg:right-10 bg-background/95 backdrop-blur-sm shadow-xl rounded-2xl px-5 py-4 animate-float animation-delay-200 hover-lift border border-primary/10">
              <div className="flex items-center gap-2">
                <Award className="w-6 h-6 text-accent animate-bounce-subtle" />
                <div>
                  <p className="text-2xl font-bold text-primary">25+</p>
                  <p className="text-xs text-muted-foreground">Years Experience</p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-5 left-5 lg:bottom-10 lg:left-5 bg-background/95 backdrop-blur-sm shadow-xl rounded-2xl px-5 py-4 animate-float animation-delay-400 hover-lift border border-accent/10">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-primary animate-wave" />
                <div>
                  <p className="text-2xl font-bold text-accent">100%</p>
                  <p className="text-xs text-muted-foreground">Industry Ready</p>
                </div>
              </div>
            </div>

            <div className="absolute top-1/2 -right-4 lg:right-0 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-xl rounded-2xl px-4 py-3 animate-float animation-delay-600 hover-lift">
              <p className="text-lg font-bold">TVET</p>
              <p className="text-xs opacity-90">Certified</p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-xs text-muted-foreground animate-pulse">Scroll to explore</span>
          <div className="relative">
            <ChevronDown className="h-6 w-6 text-primary animate-bounce" />
            <div className="absolute inset-0 animate-ripple">
              <ChevronDown className="h-6 w-6 text-primary/30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
