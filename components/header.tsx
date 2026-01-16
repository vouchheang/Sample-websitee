"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Menu, X, Phone, Mail, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Courses", href: "/courses", hasDropdown: true },
  { name: "Admissions", href: "/admissions" },
  { name: "News", href: "/news" },
  { name: "Contact", href: "/contact" },
]

const coursesDropdown = [
  { name: "Agriculture", href: "/courses/agriculture" },
  { name: "Technology", href: "/courses/technology" },
  { name: "Construction", href: "/courses/construction" },
  { name: "Automotive Mechanic", href: "/courses/mechanic" },
  { name: "Electrical", href: "/courses/electrical" },
  { name: "Manufacturing", href: "/courses/manufacturing" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [coursesDropdownOpen, setCoursesDropdownOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center justify-between py-2 text-sm">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5" />
                +855 (0) 23 456 789
              </span>
              <span className="hidden sm:flex items-center gap-2">
                <Mail className="h-3.5 w-3.5" />
                info@cita.edu.kh
              </span>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <div className="hidden md:flex items-center gap-4">
              <button className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <span className="text-xs">🇰🇭</span>
                <span className="text-sm">ខ្មែរ</span>
              </button>
              <span>|</span>
              <button className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <span className="text-xs">🇬🇧</span>
                <span className="text-sm">English</span>
              </button>
            </div>
              
             
            </div>
          </div>
        </div>
      </div>

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-8">
        <div className="flex lg:flex-1">
          <Link href="/" className="flex items-center gap-3 -m-1.5 p-1.5 group">
            <div className="relative">
              <Image
                src="/cita-logo.png"
                alt="CITA Logo"
                width={56}
                height={56}
                className="h-14 w-14 transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <div className="hidden sm:block">
              {/* <span className="text-lg font-bold text-primary block leading-tight">CITA</span> */}
              <b><span className="text-xs text-muted-foreground leading-tight">
                Cambodia Institute of
                <br />
                Technology & Agriculture
              </span></b>
            </div>
          </Link>
        </div>

        <div className="flex md:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-foreground"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div className="hidden md:flex md:gap-x-1 lg:gap-x-2">
          {navigation.map((item) => (
            <div key={item.name} className="relative">
              {item.hasDropdown ? (
                <div
                  className="flex items-center text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-300 px-4 py-2 rounded-md cursor-pointer"
                  onMouseEnter={() => setCoursesDropdownOpen(true)}
                  onMouseLeave={() => setCoursesDropdownOpen(false)}
                >
                  <Link href={item.href} className="flex items-center gap-2">
                    {item.name}
                    <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200" />
                  </Link>
                </div>
              ) : (
                <Link
                  href={item.href}
                  className="text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 transition-all duration-300 px-4 py-2 rounded-md"
                >
                  {item.name}
                </Link>
              )}
              
              {item.hasDropdown && coursesDropdownOpen && (
                <div 
                  className="absolute top-full left-0 mt-2 w-48 bg-background border border-border rounded-lg shadow-lg overflow-hidden z-50"
                  onMouseEnter={() => setCoursesDropdownOpen(true)}
                  onMouseLeave={() => setCoursesDropdownOpen(false)}
                >
                  <div className="py-2">
                    {coursesDropdown.map((course) => (
                      <Link
                        key={course.name}
                        href={course.href}
                        className="block px-4 py-2.5 text-sm text-foreground hover:bg-secondary hover:text-primary transition-colors duration-150"
                      >
                        {course.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="hidden md:flex md:flex-1 md:justify-end md:gap-x-3 lg:gap-x-4">
          <Button variant="outline" asChild className="transition-all duration-300 hover:scale-105 bg-transparent">
            <Link href="/contact">Contact Us</Link>
          </Button>
          <Button asChild className="transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <Link href="/admissions">Apply Now</Link>
          </Button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50">
          <div className="fixed inset-0 bg-foreground/20 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-background px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-border animate-slide-in-right">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-3 -m-1.5 p-1.5" onClick={() => setMobileMenuOpen(false)}>
                <Image src="/cita-logo.png" alt="CITA Logo" width={48} height={48} className="h-12 w-12" />
                <div>
                  <span className="text-lg font-bold text-primary block leading-tight">CITA</span>
                  <span className="text-xs text-muted-foreground">Cambodia Institute of Technology & Agriculture</span>
                </div>
              </Link>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-border">
                <div className="space-y-2 py-6">
                  {navigation.map((item, index) => (
                    <div key={item.name}>
                      {item.hasDropdown ? (
                        <div>
                          <Link
                            href={item.href}
                            className="-mx-3 block rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-secondary animate-slide-in-left animation-delay-100"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {item.name}
                          </Link>
                          <div className="ml-4 mt-2 space-y-1">
                            {coursesDropdown.map((course) => (
                              <Link
                                key={course.name}
                                href={course.href}
                                className="-mx-3 block rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-secondary animate-slide-in-left"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {course.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <Link
                          key={item.name}
                          href={item.href}
                          className={`-mx-3 block rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-secondary animate-slide-in-left animation-delay-${(index + 1) * 100}`}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
                <div className="py-6 space-y-3">
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                      Contact Us
                    </Link>
                  </Button>
                  <Button className="w-full" asChild>
                    <Link href="/admissions" onClick={() => setMobileMenuOpen(false)}>
                      Apply Now
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
