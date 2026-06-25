// ----------------------------------------------------------------------------
// Runtime configuration resolved from environment variables, with safe
// fallbacks to centralized site data. Import `config` anywhere instead of
// reading import.meta.env directly.
// ----------------------------------------------------------------------------

import { siteData } from '@/data/siteData'

const env = import.meta.env

/** Strip everything except digits — WhatsApp links need digits only. */
function digitsOnly(value: string | undefined): string {
  return (value ?? '').replace(/\D/g, '')
}

const whatsappNumber = digitsOnly(env.VITE_WHATSAPP_NUMBER) || digitsOnly(siteData.business.whatsappNumber)

const formspreeEndpoint = (env.VITE_FORMSPREE_ENDPOINT ?? '').trim()

const contactEmail = (env.VITE_CONTACT_EMAIL ?? '').trim() || siteData.business.email

const siteUrl = ((env.VITE_SITE_URL ?? '').trim() || siteData.seo.siteUrl).replace(/\/$/, '')

export const config = {
  /** Digits-only WhatsApp number, or empty string if not configured. */
  whatsappNumber,
  /** True when a usable WhatsApp number exists. */
  hasWhatsapp: whatsappNumber.length >= 8,

  /** Formspree endpoint URL, or empty string in demo mode. */
  formspreeEndpoint,
  /** True when a real Formspree endpoint is configured. */
  hasFormspree: /^https?:\/\//i.test(formspreeEndpoint),

  contactEmail,
  siteUrl,
} as const

export type AppConfig = typeof config
