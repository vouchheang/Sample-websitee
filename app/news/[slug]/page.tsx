import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/cta-section"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, Calendar, User, Share2 } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { newsArticles, getArticleBySlug, getRelatedArticles } from "@/lib/news-data"
import type { Metadata } from "next"

export async function generateStaticParams() {
  return newsArticles.map((article) => ({
    slug: article.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) return { title: "Article Not Found" }

  return {
    title: `${article.title} | TechVoc Institute News`,
    description: article.excerpt,
  }
}

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = getArticleBySlug(slug)

  if (!article) {
    notFound()
  }

  const relatedArticles = getRelatedArticles(slug)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Article Header */}
        <section className="bg-secondary py-12 lg:py-16">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to News
            </Link>
            <Badge className="mb-4">{article.category}</Badge>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              {article.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-6 text-muted-foreground">
              <span className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                {article.date}
              </span>
              <span className="flex items-center gap-2">
                <User className="h-5 w-5" />
                {article.author}
              </span>
              <Button variant="ghost" size="sm" className="ml-auto">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </section>

        {/* Featured Image */}
        <section className="mx-auto max-w-4xl px-6 lg:px-8 -mt-8">
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src={article.image || "/placeholder.svg"}
              alt={article.title}
              className="w-full h-64 sm:h-80 lg:h-96 object-cover"
            />
          </div>
        </section>

        {/* Article Content */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div
              className="prose prose-lg max-w-none text-muted-foreground 
              prose-headings:text-foreground prose-p:leading-relaxed 
              prose-li:text-muted-foreground prose-strong:text-foreground"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>
        </section>

        {/* Related Articles */}
        <section className="py-16 lg:py-24 bg-secondary">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-foreground mb-8">Related Articles</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {relatedArticles.map((relatedArticle) => (
                <Card key={relatedArticle.slug} className="overflow-hidden group hover:shadow-lg transition-shadow">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={relatedArticle.image || "/placeholder.svg"}
                      alt={relatedArticle.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute top-4 left-4">{relatedArticle.category}</Badge>
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {relatedArticle.date}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <h3 className="font-semibold text-lg text-foreground line-clamp-2">{relatedArticle.title}</h3>
                  </CardContent>
                  <CardFooter>
                    <Link
                      href={`/news/${relatedArticle.slug}`}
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
