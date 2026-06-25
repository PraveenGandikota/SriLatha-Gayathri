// Reusable WhatsApp CTA. Renders a real link when a number is configured, and
// degrades to a clearly-disabled state (linking to Contact) when it is missing.
import { MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

interface WhatsAppButtonProps {
  url: string | null
  label?: string
  className?: string
  /** size affects padding only. */
  size?: 'sm' | 'md'
}

export function WhatsAppButton({
  url,
  label = 'Order on WhatsApp',
  className = '',
  size = 'md',
}: WhatsAppButtonProps) {
  const pad = size === 'sm' ? 'px-4 py-2 text-xs' : ''

  if (!url) {
    // Graceful fallback: no broken link — point users to the contact page.
    return (
      <Link
        to="/contact"
        className={`btn-outline ${pad} ${className}`}
        title="WhatsApp ordering is being set up — please use our contact options."
      >
        <MessageCircle className="h-4 w-4" aria-hidden />
        Contact us to order
      </Link>
    )
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-whatsapp ${pad} ${className}`}
    >
      <MessageCircle className="h-4 w-4" aria-hidden />
      {label}
    </a>
  )
}

export default WhatsAppButton
