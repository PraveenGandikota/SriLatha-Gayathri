// ----------------------------------------------------------------------------
// SEO helpers — title building and JSON-LD structured data builders.
// Structured data only uses information we actually have in siteData.
// ----------------------------------------------------------------------------

import { config } from '@/config/env'
import { siteData } from '@/data/siteData'
import type { Article, Product } from '@/types'
import { formatPrice } from './format'

export function buildTitle(pageTitle?: string): string {
  if (!pageTitle) return siteData.seo.defaultTitle
  return siteData.seo.titleTemplate.replace('%s', pageTitle)
}

export function absoluteUrl(path = '/'): string {
  if (/^https?:\/\//i.test(path)) return path
  return `${config.siteUrl}${path.startsWith('/') ? path : `/${path}`}`
}

/** LocalBusiness structured data for the organisation. */
export function localBusinessJsonLd() {
  const b = siteData.business
  return {
    '@context': 'https://schema.org',
    '@type': 'HealthAndBeautyBusiness',
    name: b.name,
    description: siteData.seo.defaultDescription,
    url: config.siteUrl,
    email: config.contactEmail,
    telephone: b.phoneDial,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${b.address.line1}, ${b.address.line2}`,
      addressLocality: b.address.city,
      addressRegion: b.address.state,
      postalCode: b.address.postalCode,
      addressCountry: b.address.country,
    },
    image: absoluteUrl(siteData.seo.ogImage),
  }
}

/** Product structured data (Offer uses INR). */
export function productJsonLd(product: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription,
    category: product.healthConcern,
    image: product.image,
    brand: { '@type': 'Brand', name: siteData.business.name },
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'INR',
      availability:
        product.availability === 'out-of-stock'
          ? 'https://schema.org/OutOfStock'
          : 'https://schema.org/InStock',
      url: absoluteUrl(`/products/${product.slug}`),
    },
  }
}

/** Article (BlogPosting) structured data. */
export function articleJsonLd(article: Article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.summary,
    image: absoluteUrl(article.coverImage),
    datePublished: article.publishedDate,
    author: { '@type': 'Organization', name: article.author },
    publisher: { '@type': 'Organization', name: siteData.business.name },
    mainEntityOfPage: absoluteUrl(`/health-tips/${article.slug}`),
  }
}

/** Human-readable price range string for collection meta descriptions. */
export function priceRangeLabel(): string {
  const prices = siteData.products.map((p) => p.price)
  return `${formatPrice(Math.min(...prices))} – ${formatPrice(Math.max(...prices))}`
}
