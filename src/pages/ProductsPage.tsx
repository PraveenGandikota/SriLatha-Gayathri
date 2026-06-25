import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PackageSearch } from 'lucide-react'
import { siteData } from '@/data/siteData'
import type { CategorySlug } from '@/types'
import { Seo } from '@/components/common/Seo'
import { PageTransition } from '@/components/common/PageTransition'
import { PageHero } from '@/components/common/PageHero'
import { EmptyState } from '@/components/common/States'
import { DemoContentNotice, WellnessDisclaimer } from '@/components/common/WellnessDisclaimer'
import { ProductCard } from '@/components/products/ProductCard'
import { ProductFilters, type FilterState } from '@/components/products/ProductFilters'
import { filterProducts, getAllProducts, type SortKey } from '@/utils/content'

const VALID_CATEGORIES = new Set(siteData.categories.map((c) => c.slug))
const VALID_SORTS = new Set<SortKey>(['featured', 'name-asc', 'price-asc', 'price-desc'])

export function ProductsPage() {
  const [params, setParams] = useSearchParams()

  // Read filter state from the URL so views are shareable/bookmarkable.
  const rawCategory = params.get('category') ?? 'all'
  const category = (VALID_CATEGORIES.has(rawCategory as CategorySlug)
    ? rawCategory
    : 'all') as FilterState['category']
  const rawSort = params.get('sort') ?? 'featured'
  const sort = (VALID_SORTS.has(rawSort as SortKey) ? rawSort : 'featured') as SortKey
  const search = params.get('q') ?? ''

  const filters: FilterState = { search, category, sort }

  const results = useMemo(
    () => filterProducts(getAllProducts(), filters),
    [filters.search, filters.category, filters.sort], // eslint-disable-line react-hooks/exhaustive-deps
  )

  const updateFilters = (next: Partial<FilterState>) => {
    setParams(
      (prev) => {
        const sp = new URLSearchParams(prev)
        const merged = { ...filters, ...next }
        // Keep the URL clean — only store non-default values.
        if (merged.category === 'all') sp.delete('category')
        else sp.set('category', merged.category)
        if (merged.sort === 'featured') sp.delete('sort')
        else sp.set('sort', merged.sort)
        if (merged.search.trim() === '') sp.delete('q')
        else sp.set('q', merged.search)
        return sp
      },
      { replace: true },
    )
  }

  const resetFilters = () => setParams({}, { replace: true })

  return (
    <PageTransition>
      <Seo
        title="Products"
        description="Browse thoughtfully selected herbal and Ayurvedic wellness products — filter by concern, search and order easily on WhatsApp."
        path="/products"
      />

      <PageHero
        eyebrow="Our products"
        title="Explore our Ayurvedic range"
        description="Thoughtfully selected herbal and natural wellness products, with transparent information and easy WhatsApp ordering."
        breadcrumbs={[{ label: 'Products' }]}
      />

      <section className="container-site py-10 sm:py-14">
        <DemoContentNotice className="mb-6" />

        {/* Sticky filter surface keeps controls reachable while scrolling */}
        <div className="sticky top-[4.5rem] z-20 rounded-3xl border border-beige/70 bg-cream/85 p-4 shadow-soft backdrop-blur-md sm:p-5 lg:top-24">
          <ProductFilters
            filters={filters}
            onChange={updateFilters}
            onReset={resetFilters}
            resultCount={results.length}
          />
        </div>

        <div className="mt-8">
          {results.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<PackageSearch className="h-7 w-7" aria-hidden />}
              title="No products match your filters"
              message="Try a different search term or category, or reset the filters to see everything."
              action={
                <button type="button" onClick={resetFilters} className="btn-primary">
                  Reset filters
                </button>
              }
            />
          )}
        </div>

        <WellnessDisclaimer className="mt-12" />
      </section>
    </PageTransition>
  )
}

export default ProductsPage
