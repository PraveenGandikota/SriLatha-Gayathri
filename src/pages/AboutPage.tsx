import { siteData, images } from '@/data/siteData'
import { Seo } from '@/components/common/Seo'
import { PageTransition } from '@/components/common/PageTransition'
import { PageHero } from '@/components/common/PageHero'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ImageWithFallback } from '@/components/common/ImageWithFallback'
import { Icon } from '@/components/common/Icon'
import { CtaSection } from '@/components/common/CtaSection'
import { WellnessDisclaimer } from '@/components/common/WellnessDisclaimer'
import { Target, Eye } from 'lucide-react'

export function AboutPage() {
  const { business, companyValues, qualityStandards, process } = siteData

  return (
    <PageTransition>
      <Seo
        title="About Us"
        description={`Learn about ${business.name} — our story, values, sourcing philosophy and quality standards.`}
        path="/about"
      />

      <PageHero
        eyebrow="About us"
        title={`Authentic Ayurveda, with genuine care`}
        description={business.foundingStatement}
        breadcrumbs={[{ label: 'About' }]}
      />

      {/* Introduction + story */}
      <section className="container-site py-16 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative">
            <ImageWithFallback
              src={images.aboutStory}
              alt="Traditional Ayurvedic preparation with herbs and natural ingredients"
              aspect="aspect-[4/3]"
              wrapperClassName="rounded-4xl shadow-card"
              priority
            />
          </div>
          <div>
            <SectionHeading eyebrow="Our story" title={`The ${business.shortName} journey`} />
            <p className="mt-4 text-base leading-relaxed text-charcoal-muted">{business.brandStory}</p>
            <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
              {business.sourcingPhilosophy}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gradient-to-b from-cream to-forest-50/60 py-16 sm:py-20">
        <div className="container-site grid gap-6 md:grid-cols-2">
          <div className="card p-8">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-100 text-forest-700">
              <Target className="h-6 w-6" aria-hidden strokeWidth={1.75} />
            </span>
            <h2 className="mt-4 font-serif text-2xl font-semibold text-forest-800">Our Mission</h2>
            <p className="mt-3 leading-relaxed text-charcoal-muted">{business.mission}</p>
          </div>
          <div className="card p-8">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-turmeric-50 text-turmeric-700">
              <Eye className="h-6 w-6" aria-hidden strokeWidth={1.75} />
            </span>
            <h2 className="mt-4 font-serif text-2xl font-semibold text-forest-800">Our Vision</h2>
            <p className="mt-3 leading-relaxed text-charcoal-muted">{business.vision}</p>
          </div>
        </div>
      </section>

      {/* Company values */}
      <section className="container-site py-16 sm:py-20">
        <SectionHeading
          eyebrow="What we stand for"
          title="Our values"
          description="The principles that guide every product we select and every conversation we have."
          align="center"
          className="mb-12"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {companyValues.map((v) => (
            <div
              key={v.title}
              className="card-interactive p-6 text-center"
            >
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-sage-50 to-forest-50 text-sage-600 ring-1 ring-inset ring-sage-200/50">
                <Icon name={v.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-serif text-lg font-semibold text-forest-800">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">{v.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="relative overflow-hidden bg-forest-deep py-16 text-cream sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-grain bg-grain opacity-30" aria-hidden />
        <div className="container-site relative">
          <SectionHeading
            eyebrow="How we work"
            title="From selection to your shelf"
            description="A simple, transparent approach — note that we curate and guide; we do not claim to manufacture products ourselves."
            align="center"
            className="mb-14 [&_h2]:text-cream [&_p]:text-sage-200"
          />
          <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Connecting line across the steps (desktop) */}
            <span className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-forest-600/60 to-transparent lg:block" aria-hidden />
            {process.map((step, i) => (
              <li
                key={step.title}
                className="relative rounded-3xl bg-forest-800/50 p-6 ring-1 ring-inset ring-forest-700/50 transition-colors duration-300 hover:bg-forest-800/80"
              >
                <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-turmeric-400/15 font-serif text-xl font-semibold text-turmeric-300 ring-1 ring-inset ring-turmeric-400/20">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-serif text-lg font-semibold text-cream">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sage-200">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Quality standards */}
      <section className="container-site py-16 sm:py-20">
        <SectionHeading
          eyebrow="Quality & sourcing"
          title="Standards we hold ourselves to"
          align="center"
          className="mb-12"
        />
        <div className="grid gap-6 md:grid-cols-2">
          {qualityStandards.map((q) => (
            <div key={q.title} className="flex gap-4 rounded-3xl border border-beige/70 bg-white p-6 shadow-soft transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-sage-300/70 hover:shadow-card">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-forest-50 text-forest-700">
                <Icon name={q.icon} className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-serif text-lg font-semibold text-forest-800">{q.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal-muted">{q.description}</p>
              </div>
            </div>
          ))}
        </div>
        <WellnessDisclaimer className="mx-auto mt-12 max-w-3xl" />
      </section>

      <CtaSection />
    </PageTransition>
  )
}

export default AboutPage
