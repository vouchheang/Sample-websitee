"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Leaf, Monitor, HardHat, Wrench, Zap, Factory, Clock, Users } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const courses = [
  {
    title: "Agriculture",
    description: "Learn modern farming techniques, sustainable agriculture, and agribusiness management.",
    icon: Leaf,
    duration: "18 months",
    students: 450,
    href: "/courses/agriculture",
    color: "from-green-500/10 to-emerald-500/10",
    iconColor: "text-green-600",
  },
  {
    title: "Technology",
    description: "Master IT fundamentals, software development, networking, and cybersecurity essentials.",
    icon: Monitor,
    duration: "24 months",
    students: 380,
    href: "/courses/technology",
    color: "from-blue-500/10 to-cyan-500/10",
    iconColor: "text-blue-600",
  },
  {
    title: "Construction",
    description: "Gain expertise in building trades, construction management, and civil engineering basics.",
    icon: HardHat,
    duration: "18 months",
    students: 320,
    href: "/courses/construction",
    color: "from-orange-500/10 to-amber-500/10",
    iconColor: "text-orange-600",
  },
  {
    title: "Mechanic",
    description: "Develop skills in automotive repair, diesel mechanics, and vehicle maintenance.",
    icon: Wrench,
    duration: "18 months",
    students: 290,
    href: "/courses/mechanic",
    color: "from-slate-500/10 to-gray-500/10",
    iconColor: "text-slate-600",
  },
  {
    title: "Electrical",
    description: "Train in electrical installation, maintenance, and industrial automation systems.",
    icon: Zap,
    duration: "18 months",
    students: 340,
    href: "/courses/electrical",
    color: "from-yellow-500/10 to-orange-500/10",
    iconColor: "text-yellow-600",
  },
  {
    title: "Manufacturing",
    description: "Learn CNC machining, quality control, and modern manufacturing processes.",
    icon: Factory,
    duration: "18 months",
    students: 260,
    href: "/courses/manufacturing",
    color: "from-purple-500/10 to-indigo-500/10",
    iconColor: "text-purple-600",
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
      { threshold: 0.1 },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return { ref, isVisible }
}

export function FeaturedCourses() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section ref={ref} className="py-20 lg:py-32 bg-secondary relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-50">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-pulse animation-delay-500" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
        <div
          className={`text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-0.5 bg-primary" />
            <p className="text-sm font-semibold text-primary uppercase tracking-wider">Our Programs</p>
            <div className="w-8 h-0.5 bg-primary" />
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Featured <span className="text-gradient-animate">Courses</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our industry-recognized programs designed to prepare you for successful careers in high-demand
            fields.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, index) => {
            const Icon = course.icon
            return (
              <Card
                key={course.title}
                className={`group relative overflow-hidden transition-all duration-500 hover-lift card-tilt border-0 shadow-lg ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                style={{ transitionDelay: `${index * 100 + 200}ms` }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${course.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <CardHeader className="relative">
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className={`h-7 w-7 ${course.iconColor} group-hover:animate-bounce-subtle`} />
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">{course.title}</CardTitle>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {course.students}+ students
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="relative">
                  <p className="text-muted-foreground">{course.description}</p>
                </CardContent>
                <CardFooter className="relative">
                  <Link
                    href={course.href}
                    className="text-primary font-medium inline-flex items-center gap-1 group/link underline-animate"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-2" />
                  </Link>
                </CardFooter>

                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 animate-shimmer" />
                </div>
              </Card>
            )
          })}
        </div>

        <div
          className={`mt-16 text-center transition-all duration-1000 delay-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Button size="lg" asChild className="group relative overflow-hidden hover:scale-105 transition-transform">
            <Link href="/courses">
              <span className="relative z-10 flex items-center">
                View All Courses
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-2" />
              </span>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
