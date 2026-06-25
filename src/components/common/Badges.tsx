import { Star } from 'lucide-react'
import type { Availability } from '@/types'

const AVAILABILITY_LABEL: Record<Availability, string> = {
  'in-stock': 'In stock',
  'made-to-order': 'Made to order',
  'out-of-stock': 'Currently unavailable',
}

const AVAILABILITY_STYLE: Record<Availability, string> = {
  'in-stock': 'bg-forest-50 text-forest-700',
  'made-to-order': 'bg-turmeric-50 text-turmeric-700',
  'out-of-stock': 'bg-charcoal/10 text-charcoal-light',
}

export function AvailabilityBadge({ availability }: { availability: Availability }) {
  return (
    <span className={`chip ${AVAILABILITY_STYLE[availability]}`}>
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          availability === 'out-of-stock' ? 'bg-charcoal-muted' : 'bg-current'
        }`}
        aria-hidden
      />
      {AVAILABILITY_LABEL[availability]}
    </span>
  )
}

/** Accessible star rating. Conveys value via text too, not colour alone. */
export function RatingStars({ rating, className = '' }: { rating: number; className?: string }) {
  const rounded = Math.round(rating)
  return (
    <div className={`flex items-center gap-1 ${className}`} aria-label={`Rated ${rating} out of 5`}>
      <div className="flex" aria-hidden>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${i < rounded ? 'fill-turmeric-400 text-turmeric-400' : 'text-beige'}`}
            strokeWidth={1.5}
          />
        ))}
      </div>
      <span className="text-xs font-semibold text-charcoal-muted">{rating.toFixed(1)}</span>
    </div>
  )
}
