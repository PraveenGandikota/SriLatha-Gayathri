// ----------------------------------------------------------------------------
// Centralized type definitions for all site content.
// Every major data structure stored in src/data/siteData.ts is typed here.
// ----------------------------------------------------------------------------

export type CategorySlug =
  | 'immunity'
  | 'digestion'
  | 'skin-and-hair'
  | 'stress-and-sleep'
  | 'joint-and-muscle-care'

/** A health-concern category used for products and filtering. */
export interface Category {
  /** Stable slug, also used as a URL search-param value. */
  slug: CategorySlug
  /** Display name, e.g. "Skin and Hair". */
  name: string
  /** Short supporting line for category cards. */
  description: string
  /** Lucide icon name (resolved in code to keep data serialisable). */
  icon: string
  image: string
  imageAlt: string
}

export type Availability = 'in-stock' | 'made-to-order' | 'out-of-stock'

/** A single Ayurvedic product. */
export interface Product {
  id: string
  slug: string
  name: string
  category: CategorySlug
  /** Primary health concern this product supports. */
  healthConcern: string
  shortDescription: string
  detailedDescription: string
  keyBenefits: string[]
  ingredients: string[]
  usage: string
  precautions: string
  /** Price in INR (whole rupees). */
  price: number
  packSize: string
  availability: Availability
  featured: boolean
  image: string
  imageAlt: string
}

/** A structured block within an article body. */
export type ArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'takeaway'; title: string; items: string[] }

/** A health-tips / blog article. */
export interface Article {
  id: string
  slug: string
  title: string
  category: string
  summary: string
  coverImage: string
  coverImageAlt: string
  author: string
  /** ISO date string, e.g. "2026-03-12". */
  publishedDate: string
  readingTimeMinutes: number
  content: ArticleBlock[]
  relatedCategories: CategorySlug[]
  disclaimer?: string
}

export interface Testimonial {
  id: string
  name: string
  /** Product or category the customer references. */
  productUsed: string
  quote: string
  /** 1–5 star rating. */
  rating: number
  location?: string
}

export interface CompanyValue {
  title: string
  description: string
  icon: string
}

export interface QualityStandard {
  title: string
  description: string
  icon: string
}

export interface ProcessStep {
  title: string
  description: string
}

export interface Faq {
  question: string
  answer: string
}

export interface NavLink {
  label: string
  to: string
}

export interface SocialLink {
  label: string
  href: string
  icon: string
}

export interface BusinessHours {
  day: string
  hours: string
}

export interface SeoConfig {
  defaultTitle: string
  titleTemplate: string
  defaultDescription: string
  /** Production origin without trailing slash. */
  siteUrl: string
  ogImage: string
  twitterHandle?: string
  locale: string
}

export interface DeveloperCredit {
  /** Keep false until the client approves a public developer credit. */
  enabled: boolean
  name: string
  url: string
}

export interface SiteData {
  business: {
    name: string
    shortName: string
    tagline: string
    foundingStatement: string
    brandStory: string
    mission: string
    vision: string
    sourcingPhilosophy: string
    address: {
      line1: string
      line2: string
      city: string
      state: string
      postalCode: string
      country: string
    }
    phoneDisplay: string
    phoneDial: string
    whatsappNumber: string
    email: string
    hours: BusinessHours[]
  }
  logo: {
    /** Optional path to an official logo image; when empty the SVG mark is used. */
    imageSrc: string
    markText: string
    showText: boolean
  }
  brandColors: { name: string; value: string }[]
  announcement: { enabled: boolean; message: string }
  nav: NavLink[]
  social: SocialLink[]
  categories: Category[]
  products: Product[]
  articles: Article[]
  testimonials: Testimonial[]
  companyValues: CompanyValue[]
  qualityStandards: QualityStandard[]
  process: ProcessStep[]
  whyChooseUs: { title: string; description: string; icon: string }[]
  faqs: Faq[]
  disclaimers: {
    /** Short health disclaimer used in footers and cards. */
    health: string
    /** Notice that demo content must be verified by the client. */
    demoContent: string
  }
  seo: SeoConfig
  developerCredit: DeveloperCredit
}
