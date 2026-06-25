// Reusable Loading / Empty / Error state components.
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Loader2, SearchX, AlertTriangle } from 'lucide-react'

export function LoadingState({ label = 'Loading…' }: { label?: string }) {
  return (
    <div role="status" aria-live="polite" className="flex flex-col items-center justify-center gap-3 py-20 text-charcoal-muted">
      <Loader2 className="h-7 w-7 animate-spin text-forest-600" aria-hidden />
      <span className="text-sm">{label}</span>
    </div>
  )
}

interface EmptyStateProps {
  title: string
  message: string
  icon?: ReactNode
  action?: ReactNode
}

export function EmptyState({ title, message, icon, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-beige bg-white/60 px-6 py-16 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-full bg-sage-50 text-sage-600">
        {icon ?? <SearchX className="h-7 w-7" aria-hidden />}
      </div>
      <h3 className="text-xl font-semibold text-forest-800">{title}</h3>
      <p className="max-w-md text-sm text-charcoal-muted">{message}</p>
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}

interface ErrorStateProps {
  title?: string
  message?: string
}

export function ErrorState({
  title = 'Something went wrong',
  message = 'We couldn’t load this content. Please try again.',
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-turmeric-200 bg-turmeric-50/60 px-6 py-16 text-center">
      <AlertTriangle className="h-8 w-8 text-turmeric-700" aria-hidden />
      <h3 className="text-xl font-semibold text-forest-800">{title}</h3>
      <p className="max-w-md text-sm text-charcoal-muted">{message}</p>
      <Link to="/" className="btn-outline mt-2">
        Back to home
      </Link>
    </div>
  )
}
