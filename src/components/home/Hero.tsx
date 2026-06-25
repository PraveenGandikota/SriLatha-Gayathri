import { Link } from 'react-router-dom'
import { ArrowRight, Leaf, ShieldCheck, HeartHandshake } from 'lucide-react'
import { siteData, images } from '@/data/siteData'
import { ImageWithFallback } from '@/components/common/ImageWithFallback'
import { WhatsAppButton } from '@/components/common/WhatsAppButton'
import { generalWhatsAppUrl } from '@/utils/whatsapp'

const TRUST = [
  { icon: Leaf, label: 'Thoughtfully selected' },
  { icon: ShieldCheck, label: 'Transparent ingredients' },
  { icon: HeartHandshake, label: 'Personal guidance' },
]

export function Hero() {
  const { business } = siteData

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-forest-50 via-cream to-cream">
      {/* Organic decorative shapes */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-sage-200/40 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute right-0 top-40 h-80 w-80 rounded-full bg-turmeric-100/40 blur-3xl" aria-hidden />

      <div className="container-site relative grid items-center gap-10 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
        {/* Copy — asymmetric, editorial */}
        <div className="lg:col-span-6">
          <span className="eyebrow mb-4">
            <span className="h-px w-6 bg-turmeric-500" aria-hidden />
            {business.tagline}
          </span>
          <h1 className="text-4xl font-semibold leading-[1.05] text-forest-900 sm:text-5xl xl:text-6xl">
            Natural wellness,
            <span className="block text-forest-600">rooted in Ayurveda.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-charcoal-muted">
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
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
            {TRUST.map((t) => (
              <li key={t.label} className="flex items-center gap-2 text-sm font-medium text-forest-700">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-forest-100 text-forest-600">
                  <t.icon className="h-4 w-4" aria-hidden strokeWidth={1.75} />
                </span>
                {t.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Image — soft framed, layered */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-lg lg:ml-auto">
            <div className="absolute -right-4 -top-4 hidden h-full w-full rounded-4xl border border-sage-300/60 sm:block" aria-hidden />
            <ImageWithFallback
              src={images.hero}
              alt="Assortment of Ayurvedic herbs, oils and natural wellness products"
              aspect="aspect-[4/5]"
              priority
              wrapperClassName="rounded-4xl shadow-card ring-1 ring-black/5"
            />
            {/* Floating accent card */}
            <div className="absolute -bottom-5 -left-4 hidden rounded-2xl bg-cream/95 p-4 shadow-lift backdrop-blur sm:block">
              <p className="font-serif text-2xl font-semibold text-forest-800">
                {siteData.products.length}+
              </p>
              <p className="text-xs text-charcoal-muted">Curated wellness products</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
