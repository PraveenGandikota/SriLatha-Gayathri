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
    <article className="card group flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-card">
      <Link to={path} className="block overflow-hidden" tabIndex={-1} aria-hidden>
        <ImageWithFallback
          src={article.coverImage}
          alt={article.coverImageAlt}
          aspect="aspect-[16/10]"
          className="transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <span className="chip mb-2 w-fit bg-forest-50 text-forest-700">{article.category}</span>
        <h3 className="font-serif text-lg font-semibold leading-snug text-forest-800">
          <Link to={path} className="hover:text-forest-600">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-charcoal-muted">{summary}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-charcoal-muted">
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
