import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import { siteData, images } from '@/data/siteData'
import { Seo } from '@/components/common/Seo'
import { PageTransition } from '@/components/common/PageTransition'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ImageWithFallback } from '@/components/common/ImageWithFallback'
import { Icon } from '@/components/common/Icon'
import { CtaSection } from '@/components/common/CtaSection'
import { DemoContentNotice } from '@/components/common/WellnessDisclaimer'
import { Hero } from '@/components/home/Hero'
import { CategoryCard } from '@/components/products/CategoryCard'
import { ProductCard } from '@/components/products/ProductCard'
import { ArticleCard } from '@/components/articles/ArticleCard'
import { TestimonialCard } from '@/components/testimonials/TestimonialCard'
import {
  getFeaturedProducts,
  getLatestArticles,
  getSeasonalArticle,
} from '@/utils/content'
import { localBusinessJsonLd } from '@/utils/seo'
import { formatDate } from '@/utils/format'

export function HomePage() {
  const { business, categories, whyChooseUs, testimonials } = siteData
  const featured = getFeaturedProducts()
  const latestArticles = getLatestArticles(3)
  const seasonal = getSeasonalArticle()
  const homeTestimonials = testimonials.slice(0, 3)

  return (
    <PageTransition>
      <Seo path="/" jsonLd={localBusinessJsonLd()} />

      <Hero />

      {/* Health-concern categories */}
      <section className="container-site py-16 sm:py-20">
        <SectionHeading
          eyebrow="Shop by concern"
          title="Find support for what matters to you"
          description="Browse our range by the wellness goal you have in mind — each opens a filtered product view."
          align="center"
          className="mb-10"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <CategoryCard key={c.slug} category={c} />
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-gradient-to-b from-cream to-forest-50/60 py-16 sm:py-20">
        <div className="container-site">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Featured"
              title="Customer favourites"
              description="A selection of products our customers return to most often."
            />
            <Link to="/products" className="btn-outline">
              View all products
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <DemoContentNotice className="mb-6" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* About preview */}
      <section className="container-site py-16 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative">
            <ImageWithFallback
              src={images.aboutStory}
              alt="Traditional Ayurvedic herbs and natural ingredients being prepared"
              aspect="aspect-[4/3]"
              wrapperClassName="rounded-4xl shadow-card"
            />
            <div className="absolute -bottom-5 -right-4 hidden rounded-2xl bg-forest-700 px-5 py-4 text-cream shadow-lift sm:block">
              <p className="font-serif text-lg font-semibold">Rooted in tradition</p>
              <p className="text-xs text-sage-100">Presented through modern care</p>
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Our story" title={`Why ${business.shortName}?`} />
            <p className="mt-4 text-base leading-relaxed text-charcoal-muted">{business.brandStory}</p>
            <ul className="mt-6 space-y-3">
              {siteData.companyValues.slice(0, 3).map((v) => (
                <li key={v.title} className="flex gap-3">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sage-50 text-sage-600">
                    <Icon name={v.icon} className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="font-semibold text-forest-800">{v.title}.</span>{' '}
                    <span className="text-sm text-charcoal-muted">{v.description}</span>
                  </span>
                </li>
              ))}
            </ul>
            <Link to="/about" className="btn-primary mt-8">
              More about us
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-forest-900 py-16 text-cream sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Why choose us"
            title="Wellness you can trust"
            description="Quality, transparency and genuine care — without inflated claims."
            align="center"
            className="mb-12 [&_h2]:text-cream [&_p]:text-sage-200"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="rounded-3xl bg-forest-800/60 p-6 ring-1 ring-forest-700/50">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-turmeric-400/15 text-turmeric-300">
                  <Icon name={item.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-serif text-lg font-semibold text-cream">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sage-200">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal wellness highlight */}
      {seasonal && (
        <section className="container-site py-16 sm:py-20">
          <div className="grid items-center gap-8 overflow-hidden rounded-4xl border border-beige/70 bg-white shadow-soft lg:grid-cols-2">
            <ImageWithFallback
              src={seasonal.coverImage}
              alt={seasonal.coverImageAlt}
              aspect="aspect-[16/10]"
              wrapperClassName="h-full"
            />
            <div className="p-8 sm:p-10">
              <span className="eyebrow mb-3">
                <span className="h-px w-6 bg-turmeric-500" aria-hidden />
                Seasonal wellness
              </span>
              <h2 className="font-serif text-2xl font-semibold text-forest-800 sm:text-3xl">
                {seasonal.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-charcoal-muted">{seasonal.summary}</p>
              <div className="mt-4 flex items-center gap-2 text-xs text-charcoal-muted">
                <Clock className="h-3.5 w-3.5" aria-hidden />
                {seasonal.readingTimeMinutes} min read · {formatDate(seasonal.publishedDate)}
              </div>
              <Link to={`/health-tips/${seasonal.slug}`} className="btn-primary mt-7">
                Read the article
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Testimonials preview */}
      <section className="bg-gradient-to-b from-forest-50/60 to-cream py-16 sm:py-20">
        <div className="container-site">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Kind words"
              title="What our customers say"
              description="Genuine, no-pressure service that customers appreciate."
            />
            <Link to="/testimonials" className="btn-outline">
              All testimonials
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {homeTestimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest health tips */}
      <section className="container-site py-16 sm:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Health tips"
            title="Learn the Ayurvedic way"
            description="Simple, practical wellness reading for everyday life."
          />
          <Link to="/health-tips" className="btn-outline">
            All articles
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {latestArticles.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      </section>

      <CtaSection />
    </PageTransition>
  )
}

export default HomePage
