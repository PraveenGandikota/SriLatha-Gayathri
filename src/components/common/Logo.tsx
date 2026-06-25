// ----------------------------------------------------------------------------
// Temporary brand logo: an inline leaf / mortar-and-pestle emblem + wordmark.
// Easy to replace — set siteData.logo.imageSrc to an official logo file and
// this component will render that image instead of the built-in SVG mark.
// ----------------------------------------------------------------------------

import { Link } from 'react-router-dom'
import { siteData } from '@/data/siteData'

interface LogoProps {
  className?: string
  /** Hide the wordmark (icon only) — useful in tight spaces. */
  iconOnly?: boolean
  /** Render light-coloured text for dark backgrounds (e.g. footer). */
  inverted?: boolean
}

function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label={`${siteData.business.name} emblem`}
    >
      <circle cx="24" cy="24" r="23" className="fill-forest-700" />
      <path
        d="M24 9c7.5 4.5 12 10.5 12 18 0 6.8-5.4 12-12 12s-12-5.2-12-12c0-7.5 4.5-13.5 12-18z"
        className="fill-sage-300"
      />
      <path d="M24 11v25" className="stroke-forest-700" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M24 19c-3 1.5-5 3.5-6 6.5M24 25c3 1.5 5 3.5 6 6.5"
        className="stroke-forest-700"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="34" cy="15" r="3" className="fill-turmeric-400" />
    </svg>
  )
}

export function Logo({ className = '', iconOnly = false, inverted = false }: LogoProps) {
  const { logo, business } = siteData

  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label={`${business.name} — home`}
    >
      {logo.imageSrc ? (
        <img src={logo.imageSrc} alt="" className="h-10 w-10 object-contain" />
      ) : (
        <LogoMark className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:rotate-3" />
      )}
      {!iconOnly && logo.showText && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-serif text-base font-700 font-semibold tracking-tight ${
              inverted ? 'text-cream' : 'text-forest-800'
            }`}
          >
            {business.shortName}
          </span>
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
              inverted ? 'text-sage-200' : 'text-turmeric-700'
            }`}
          >
            Ayurvedic
          </span>
        </span>
      )}
    </Link>
  )
}

export default Logo
