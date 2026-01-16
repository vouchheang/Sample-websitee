import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Linkedin, Youtube } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us | TechVoc Institute",
  description:
    "Get in touch with TechVoc Institute. Find our location, phone numbers, email addresses, and office hours. We're here to help with your questions.",
}

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    details: ["123 Technical Drive", "Innovation City, IC 12345", "United States"],
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["Main: +1 (555) 123-4567", "Admissions: +1 (555) 123-4568", "Support: +1 (555) 123-4569"],
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["info@techvocinstitute.edu", "admissions@techvocinstitute.edu", "support@techvocinstitute.edu"],
  },
  {
    icon: Clock,
    title: "Office Hours",
    details: ["Monday - Friday: 8:00 AM - 6:00 PM", "Saturday: 9:00 AM - 1:00 PM", "Sunday: Closed"],
  },
]

const departments = [
  {
    name: "Admissions Office",
    description: "Questions about enrollment, applications, and program requirements.",
    email: "admissions@techvocinstitute.edu",
    phone: "+1 (555) 123-4568",
  },
  {
    name: "Financial Aid",
    description: "Information about scholarships, payment plans, and financial assistance.",
    email: "financialaid@techvocinstitute.edu",
    phone: "+1 (555) 123-4570",
  },
  {
    name: "Student Services",
    description: "Support for current students, academic advising, and career services.",
    email: "studentservices@techvocinstitute.edu",
    phone: "+1 (555) 123-4571",
  },
  {
    name: "Industry Relations",
    description: "Partnership opportunities and employer connections.",
    email: "partnerships@techvocinstitute.edu",
    phone: "+1 (555) 123-4572",
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-secondary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider">Contact Us</p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
                Get in Touch
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Have questions about our programs or admissions? We&apos;re here to help. Reach out to us through any of
                the channels below, and our team will get back to you promptly.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {contactInfo.map((info) => {
                const Icon = info.icon
                return (
                  <Card key={info.title}>
                    <CardHeader>
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{info.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-1">
                        {info.details.map((detail) => (
                          <li key={detail} className="text-muted-foreground text-sm">
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="py-16 lg:py-24 bg-secondary">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              {/* Contact Form */}
              <div>
                <h2 className="text-2xl font-bold text-foreground">Send Us a Message</h2>
                <p className="mt-4 text-muted-foreground">
                  Fill out the form below and we&apos;ll get back to you within 1-2 business days.
                </p>
                <Card className="mt-8">
                  <CardContent className="pt-6">
                    <ContactForm />
                  </CardContent>
                </Card>
              </div>

              {/* Map */}
              <div>
                <h2 className="text-2xl font-bold text-foreground">Find Us</h2>
                <p className="mt-4 text-muted-foreground">
                  Our campus is conveniently located in the heart of Innovation City with easy access to public
                  transportation.
                </p>
                <div className="mt-8 rounded-xl overflow-hidden shadow-lg h-[400px] bg-muted">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.30591910525!2d-74.25986432970718!3d40.697149422113014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1609459200000!5m2!1sen!2s"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="TechVoc Institute Location"
                  />
                </div>
                <div className="mt-6 flex gap-4">
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-6 w-6" />
                  </a>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="Twitter"
                  >
                    <Twitter className="h-6 w-6" />
                  </a>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-6 w-6" />
                  </a>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="YouTube"
                  >
                    <Youtube className="h-6 w-6" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Departments */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Contact by Department</h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Reach out directly to the department that can best assist you with your inquiry.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {departments.map((dept) => (
                <Card key={dept.name}>
                  <CardHeader>
                    <CardTitle>{dept.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{dept.description}</p>
                    <div className="space-y-2 text-sm">
                      <p className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-primary" />
                        <a href={`mailto:${dept.email}`} className="text-primary hover:underline">
                          {dept.email}
                        </a>
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-primary" />
                        <a href={`tel:${dept.phone}`} className="text-muted-foreground hover:text-primary">
                          {dept.phone}
                        </a>
                      </p>
                    </div>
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
