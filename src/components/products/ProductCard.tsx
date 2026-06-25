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
    <article className="card-interactive group flex h-full flex-col overflow-hidden">
      <Link to={detailPath} className="relative block overflow-hidden" tabIndex={-1} aria-hidden>
        <ImageWithFallback
          src={product.image}
          alt={product.imageAlt}
          aspect="aspect-[4/3]"
          className="transition-transform duration-700 ease-smooth group-hover:scale-105"
        />
        {/* Soft hover wash */}
        <span className="absolute inset-0 bg-gradient-to-t from-forest-950/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
        <span className="absolute left-3 top-3 chip bg-cream/95 text-forest-700 shadow-soft backdrop-blur">
          {getCategoryName(product.category)}
        </span>
        {product.featured && (
          <span className="absolute right-3 top-3 chip bg-turmeric-500/95 text-forest-950 shadow-soft">
            Featured
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-lg font-semibold leading-snug text-forest-800">
          <Link to={detailPath} className="transition-colors hover:text-forest-600">
            {product.name}
          </Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-charcoal-muted">
          {product.shortDescription}
        </p>

        {/* Price row pushed to a consistent baseline across cards */}
        <div className="mt-4 flex items-end justify-between border-t border-beige/60 pt-4">
          <div>
            <p className="font-serif text-xl font-semibold text-forest-800">
              {formatPrice(product.price)}
            </p>
            <p className="text-xs text-charcoal-muted">{product.packSize}</p>
          </div>
          <span className="text-[11px] font-medium uppercase tracking-wide text-sage-600">
            {product.availability === 'out-of-stock'
              ? 'Unavailable'
              : product.availability === 'made-to-order'
                ? 'Made to order'
                : 'In stock'}
          </span>
        </div>

        {/* Actions anchored to the bottom for perfect alignment */}
        <div className="mt-auto flex flex-col gap-2 pt-4">
          <WhatsAppButton url={productWhatsAppUrl(product)} label="Order on WhatsApp" size="sm" />
          <Link
            to={detailPath}
            className="btn-outline px-4 py-2 text-xs"
            aria-label={`View details for ${product.name}`}
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
