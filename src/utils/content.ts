// ----------------------------------------------------------------------------
// Content lookup, search, filter and sort helpers.
// All read from centralized siteData — no content is duplicated here.
// ----------------------------------------------------------------------------

import { siteData } from '@/data/siteData'
import type { Article, ArticleBlock, CategorySlug, Product } from '@/types'

// ----- Products -------------------------------------------------------------

export function getAllProducts(): Product[] {
  return siteData.products
}

export function getFeaturedProducts(): Product[] {
  return siteData.products.filter((p) => p.featured)
}

export function getProductBySlug(slug: string | undefined): Product | undefined {
  if (!slug) return undefined
  return siteData.products.find((p) => p.slug === slug)
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  return siteData.products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit)
}

export function getCategory(slug: CategorySlug) {
  return siteData.categories.find((c) => c.slug === slug)
}

export function getCategoryName(slug: CategorySlug): string {
  return getCategory(slug)?.name ?? slug
}

/** Count how many products belong to a category. */
export function countProductsInCategory(slug: CategorySlug): number {
  return siteData.products.filter((p) => p.category === slug).length
}

export type SortKey = 'featured' | 'name-asc' | 'price-asc' | 'price-desc'

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'name-asc', label: 'Name: A to Z' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
]

export interface ProductFilters {
  search?: string
  category?: CategorySlug | 'all'
  sort?: SortKey
}

/** Filter + search + sort products. Pure function — safe for memoisation. */
export function filterProducts(
  products: Product[],
  { search = '', category = 'all', sort = 'featured' }: ProductFilters,
): Product[] {
  const query = search.trim().toLowerCase()

  let result = products.filter((p) => {
    const matchesCategory = category === 'all' || p.category === category
    const matchesSearch =
      query === '' ||
      p.name.toLowerCase().includes(query) ||
      p.shortDescription.toLowerCase().includes(query) ||
      p.healthConcern.toLowerCase().includes(query) ||
      p.ingredients.some((i) => i.toLowerCase().includes(query))
    return matchesCategory && matchesSearch
  })

  result = [...result].sort((a, b) => {
    switch (sort) {
      case 'name-asc':
        return a.name.localeCompare(b.name)
      case 'price-asc':
        return a.price - b.price
      case 'price-desc':
        return b.price - a.price
      case 'featured':
      default:
        // Featured first, then by name for a stable order.
        if (a.featured !== b.featured) return a.featured ? -1 : 1
        return a.name.localeCompare(b.name)
    }
  })

  return result
}

// ----- Articles -------------------------------------------------------------

export function getAllArticles(): Article[] {
  // Newest first.
  return [...siteData.articles].sort(
    (a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime(),
  )
}

export function getLatestArticles(limit = 3): Article[] {
  return getAllArticles().slice(0, limit)
}

export function getArticleBySlug(slug: string | undefined): Article | undefined {
  if (!slug) return undefined
  return siteData.articles.find((a) => a.slug === slug)
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  return getAllArticles()
    .filter((a) => a.id !== article.id)
    .slice(0, limit)
}

/** A featured seasonal article for the home page (falls back to latest). */
export function getSeasonalArticle(): Article | undefined {
  return (
    siteData.articles.find((a) => a.category.toLowerCase().includes('seasonal')) ??
    getLatestArticles(1)[0]
  )
}

/** Plain-text version of the first paragraph(s), for card excerpts. */
export function articlePlainText(content: ArticleBlock[]): string {
  return content
    .filter((b): b is Extract<ArticleBlock, { type: 'paragraph' }> => b.type === 'paragraph')
    .map((b) => b.text)
    .join(' ')
}
