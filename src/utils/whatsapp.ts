// ----------------------------------------------------------------------------
// Single reusable WhatsApp link utility.
// The number is read from config (env var -> centralized site data).
// Always returns null when no valid number is configured, so callers can
// degrade gracefully instead of producing a broken link.
// ----------------------------------------------------------------------------

import { config } from '@/config/env'
import { siteData } from '@/data/siteData'
import type { Product } from '@/types'
import { formatPrice } from './format'

/**
 * Build a wa.me link for a pre-filled message.
 * @returns the URL string, or null if no WhatsApp number is configured.
 */
export function buildWhatsAppUrl(message: string): string | null {
  if (!config.hasWhatsapp) return null
  const text = encodeURIComponent(message)
  return `https://wa.me/${config.whatsappNumber}?text=${text}`
}

/** Generic "I have a question" link for headers / floating button. */
export function generalWhatsAppUrl(
  message = `Hello ${siteData.business.name}, I’d like to know more about your Ayurvedic products.`,
): string | null {
  return buildWhatsAppUrl(message)
}

/** Product-specific order message including name, pack size and price. */
export function productWhatsAppUrl(product: Product): string | null {
  const message =
    `Hello ${siteData.business.name}, I am interested in ${product.name}, ` +
    `${product.packSize}, priced at ${formatPrice(product.price)}. ` +
    `Please confirm availability and help me place an order.`
  return buildWhatsAppUrl(message)
}
