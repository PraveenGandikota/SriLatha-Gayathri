import { Quote } from 'lucide-react'
import type { Testimonial } from '@/types'
import { RatingStars } from '@/components/common/Badges'
import { getInitials } from '@/utils/format'

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="card flex h-full flex-col p-6">
      <Quote className="h-7 w-7 text-turmeric-300" aria-hidden />
      <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-charcoal-light">
        “{testimonial.quote}”
      </blockquote>
      <RatingStars rating={testimonial.rating} className="mt-4" />
      <figcaption className="mt-4 flex items-center gap-3 border-t border-beige/70 pt-4">
        {/* Initials-based avatar — no fake customer photos. */}
        <span
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest-100 font-serif text-sm font-semibold text-forest-700"
          aria-hidden
        >
          {getInitials(testimonial.name)}
        </span>
        <div>
          <p className="text-sm font-semibold text-forest-800">{testimonial.name}</p>
          <p className="text-xs text-charcoal-muted">
            {testimonial.productUsed}
            {testimonial.location ? ` · ${testimonial.location}` : ''}
          </p>
        </div>
      </figcaption>
    </figure>
  )
}

export default TestimonialCard
