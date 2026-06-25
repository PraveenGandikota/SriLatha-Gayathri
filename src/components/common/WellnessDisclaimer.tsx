import { Info } from 'lucide-react'
import { siteData } from '@/data/siteData'

interface WellnessDisclaimerProps {
  /** "card" = bordered callout; "inline" = compact muted note. */
  variant?: 'card' | 'inline'
  className?: string
}

/** Reusable, discreet-but-visible health disclaimer (reads from siteData). */
export function WellnessDisclaimer({ variant = 'card', className = '' }: WellnessDisclaimerProps) {
  if (variant === 'inline') {
    return (
      <p className={`text-xs leading-relaxed text-charcoal-muted ${className}`}>
        <span className="font-semibold text-charcoal-light">Wellness note: </span>
        {siteData.disclaimers.health}
      </p>
    )
  }

  return (
    <aside
      role="note"
      aria-label="Health disclaimer"
      className={`flex gap-3 rounded-2xl border border-turmeric-200 bg-turmeric-50/70 p-4 ${className}`}
    >
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-turmeric-700" aria-hidden />
      <p className="text-sm leading-relaxed text-charcoal-light">{siteData.disclaimers.health}</p>
    </aside>
  )
}

/** Notice that demo content needs client verification before launch. */
export function DemoContentNotice({ className = '' }: { className?: string }) {
  return (
    <p
      className={`rounded-xl border border-dashed border-sage-300 bg-sage-50 px-4 py-2.5 text-xs leading-relaxed text-sage-700 ${className}`}
    >
      <span className="font-semibold">Demo content: </span>
      {siteData.disclaimers.demoContent}
    </p>
  )
}

export default WellnessDisclaimer
