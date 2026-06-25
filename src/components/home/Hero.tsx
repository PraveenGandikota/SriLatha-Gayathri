import { Link } from 'react-router-dom'
import { ArrowRight, Leaf, ShieldCheck, HeartHandshake, Star } from 'lucide-react'
import { siteData, images } from '@/data/siteData'
import { ImageWithFallback } from '@/components/common/ImageWithFallback'
import { WhatsAppButton } from '@/components/common/WhatsAppButton'
import { LeafSprig } from '@/components/common/Botanical'
import { generalWhatsAppUrl } from '@/utils/whatsapp'

const TRUST = [
  { icon: Leaf, label: 'Thoughtfully selected' },
  { icon: ShieldCheck, label: 'Transparent ingredients' },
  { icon: HeartHandshake, label: 'Personal guidance' },
]

export function Hero() {
  const { business, testimonials, products } = siteData
  const avgRating = (
    testimonials.reduce((s, t) => s + t.rating, 0) / Math.max(testimonials.length, 1)
  ).toFixed(1)

  return (
    <section className="relative overflow-hidden bg-warm-wash">
      {/* Faint botanical grain + organic blooms */}
      <div className="pointer-events-none absolute inset-0 bg-grain bg-grain opacity-60" aria-hidden />
      <div className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-sage-200/40 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute right-0 top-40 h-80 w-80 rounded-full bg-turmeric-100/40 blur-3xl" aria-hidden />

      <div className="container-site relative grid items-center gap-12 py-14 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
        {/* Copy — asymmetric, editorial */}
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-sage-300/70 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-eyebrow text-forest-700 shadow-soft backdrop-blur">
            <LeafSprig className="h-3.5 w-10 text-sage-500" />
            {business.tagline}
          </span>

          <h1 className="mt-6 text-display font-semibold text-forest-900">
            Natural wellness,
            <span className="mt-1 block bg-gradient-to-r from-forest-600 to-sage-500 bg-clip-text text-transparent">
              rooted in Ayurveda.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-charcoal-light">
            {business.name} brings thoughtfully selected herbal and Ayurvedic products to{' '}
            {business.address.city} — with clear information and warm, personal guidance, so you can
            choose with confidence.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/products" className="btn-primary px-7 py-3.5 text-base">
              Explore Products
              <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
            <WhatsAppButton url={generalWhatsAppUrl()} label="Order on WhatsApp" />
          </div>

          {/* Small trust indicators */}
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {TRUST.map((t) => (
              <li key={t.label} className="flex items-center gap-2 text-sm font-medium text-forest-700">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-forest-100 text-forest-600 ring-1 ring-inset ring-forest-200/60">
                  <t.icon className="h-4 w-4" aria-hidden strokeWidth={1.75} />
                </span>
                {t.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Image — layered, soft-framed editorial composition */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-lg lg:ml-auto">
            <div
              className="absolute -right-3 -top-3 hidden h-full w-full rounded-5xl border border-sage-300/60 sm:block"
              aria-hidden
            />
            <div
              className="absolute -left-6 bottom-8 hidden h-24 w-24 rounded-full bg-turmeric-300/20 blur-xl lg:block"
              aria-hidden
            />
            <ImageWithFallback
              src={images.hero}
              alt="Premium Ayurvedic herbal products arranged with natural herbs, turmeric, tulsi leaves, and traditional wellness ingredients."
              aspect="aspect-[4/5]"
              priority
              wrapperClassName="rounded-5xl shadow-lift ring-1 ring-black/5"
            />

            {/* Floating rating pill (built from real demo testimonials) */}
            <div className="absolute -left-4 top-8 hidden items-center gap-2.5 rounded-2xl bg-white/95 px-4 py-3 shadow-glow backdrop-blur sm:flex">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-turmeric-50 text-turmeric-600">
                <Star className="h-4 w-4 fill-turmeric-400 text-turmeric-400" aria-hidden />
              </span>
              <div className="leading-tight">
                <p className="font-serif text-base font-semibold text-forest-800">{avgRating}/5</p>
                <p className="text-[11px] text-charcoal-muted">Customer rating</p>
              </div>
            </div>

            {/* Floating product-count card */}
            <div className="absolute -bottom-5 -left-4 hidden rounded-2xl bg-forest-800 px-5 py-4 text-cream shadow-lift sm:block">
              <p className="font-serif text-2xl font-semibold">{products.length}+</p>
              <p className="text-xs text-sage-100">Curated wellness products</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
