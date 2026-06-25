import { Link, useParams } from 'react-router-dom'
import { Check, Leaf, Clock3, AlertCircle, MessageCircle, ArrowRight } from 'lucide-react'
import { Seo } from '@/components/common/Seo'
import { PageTransition } from '@/components/common/PageTransition'
import { Breadcrumbs } from '@/components/common/Breadcrumbs'
import { ImageWithFallback } from '@/components/common/ImageWithFallback'
import { WhatsAppButton } from '@/components/common/WhatsAppButton'
import { AvailabilityBadge } from '@/components/common/Badges'
import { WellnessDisclaimer } from '@/components/common/WellnessDisclaimer'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ProductCard } from '@/components/products/ProductCard'
import { NotFoundContent } from '@/pages/NotFoundPage'
import { getProductBySlug, getRelatedProducts, getCategoryName } from '@/utils/content'
import { productWhatsAppUrl } from '@/utils/whatsapp'
import { productJsonLd } from '@/utils/seo'
import { formatPrice } from '@/utils/format'

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const product = getProductBySlug(slug)

  if (!product) {
    return (
      <PageTransition>
        <Seo title="Product not found" path={`/products/${slug ?? ''}`} noindex />
        <NotFoundContent
          title="Product not found"
          message="We couldn’t find the product you were looking for. It may have been renamed or is no longer listed."
          primary={{ to: '/products', label: 'Browse all products' }}
        />
      </PageTransition>
    )
  }

  const related = getRelatedProducts(product)
  const categoryName = getCategoryName(product.category)

  return (
    <PageTransition>
      <Seo
        title={product.name}
        description={product.shortDescription}
        path={`/products/${product.slug}`}
        image={product.image}
        type="product"
        jsonLd={productJsonLd(product)}
      />

      <div className="container-site py-8 sm:py-12">
        <Breadcrumbs
          items={[
            { label: 'Products', to: '/products' },
            { label: categoryName, to: `/products?category=${product.category}` },
            { label: product.name },
          ]}
          className="mb-8"
        />

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Image */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ImageWithFallback
              src={product.image}
              alt={product.imageAlt}
              aspect="aspect-square"
              priority
              wrapperClassName="rounded-4xl shadow-card ring-1 ring-black/5"
            />
          </div>

          {/* Summary + actions */}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Link to={`/products?category=${product.category}`} className="chip bg-sage-50 text-sage-700 hover:bg-sage-100">
                {categoryName}
              </Link>
              <AvailabilityBadge availability={product.availability} />
              {product.featured && <span className="chip bg-turmeric-50 text-turmeric-700">Featured</span>}
            </div>

            <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-forest-900 sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-1 text-sm font-medium text-turmeric-700">
              Traditionally for: {product.healthConcern}
            </p>

            <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
              {product.shortDescription}
            </p>

            <div className="mt-6 flex items-end gap-4 rounded-2xl bg-forest-50 p-5">
              <div>
                <p className="font-serif text-3xl font-semibold text-forest-800">
                  {formatPrice(product.price)}
                </p>
                <p className="text-sm text-charcoal-muted">Pack size: {product.packSize}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                url={productWhatsAppUrl(product)}
                label="Order on WhatsApp"
                className="flex-1"
              />
              <Link to="/contact" className="btn-outline flex-1">
                Ask a question
              </Link>
            </div>

            {/* Detailed description */}
            <div className="mt-8">
              <h2 className="font-serif text-xl font-semibold text-forest-800">About this product</h2>
              <p className="mt-2 leading-relaxed text-charcoal-muted">{product.detailedDescription}</p>
            </div>

            {/* Benefits */}
            <DetailBlock icon={<Check className="h-5 w-5" aria-hidden />} title="Key benefits">
              <ul className="space-y-2">
                {product.keyBenefits.map((b) => (
                  <li key={b} className="flex gap-2.5 text-sm text-charcoal-light">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
            </DetailBlock>

            {/* Ingredients */}
            <DetailBlock icon={<Leaf className="h-5 w-5" aria-hidden />} title="Ingredients">
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((i) => (
                  <span key={i} className="chip bg-sage-50 text-sage-700">
                    {i}
                  </span>
                ))}
              </div>
            </DetailBlock>

            {/* Usage */}
            <DetailBlock icon={<Clock3 className="h-5 w-5" aria-hidden />} title="How to use">
              <p className="text-sm leading-relaxed text-charcoal-light">{product.usage}</p>
            </DetailBlock>

            {/* Precautions */}
            <DetailBlock icon={<AlertCircle className="h-5 w-5" aria-hidden />} title="Precautions" tone="warn">
              <p className="text-sm leading-relaxed text-charcoal-light">{product.precautions}</p>
            </DetailBlock>

            <WellnessDisclaimer className="mt-8" />
          </div>
        </div>

        {/* Need guidance block */}
        <div className="mt-16 overflow-hidden rounded-4xl bg-leaf-grad px-6 py-10 text-center sm:px-12">
          <h2 className="font-serif text-2xl font-semibold text-cream">Need guidance on this product?</h2>
          <p className="mx-auto mt-2 max-w-xl text-sage-100">
            Not sure if it’s right for you? Message us and we’ll help you choose with honest,
            no-pressure advice.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <WhatsAppButton url={productWhatsAppUrl(product)} label="Ask on WhatsApp" />
            <Link to="/contact" className="btn bg-cream text-forest-800 hover:bg-white">
              <MessageCircle className="h-4 w-4" aria-hidden />
              Contact us
            </Link>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section className="mt-16">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <SectionHeading eyebrow="You may also like" title={`More in ${categoryName}`} />
              <Link to={`/products?category=${product.category}`} className="btn-outline">
                View category
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </PageTransition>
  )
}

function DetailBlock({
  icon,
  title,
  children,
  tone = 'default',
}: {
  icon: React.ReactNode
  title: string
  children: React.ReactNode
  tone?: 'default' | 'warn'
}) {
  return (
    <div className="mt-6 rounded-2xl border border-beige/70 bg-white p-5">
      <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-forest-800">
        <span
          className={`grid h-8 w-8 place-items-center rounded-lg ${
            tone === 'warn' ? 'bg-turmeric-50 text-turmeric-700' : 'bg-forest-50 text-forest-700'
          }`}
        >
          {icon}
        </span>
        {title}
      </h3>
      <div className="mt-3">{children}</div>
    </div>
  )
}

export default ProductDetailPage
