import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/cta-section"
import { Target, Eye, Heart, Users, Award, BookOpen } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us | TechVoc Institute",
  description:
    "Learn about TechVoc Institute's mission, vision, history, and values. Discover our commitment to excellence in vocational and technical education.",
}

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for the highest standards in everything we do, from curriculum design to student support.",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "We foster a supportive learning environment where students, staff, and industry partners thrive together.",
  },
  {
    icon: BookOpen,
    title: "Innovation",
    description: "We continuously evolve our programs to meet the changing demands of modern industries.",
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "We uphold honesty, transparency, and ethical practices in all our interactions.",
  },
]

const team = [
  {
    name: "Dr. Sarah Mitchell",
    role: "Director",
    image: "/team-director.jpg",
    bio: "With over 20 years in vocational education, Dr. Mitchell leads TechVoc Institute with a passion for student success.",
  },
  {
    name: "Prof. Michael Torres",
    role: "Academic Dean",
    image: "/team-dean.jpg",
    bio: "Prof. Torres oversees curriculum development and ensures academic excellence across all programs.",
  },
  {
    name: "Elena Rodriguez",
    role: "Head of Admissions",
    image: "/team-admissions.jpg",
    bio: "Elena guides prospective students through their journey from application to enrollment.",
  },
  {
    name: "David Park",
    role: "Industry Relations Manager",
    image: "/team-industry.jpg",
    bio: "David builds partnerships with employers to create internship and job opportunities for students.",
  },
]

const milestones = [
  { year: "1998", event: "TechVoc Institute founded with 3 programs and 50 students" },
  { year: "2003", event: "Expanded to include Technology and Electrical programs" },
  { year: "2008", event: "Opened new state-of-the-art campus facilities" },
  { year: "2012", event: "Achieved national accreditation for all programs" },
  { year: "2018", event: "Celebrated 20th anniversary with 10,000+ graduates" },
  { year: "2023", event: "Launched online learning platform and hybrid programs" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-secondary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider">About Us</p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
                Shaping Futures Through Quality Education
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                For over 25 years, TechVoc Institute has been dedicated to providing world-class vocational and
                technical education, empowering students to build successful careers in high-demand industries.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div className="bg-card border border-border rounded-xl p-8 lg:p-10">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-foreground">Our Mission</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  To provide accessible, high-quality vocational and technical education that equips students with
                  practical skills, industry knowledge, and professional values needed to excel in their chosen careers
                  and contribute meaningfully to society.
                </p>
              </div>
              <div className="bg-card border border-border rounded-xl p-8 lg:p-10">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-foreground">Our Vision</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  To be a leading institution in vocational excellence, recognized globally for producing skilled
                  professionals who drive innovation, economic growth, and sustainable development in their communities
                  and industries.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* History Timeline */}
        <section className="py-16 lg:py-24 bg-secondary">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider">Our Journey</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                25 Years of Excellence
              </h2>
            </div>
            <div className="mt-12 relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-border hidden md:block" />
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div
                    key={milestone.year}
                    className={`flex flex-col md:flex-row items-center gap-4 ${
                      index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    <div className={`flex-1 ${index % 2 === 0 ? "md:text-right md:pr-8" : "md:text-left md:pl-8"}`}>
                      <div className="bg-card border border-border rounded-lg p-6 inline-block">
                        <p className="text-2xl font-bold text-primary">{milestone.year}</p>
                        <p className="mt-2 text-muted-foreground">{milestone.event}</p>
                      </div>
                    </div>
                    <div className="w-4 h-4 rounded-full bg-primary shrink-0 hidden md:block" />
                    <div className="flex-1 hidden md:block" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider">What We Stand For</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Core Values</h2>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => {
                const Icon = value.icon
                return (
                  <div key={value.title} className="text-center">
                    <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="mt-6 text-lg font-semibold text-foreground">{value.title}</h3>
                    <p className="mt-2 text-muted-foreground">{value.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="py-16 lg:py-24 bg-secondary">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider">Leadership</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Meet Our Team</h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Our dedicated leadership team brings decades of experience in education and industry.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member) => (
                <div key={member.name} className="bg-card border border-border rounded-xl overflow-hidden">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                    <p className="text-sm text-primary font-medium">{member.role}</p>
                    <p className="mt-3 text-sm text-muted-foreground">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
