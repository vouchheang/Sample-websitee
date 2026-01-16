import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin, Facebook, Youtube } from "lucide-react"

const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Our Courses", href: "/courses" },
  { name: "Admissions", href: "/admissions" },
  { name: "News & Events", href: "/news" },
  { name: "Contact", href: "/contact" },
]

const courses = [
  { name: "Agriculture", href: "/courses/agriculture" },
  { name: "Technology", href: "/courses/technology" },
  { name: "Construction", href: "/courses/construction" },
  { name: "Mechanic", href: "/courses/mechanic" },
  { name: "Electrical", href: "/courses/electrical" },
]

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 group">
              <Image
                src="/cita-logo.png"
                alt="CITA Logo"
                width={56}
                height={56}
                className="h-14 w-14 bg-white rounded-full p-1 transition-transform group-hover:scale-110"
              />
              <div>
                <span className="text-xl font-bold block">CITA</span>
                <span className="text-xs text-primary-foreground/70">
                  Cambodia Institute of Technology & Agriculture
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm text-primary-foreground/70 leading-relaxed">
              Empowering Cambodia&apos;s future through quality vocational and technical education. Building skilled
              professionals for tomorrow&apos;s industries.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="#"
                className="text-primary-foreground/70 hover:text-primary-foreground transition-colors hover:scale-110 transform"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-primary-foreground/70 hover:text-primary-foreground transition-colors hover:scale-110 transform"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-primary-foreground/70 hover:text-primary-foreground transition-colors hover:scale-110 transform"
                aria-label="Telegram"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Quick Links</h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors hover:translate-x-1 inline-block transform"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Our Courses</h3>
            <ul className="mt-4 space-y-3">
              {courses.map((course) => (
                <li key={course.name}>
                  <Link
                    href={course.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors hover:translate-x-1 inline-block transform"
                  >
                    {course.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Contact Us</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary-foreground/70 shrink-0 mt-0.5" />
                <span className="text-sm text-primary-foreground/70">
                  National Road 5, Sangkat Prek Leap, Khan Chroy Changvar, Phnom Penh, Cambodia
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary-foreground/70 shrink-0" />
                <span className="text-sm text-primary-foreground/70">+855 (0) 23 456 789</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary-foreground/70 shrink-0" />
                <span className="text-sm text-primary-foreground/70">info@cita.edu.kh</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/20 pt-8">
          <p className="text-center text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} Cambodia Institute of Technology and Agriculture (CITA). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
