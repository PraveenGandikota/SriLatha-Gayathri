import { Link } from 'react-router-dom'
import { Leaf, Home, PackageSearch } from 'lucide-react'
import { Seo } from '@/components/common/Seo'
import { PageTransition } from '@/components/common/PageTransition'

interface NotFoundContentProps {
  code?: string
  title?: string
  message?: string
  primary?: { to: string; label: string }
}

/** Reusable polished not-found body — used by the 404 route and detail pages. */
export function NotFoundContent({
  code = '404',
  title = 'Page not found',
  message = 'The page you’re looking for doesn’t exist or may have moved. Let’s get you back on track.',
  primary = { to: '/', label: 'Back to home' },
}: NotFoundContentProps) {
  return (
    <section className="container-site flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="grid h-20 w-20 place-items-center rounded-full bg-forest-100 text-forest-600">
        <Leaf className="h-9 w-9" aria-hidden strokeWidth={1.5} />
      </span>
      <p className="mt-6 font-serif text-5xl font-semibold text-forest-300">{code}</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold text-forest-800 sm:text-4xl">{title}</h1>
      <p className="mt-3 max-w-md text-charcoal-muted">{message}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to={primary.to} className="btn-primary">
          <Home className="h-4 w-4" aria-hidden />
          {primary.label}
        </Link>
        <Link to="/products" className="btn-outline">
          <PackageSearch className="h-4 w-4" aria-hidden />
          Browse products
        </Link>
      </div>
    </section>
  )
}

export function NotFoundPage() {
  return (
    <PageTransition>
      <Seo title="Page not found" path="/404" noindex />
      <NotFoundContent />
    </PageTransition>
  )
}

export default NotFoundPage
