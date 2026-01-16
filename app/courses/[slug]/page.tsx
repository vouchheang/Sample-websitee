import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/cta-section"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Clock, Calendar, DollarSign, GraduationCap, CheckCircle, ArrowRight, BookOpen } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { courses, getCourseBySlug } from "@/lib/courses-data"
import type { Metadata } from "next"

export async function generateStaticParams() {
  return courses.map((course) => ({
    slug: course.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const course = getCourseBySlug(slug)
  if (!course) return { title: "Course Not Found" }

  return {
    title: `${course.title} Course | TechVoc Institute`,
    description: course.description,
  }
}

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const course = getCourseBySlug(slug)

  if (!course) {
    notFound()
  }

  const Icon = course.icon

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-secondary">
          <div className="absolute inset-0">
            <img
              src={course.image || "/placeholder.svg"}
              alt={course.title}
              className="w-full h-full object-cover opacity-20"
            />
          </div>
          <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
              <Link href="/courses" className="hover:text-primary transition-colors">
                Courses
              </Link>
              <span>/</span>
              <span className="text-foreground">{course.title}</span>
            </div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                <Icon className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                  {course.title}
                </h1>
                <p className="text-muted-foreground mt-1">{course.schedule}</p>
              </div>
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">{course.description}</p>
            <div className="mt-8 flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <span className="font-medium">{course.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary" />
                <span className="font-medium">{course.tuition}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                <span className="font-medium">Next Start: {course.startDates[0]}</span>
              </div>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <Link href="/admissions">
                  Apply Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact">Request Information</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Course Content */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-12">
                {/* Curriculum */}
                <div>
                  <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                    <BookOpen className="h-6 w-6 text-primary" />
                    Curriculum
                  </h2>
                  <Accordion type="single" collapsible className="mt-6">
                    {course.curriculum.map((semester, index) => (
                      <AccordionItem key={semester.semester} value={`semester-${index}`}>
                        <AccordionTrigger className="text-lg font-semibold">{semester.semester}</AccordionTrigger>
                        <AccordionContent>
                          <ul className="space-y-3">
                            {semester.modules.map((module) => (
                              <li key={module} className="flex items-start gap-3">
                                <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                                <span className="text-muted-foreground">{module}</span>
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>

                {/* Program Features */}
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Program Features</h2>
                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {course.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Quick Info Card */}
                <Card>
                  <CardHeader>
                    <CardTitle>Program Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Duration</span>
                      <span className="font-medium">{course.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tuition</span>
                      <span className="font-medium">{course.tuition}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Schedule</span>
                      <span className="font-medium text-right">{course.schedule}</span>
                    </div>
                    <div className="pt-4 border-t border-border">
                      <p className="text-sm text-muted-foreground mb-2">Upcoming Start Dates:</p>
                      <ul className="space-y-1">
                        {course.startDates.map((date) => (
                          <li key={date} className="text-sm font-medium">
                            {date}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Button className="w-full mt-4" asChild>
                      <Link href="/admissions">Apply Now</Link>
                    </Button>
                  </CardContent>
                </Card>

                {/* Career Outcomes */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <GraduationCap className="h-5 w-5 text-primary" />
                      Career Outcomes
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {course.outcomes.map((outcome) => (
                        <li key={outcome} className="flex items-center gap-2 text-muted-foreground">
                          <ArrowRight className="h-4 w-4 text-primary" />
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
