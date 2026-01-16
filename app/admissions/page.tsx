import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ApplicationForm } from "@/components/application-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, FileText, Users, Calendar, ClipboardCheck, GraduationCap } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Admissions | TechVoc Institute",
  description:
    "Apply to TechVoc Institute. Learn about our admission requirements, application process, and start your journey to a successful career.",
}

const steps = [
  {
    icon: FileText,
    title: "Submit Application",
    description: "Complete the online application form with your personal information and program selection.",
  },
  {
    icon: ClipboardCheck,
    title: "Document Review",
    description: "Our admissions team reviews your application and supporting documents.",
  },
  {
    icon: Users,
    title: "Interview",
    description: "Participate in a brief interview to discuss your goals and program fit.",
  },
  {
    icon: Calendar,
    title: "Acceptance",
    description: "Receive your acceptance letter and enrollment package within 5-7 business days.",
  },
]

const requirements = [
  "High school diploma or equivalent (GED)",
  "18 years of age or older",
  "Valid government-issued ID",
  "Completed application form",
  "Two passport-sized photos",
  "Application fee ($50, non-refundable)",
]

const faqs = [
  {
    question: "What are the entry requirements?",
    answer:
      "Applicants must have a high school diploma or GED equivalent, be at least 18 years old, and demonstrate interest in their chosen field. Some programs may have additional prerequisites.",
  },
  {
    question: "Is financial aid available?",
    answer:
      "Yes, we offer various financial aid options including scholarships, payment plans, and assistance with government funding applications. Our financial aid office can help you explore all available options.",
  },
  {
    question: "Can I transfer credits from another institution?",
    answer:
      "We evaluate transfer credits on a case-by-case basis. Please submit your official transcripts with your application for assessment.",
  },
  {
    question: "What is the application deadline?",
    answer:
      "We operate on a rolling admissions basis, but we recommend applying at least 4-6 weeks before your desired start date to ensure availability.",
  },
  {
    question: "Can I visit the campus before applying?",
    answer:
      "We offer campus tours every Wednesday and Saturday at 10 AM. Contact our admissions office to schedule a tour.",
  },
]

export default function AdmissionsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-secondary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider">Admissions</p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
                Start Your Journey Today
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Take the first step toward a rewarding career. Our straightforward admissions process is designed to get
                you started quickly on your educational journey.
              </p>
            </div>
          </div>
        </section>

        {/* Application Process */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Application Process</h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Follow these simple steps to apply for enrollment at TechVoc Institute.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => {
                const Icon = step.icon
                return (
                  <div key={step.title} className="relative">
                    {index < steps.length - 1 && (
                      <div className="hidden lg:block absolute top-8 left-[60%] w-full h-0.5 bg-border" />
                    )}
                    <div className="relative flex flex-col items-center text-center">
                      <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground mb-4">
                        <Icon className="h-7 w-7" />
                      </div>
                      <span className="text-sm font-medium text-primary mb-2">Step {index + 1}</span>
                      <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Requirements & Application Form */}
        <section className="py-16 lg:py-24 bg-secondary">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              {/* Requirements */}
              <div>
                <h2 className="text-2xl font-bold text-foreground">Admission Requirements</h2>
                <p className="mt-4 text-muted-foreground">
                  To be eligible for admission, applicants must meet the following requirements:
                </p>
                <ul className="mt-6 space-y-4">
                  {requirements.map((req) => (
                    <li key={req} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{req}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 p-6 bg-primary/10 rounded-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    <h3 className="font-semibold text-foreground">Important Dates</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>
                      <strong>Spring Semester:</strong> Applications open November 1
                    </li>
                    <li>
                      <strong>Summer Semester:</strong> Applications open March 1
                    </li>
                    <li>
                      <strong>Fall Semester:</strong> Applications open June 1
                    </li>
                  </ul>
                </div>
              </div>

              {/* Application Form */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Apply Now</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ApplicationForm />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {faqs.map((faq) => (
                <Card key={faq.question}>
                  <CardHeader>
                    <CardTitle className="text-lg">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
