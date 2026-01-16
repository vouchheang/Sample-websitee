import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/cta-section"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Calendar, User } from "lucide-react"
import Link from "next/link"
import { newsArticles } from "@/lib/news-data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "News & Events | TechVoc Institute",
  description:
    "Stay updated with the latest news, events, and announcements from TechVoc Institute. Read about student achievements, campus updates, and more.",
}

export default function NewsPage() {
  const featuredArticle = newsArticles[0]
  const remainingArticles = newsArticles.slice(1)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-secondary py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider">News & Events</p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
                Latest Updates
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Stay informed about campus news, student achievements, upcoming events, and important announcements from
                TechVoc Institute.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Article */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <Card className="overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto">
                  <img
                    src={featuredArticle.image || "/placeholder.svg"}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-4 left-4">{featuredArticle.category}</Badge>
                </div>
                <div className="p-6 lg:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {featuredArticle.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {featuredArticle.author}
                    </span>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-foreground">{featuredArticle.title}</h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{featuredArticle.excerpt}</p>
                  <Link
                    href={`/news/${featuredArticle.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
                  >
                    Read Full Article
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Article Grid */}
        <section className="py-16 lg:py-24 bg-secondary">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-foreground mb-8">More News</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {remainingArticles.map((article) => (
                <Card key={article.slug} className="overflow-hidden group hover:shadow-lg transition-shadow">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute top-4 left-4">{article.category}</Badge>
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {article.date}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <h3 className="font-semibold text-lg text-foreground line-clamp-2">{article.title}</h3>
                    <p className="mt-2 text-muted-foreground text-sm line-clamp-3">{article.excerpt}</p>
                  </CardContent>
                  <CardFooter>
                    <Link
                      href={`/news/${article.slug}`}
                      className="inline-flex items-center gap-1 text-primary font-medium text-sm group-hover:gap-2 transition-all"
                    >
                      Read More
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </CardFooter>
                </Card>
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
