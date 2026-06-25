import { Link, useParams } from 'react-router-dom'
import { CalendarDays, Clock, User, ArrowRight } from 'lucide-react'
import { Seo } from '@/components/common/Seo'
import { PageTransition } from '@/components/common/PageTransition'
import { Breadcrumbs } from '@/components/common/Breadcrumbs'
import { ImageWithFallback } from '@/components/common/ImageWithFallback'
import { WellnessDisclaimer, DemoContentNotice } from '@/components/common/WellnessDisclaimer'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ArticleBody } from '@/components/articles/ArticleBody'
import { ArticleCard } from '@/components/articles/ArticleCard'
import { NotFoundContent } from '@/pages/NotFoundPage'
import {
  getArticleBySlug,
  getRelatedArticles,
  getCategory,
  getCategoryName,
} from '@/utils/content'
import { articleJsonLd } from '@/utils/seo'
import { formatDate } from '@/utils/format'

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const article = getArticleBySlug(slug)

  if (!article) {
    return (
      <PageTransition>
        <Seo title="Article not found" path={`/health-tips/${slug ?? ''}`} noindex />
        <NotFoundContent
          title="Article not found"
          message="We couldn’t find the article you were looking for. It may have been moved or unpublished."
          primary={{ to: '/health-tips', label: 'Browse all articles' }}
        />
      </PageTransition>
    )
  }

  const related = getRelatedArticles(article)
  const primaryCategory = article.relatedCategories[0]

  return (
    <PageTransition>
      <Seo
        title={article.title}
        description={article.summary}
        path={`/health-tips/${article.slug}`}
        image={article.coverImage}
        type="article"
        jsonLd={articleJsonLd(article)}
      />

      <article className="container-site py-8 sm:py-12">
        <Breadcrumbs
          items={[{ label: 'Health Tips', to: '/health-tips' }, { label: article.title }]}
          className="mb-8"
        />

        {/* Header — comfortable reading width */}
        <header className="mx-auto max-w-3xl text-center">
          <span className="chip bg-forest-50 text-forest-700">{article.category}</span>
          <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-forest-900 sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-charcoal-muted">{article.summary}</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-charcoal-muted">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4" aria-hidden />
              {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" aria-hidden />
              {formatDate(article.publishedDate)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden />
              {article.readingTimeMinutes} min read
            </span>
          </div>
        </header>

        {/* Cover */}
        <div className="mx-auto mt-8 max-w-4xl">
          <ImageWithFallback
            src={article.coverImage}
            alt={article.coverImageAlt}
            aspect="aspect-[16/9]"
            priority
            wrapperClassName="rounded-4xl shadow-card"
          />
        </div>

        {/* Body */}
        <div className="mx-auto mt-10 max-w-prose">
          <DemoContentNotice className="mb-8" />
          <ArticleBody blocks={article.content} />

          {/* Relevant product-category CTA */}
          {primaryCategory && getCategory(primaryCategory) && (
            <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl bg-forest-50 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-serif text-lg font-semibold text-forest-800">
                  Explore {getCategoryName(primaryCategory)} products
                </p>
                <p className="text-sm text-charcoal-muted">
                  Browse products related to what you’ve just read.
                </p>
              </div>
              <Link to={`/products?category=${primaryCategory}`} className="btn-primary shrink-0">
                View products
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          )}

          <WellnessDisclaimer className="mt-8" />
        </div>

        {/* Related articles */}
        {related.length > 0 && (
          <section className="mt-16">
            <SectionHeading eyebrow="Keep reading" title="Related articles" className="mb-8" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </section>
        )}
      </article>
    </PageTransition>
  )
}

export default ArticleDetailPage
