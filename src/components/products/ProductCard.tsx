import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Product } from '@/types'
import { ImageWithFallback } from '@/components/common/ImageWithFallback'
import { WhatsAppButton } from '@/components/common/WhatsAppButton'
import { formatPrice } from '@/utils/format'
import { getCategoryName } from '@/utils/content'
import { productWhatsAppUrl } from '@/utils/whatsapp'

export function ProductCard({ product }: { product: Product }) {
  const detailPath = `/products/${product.slug}`

  return (
    <article className="card group flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-card">
      <Link to={detailPath} className="block overflow-hidden" tabIndex={-1} aria-hidden>
        <ImageWithFallback
          src={product.image}
          alt={product.imageAlt}
          aspect="aspect-[4/3]"
          className="transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="chip bg-sage-50 text-sage-700">{getCategoryName(product.category)}</span>
          {product.featured && <span className="chip bg-turmeric-50 text-turmeric-700">Featured</span>}
        </div>

        <h3 className="font-serif text-lg font-semibold leading-snug text-forest-800">
          <Link to={detailPath} className="hover:text-forest-600">
            {product.name}
          </Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-charcoal-muted">
          {product.shortDescription}
        </p>

        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-lg font-semibold text-forest-800">{formatPrice(product.price)}</p>
            <p className="text-xs text-charcoal-muted">{product.packSize}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 pt-1">
          <WhatsAppButton url={productWhatsAppUrl(product)} label="Order on WhatsApp" size="sm" />
          <Link
            to={detailPath}
            className="btn-outline px-4 py-2 text-xs"
            aria-label={`View details for ${product.name}`}
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
