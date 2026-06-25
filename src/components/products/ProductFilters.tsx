import { Search, X, SlidersHorizontal } from 'lucide-react'
import { siteData } from '@/data/siteData'
import type { CategorySlug } from '@/types'
import { SORT_OPTIONS, type SortKey } from '@/utils/content'

export interface FilterState {
  search: string
  category: CategorySlug | 'all'
  sort: SortKey
}

interface ProductFiltersProps {
  filters: FilterState
  onChange: (next: Partial<FilterState>) => void
  onReset: () => void
  resultCount: number
}

export function ProductFilters({ filters, onChange, onReset, resultCount }: ProductFiltersProps) {
  const categories = siteData.categories
  const isFiltered =
    filters.search.trim() !== '' || filters.category !== 'all' || filters.sort !== 'featured'

  return (
    <div className="space-y-5">
      {/* Search + sort row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-muted" aria-hidden />
          <label htmlFor="product-search" className="sr-only">
            Search products
          </label>
          <input
            id="product-search"
            type="search"
            value={filters.search}
            onChange={(e) => onChange({ search: e.target.value })}
            placeholder="Search products, herbs or concerns…"
            className="w-full rounded-full border border-beige bg-white py-3 pl-11 pr-4 text-sm text-charcoal shadow-soft placeholder:text-charcoal-muted focus:border-forest-400"
          />
        </div>

        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 shrink-0 text-charcoal-muted sm:hidden" aria-hidden />
          <label htmlFor="product-sort" className="sr-only">
            Sort products
          </label>
          <select
            id="product-sort"
            value={filters.sort}
            onChange={(e) => onChange({ sort: e.target.value as SortKey })}
            className="w-full rounded-full border border-beige bg-white px-4 py-3 text-sm font-medium text-charcoal shadow-soft focus:border-forest-400 sm:w-auto"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                Sort: {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Category filters — horizontally scrollable on mobile, wrap on larger */}
      <div
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible"
        role="group"
        aria-label="Filter by category"
      >
        <FilterChip
          active={filters.category === 'all'}
          onClick={() => onChange({ category: 'all' })}
        >
          All
        </FilterChip>
        {categories.map((c) => (
          <FilterChip
            key={c.slug}
            active={filters.category === c.slug}
            onClick={() => onChange({ category: c.slug })}
          >
            {c.name}
          </FilterChip>
        ))}
      </div>

      {/* Active filters + result count */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-charcoal-muted" aria-live="polite">
          <span className="font-semibold text-forest-800">{resultCount}</span>{' '}
          {resultCount === 1 ? 'product' : 'products'} found
        </p>
        {isFiltered && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-full bg-forest-50 px-3 py-1.5 text-xs font-semibold text-forest-700 hover:bg-forest-100"
          >
            <X className="h-3.5 w-3.5" aria-hidden />
            Reset filters
          </button>
        )}
      </div>
    </div>
  )
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
        active
          ? 'border-forest-700 bg-forest-700 text-cream'
          : 'border-beige bg-white text-charcoal-light hover:border-forest-300 hover:text-forest-700'
      }`}
    >
      {children}
    </button>
  )
}

export default ProductFilters
