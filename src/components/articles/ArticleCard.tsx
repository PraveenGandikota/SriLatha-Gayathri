import { Link } from 'react-router-dom'
import { Clock, CalendarDays } from 'lucide-react'
import type { Article } from '@/types'
import { ImageWithFallback } from '@/components/common/ImageWithFallback'
import { formatDate, excerpt } from '@/utils/format'
import { articlePlainText } from '@/utils/content'

export function ArticleCard({ article }: { article: Article }) {
  const path = `/health-tips/${article.slug}`
  // Excerpt is generated from centralized content, never duplicated here.
  const summary = article.summary || excerpt(articlePlainText(article.content), 130)

  return (
    <article className="card-interactive group flex h-full flex-col overflow-hidden">
      <Link to={path} className="relative block overflow-hidden" tabIndex={-1} aria-hidden>
        <ImageWithFallback
          src={article.coverImage}
          alt={article.coverImageAlt}
          aspect="aspect-[16/10]"
          className="transition-transform duration-700 ease-smooth group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 chip bg-cream/95 text-forest-700 shadow-soft backdrop-blur">
          {article.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-lg font-semibold leading-snug text-forest-800">
          <Link to={path} className="transition-colors hover:text-forest-600">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-charcoal-muted">{summary}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-4 text-xs text-charcoal-muted">
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden />
            {formatDate(article.publishedDate)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden />
            {article.readingTimeMinutes} min read
          </span>
        </div>
      </div>
    </article>
  )
}

export default ArticleCard
