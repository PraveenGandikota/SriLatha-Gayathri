import { siteData } from '@/data/siteData'
import { Seo } from '@/components/common/Seo'
import { PageTransition } from '@/components/common/PageTransition'
import { PageHero } from '@/components/common/PageHero'
import { CtaSection } from '@/components/common/CtaSection'
import { DemoContentNotice } from '@/components/common/WellnessDisclaimer'
import { Reveal } from '@/components/common/Reveal'
import { TestimonialCard } from '@/components/testimonials/TestimonialCard'

export function TestimonialsPage() {
  const { testimonials } = siteData
  const avgRating =
    testimonials.reduce((sum, t) => sum + t.rating, 0) / Math.max(testimonials.length, 1)

  return (
    <PageTransition>
      <Seo
        title="Testimonials"
        description="Read what our customers say about our Ayurvedic products and personal, no-pressure guidance."
        path="/testimonials"
      />

      <PageHero
        eyebrow="Kind words"
        title="What our customers say"
        description="We’re grateful for every customer who trusts us with their wellness. Here’s some of the feedback we’ve received."
        breadcrumbs={[{ label: 'Testimonials' }]}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-charcoal-light">
          <span className="font-semibold text-forest-800">
            {avgRating.toFixed(1)} / 5 average rating
          </span>
          <span aria-hidden className="hidden h-4 w-px bg-beige sm:block" />
          <span>{testimonials.length} customer reviews</span>
        </div>
      </PageHero>

      <section className="container-site py-12 sm:py-16">
        <DemoContentNotice className="mb-8" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={(i % 3) * 70}>
              <TestimonialCard testimonial={t} />
            </Reveal>
          ))}
        </div>
      </section>

      <CtaSection
        title="Have you tried our products?"
        description="We’d love to hear from you. Share your experience with us on WhatsApp — and explore our range any time."
      />
    </PageTransition>
  )
}

export default TestimonialsPage
