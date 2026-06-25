import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Category } from '@/types'
import { ImageWithFallback } from '@/components/common/ImageWithFallback'
import { Icon } from '@/components/common/Icon'
import { countProductsInCategory } from '@/utils/content'

/** Links to the products page with this category pre-applied via URL params. */
export function CategoryCard({ category }: { category: Category }) {
  const count = countProductsInCategory(category.slug)
  return (
    <Link
      to={`/products?category=${category.slug}`}
      className="card-interactive group relative flex h-full flex-col overflow-hidden"
    >
      <div className="relative">
        <ImageWithFallback
          src={category.image}
          alt={category.imageAlt}
          aspect="aspect-[5/4]"
          className="transition-transform duration-700 ease-smooth group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-forest-950/15 to-transparent transition-opacity duration-300 group-hover:from-forest-950/85" aria-hidden />
        <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-cream/95 text-forest-700 shadow-soft ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-110">
          <Icon name={category.icon} className="h-5 w-5" />
        </span>
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
          <div>
            <h3 className="font-serif text-lg font-semibold text-cream">{category.name}</h3>
            <p className="text-xs text-sage-100">
              {count} {count === 1 ? 'product' : 'products'}
            </p>
          </div>
          <ArrowUpRight className="h-5 w-5 text-cream transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </div>
      </div>
      <p className="p-4 text-sm leading-relaxed text-charcoal-muted">{category.description}</p>
    </Link>
  )
}

export default CategoryCard
