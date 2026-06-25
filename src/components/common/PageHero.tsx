import type { ReactNode } from 'react'
import { Breadcrumbs, type Crumb } from './Breadcrumbs'

interface PageHeroProps {
  eyebrow?: string
  title: string
  description?: string
  breadcrumbs?: Crumb[]
  children?: ReactNode
}

/** Consistent premium page header used across inner pages. */
export function PageHero({ eyebrow, title, description, breadcrumbs, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-beige/60 bg-warm-wash">
      {/* Organic decorative shapes + faint grain */}
      <div className="pointer-events-none absolute inset-0 bg-grain bg-grain opacity-50" aria-hidden />
      <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-sage-200/40 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 h-56 w-56 rounded-full bg-turmeric-100/50 blur-3xl" aria-hidden />

      <div className="container-site relative py-12 sm:py-16 lg:py-20">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-6" />}
        <div className="max-w-3xl">
          {eyebrow && (
            <span className="eyebrow mb-3">
              <span className="h-px w-6 bg-turmeric-500" aria-hidden />
              {eyebrow}
            </span>
          )}
          <h1 className="text-display-sm font-semibold text-forest-900">{title}</h1>
          {description && (
            <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-charcoal-light">
              {description}
            </p>
          )}
          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    </section>
  )
}

export default PageHero
