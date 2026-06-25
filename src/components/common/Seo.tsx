// ----------------------------------------------------------------------------
// Reusable SEO component. Imperatively manages document <title>, meta tags,
// canonical link, Open Graph / Twitter cards and optional JSON-LD structured
// data. No external dependency needed.
// ----------------------------------------------------------------------------

import { useEffect } from 'react'
import { siteData } from '@/data/siteData'
import { absoluteUrl, buildTitle } from '@/utils/seo'

interface SeoProps {
  title?: string
  description?: string
  /** Path beginning with "/" used for canonical + og:url. */
  path?: string
  image?: string
  type?: 'website' | 'article' | 'product'
  /** One or more JSON-LD objects to inject. */
  jsonLd?: object | object[]
  noindex?: boolean
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

const JSONLD_ID = 'seo-jsonld'

export function Seo({
  title,
  description = siteData.seo.defaultDescription,
  path = '/',
  image,
  type = 'website',
  jsonLd,
  noindex = false,
}: SeoProps) {
  useEffect(() => {
    const fullTitle = buildTitle(title)
    const url = absoluteUrl(path)
    const ogImage = absoluteUrl(image ?? siteData.seo.ogImage)

    document.title = fullTitle

    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noindex ? 'noindex,nofollow' : 'index,follow')
    upsertLink('canonical', url)

    // Open Graph
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', type === 'product' ? 'website' : type)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', ogImage)
    upsertMeta('property', 'og:site_name', siteData.business.name)
    upsertMeta('property', 'og:locale', siteData.seo.locale)

    // Twitter
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', ogImage)

    // JSON-LD structured data
    const existing = document.getElementById(JSONLD_ID)
    if (existing) existing.remove()
    if (jsonLd) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.id = JSONLD_ID
      script.text = JSON.stringify(Array.isArray(jsonLd) ? jsonLd : [jsonLd])
      document.head.appendChild(script)
    }

    return () => {
      const node = document.getElementById(JSONLD_ID)
      if (node) node.remove()
    }
  }, [title, description, path, image, type, jsonLd, noindex])

  return null
}

export default Seo
