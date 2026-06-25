import { Quote } from 'lucide-react'
import type { Testimonial } from '@/types'
import { RatingStars } from '@/components/common/Badges'
import { getInitials } from '@/utils/format'

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="card group relative flex h-full flex-col p-6 transition-all duration-300 ease-smooth hover:-translate-y-1 hover:shadow-card">
      <span className="pointer-events-none absolute right-6 top-5 font-serif text-6xl leading-none text-sage-100 transition-colors duration-300 group-hover:text-turmeric-100" aria-hidden>
        &rdquo;
      </span>
      <Quote className="relative h-7 w-7 text-turmeric-400" aria-hidden />
      <blockquote className="relative mt-3 flex-1 text-[0.95rem] leading-relaxed text-charcoal-light">
        “{testimonial.quote}”
      </blockquote>
      <RatingStars rating={testimonial.rating} className="mt-5" />
      <figcaption className="mt-4 flex items-center gap-3 border-t border-beige/70 pt-4">
        {/* Initials-based avatar — no fake customer photos. */}
        <span
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-forest-100 to-sage-100 font-serif text-sm font-semibold text-forest-700 ring-1 ring-inset ring-forest-200/50"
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
