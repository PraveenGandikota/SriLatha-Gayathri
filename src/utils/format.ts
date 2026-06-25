// ----------------------------------------------------------------------------
// Formatting helpers — price, dates and small text utilities.
// ----------------------------------------------------------------------------

const priceFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

/** Format a whole-rupee amount as e.g. "₹549". */
export function formatPrice(amount: number): string {
  return priceFormatter.format(amount)
}

const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
})

/** Format an ISO date string as e.g. "20 May 2026". Falls back to the raw value. */
export function formatDate(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return dateFormatter.format(date)
}

/** Build an excerpt of a given length from longer text. */
export function excerpt(text: string, maxLength = 140): string {
  if (text.length <= maxLength) return text
  const trimmed = text.slice(0, maxLength)
  const lastSpace = trimmed.lastIndexOf(' ')
  return `${trimmed.slice(0, lastSpace > 0 ? lastSpace : maxLength).trimEnd()}…`
}

/** Two-letter initials for avatar placeholders, e.g. "Lakshmi R." -> "LR". */
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}
