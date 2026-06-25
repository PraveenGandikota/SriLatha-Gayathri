import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'
import { siteData } from '@/data/siteData'
import { Logo } from '@/components/common/Logo'
import { Icon } from '@/components/common/Icon'
import { generalWhatsAppUrl } from '@/utils/whatsapp'

export function Footer() {
  const { business, nav, categories, social, developerCredit } = siteData
  const year = new Date().getFullYear()
  const waUrl = generalWhatsAppUrl()

  return (
    <footer className="relative mt-auto overflow-hidden bg-forest-deep text-sage-100">
      <div className="pointer-events-none absolute inset-0 bg-grain bg-grain opacity-25" aria-hidden />
      <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-sage-500/10 blur-3xl" aria-hidden />
      <div className="container-site relative grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="space-y-4">
          <Logo inverted />
          <p className="max-w-xs text-sm leading-relaxed text-sage-200">{business.foundingStatement}</p>
          <div className="flex gap-2">
            {social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-9 w-9 place-items-center rounded-full bg-forest-800 text-sage-100 transition-colors hover:bg-forest-700 hover:text-cream"
                aria-label={s.label}
              >
                <Icon name={s.icon} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <nav aria-label="Footer navigation">
          <h2 className="font-serif text-base font-semibold text-cream">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sage-200 transition-colors hover:text-cream">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Categories */}
        <nav aria-label="Product categories">
          <h2 className="font-serif text-base font-semibold text-cream">Categories</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  to={`/products?category=${c.slug}`}
                  className="text-sage-200 transition-colors hover:text-cream"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h2 className="font-serif text-base font-semibold text-cream">Visit or Reach Us</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-turmeric-300" aria-hidden />
              <span className="text-sage-200">
                {business.address.line1}, {business.address.line2}, {business.address.city},{' '}
                {business.address.state} {business.address.postalCode}
              </span>
            </li>
            <li>
              <a href={`tel:${business.phoneDial}`} className="flex items-center gap-2.5 text-sage-200 hover:text-cream">
                <Phone className="h-4 w-4 shrink-0 text-turmeric-300" aria-hidden />
                {business.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${business.email}`} className="flex items-center gap-2.5 text-sage-200 hover:text-cream">
                <Mail className="h-4 w-4 shrink-0 text-turmeric-300" aria-hidden />
                {business.email}
              </a>
            </li>
            {waUrl && (
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sage-200 hover:text-cream"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-turmeric-300" aria-hidden />
                  Chat on WhatsApp
                </a>
              </li>
            )}
            <li className="flex gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-turmeric-300" aria-hidden />
              <span className="text-sage-200">
                {business.hours.map((h) => (
                  <span key={h.day} className="block">
                    {h.day}: {h.hours}
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Disclaimer + copyright */}
      <div className="relative border-t border-forest-800/80">
        <div className="container-site py-6">
          <p className="text-xs leading-relaxed text-sage-300">{siteData.disclaimers.health}</p>
          <div className="mt-4 flex flex-col items-start justify-between gap-2 text-xs text-sage-300 sm:flex-row sm:items-center">
            <p>
              © {year} {business.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-3">
              <Link to="/contact" className="hover:text-cream">
                Contact
              </Link>
              {/* Developer credit stays hidden until the client approves it. */}
              {developerCredit.enabled && (
                <a
                  href={developerCredit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cream"
                >
                  Crafted by {developerCredit.name}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
