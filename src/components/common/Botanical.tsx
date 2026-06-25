// ----------------------------------------------------------------------------
// Subtle botanical decorative elements. Used sparingly to add an organic,
// premium feel without overusing leaf icons. All are decorative (aria-hidden).
// ----------------------------------------------------------------------------

/** A thin sprig of leaves — small editorial accent. */
export function LeafSprig({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 40" className={className} fill="none" aria-hidden>
      <path d="M2 20h116" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.8">
        <path d="M60 20c-6-2-9-7-9-13M60 20c6-2 9-7 9-13M60 20c-6 2-9 7-9 13M60 20c6 2 9 7 9 13" />
      </g>
      <circle cx="60" cy="20" r="2.4" fill="currentColor" />
      <circle cx="38" cy="20" r="1.6" fill="currentColor" opacity="0.6" />
      <circle cx="82" cy="20" r="1.6" fill="currentColor" opacity="0.6" />
    </svg>
  )
}

/** Centered divider: hairline + small leaf sprig. */
export function BotanicalDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 text-sage-400 ${className}`} aria-hidden>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-sage-300 sm:w-24" />
      <LeafSprig className="h-5 w-16 text-sage-500" />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-sage-300 sm:w-24" />
    </div>
  )
}

/**
 * Organic curved section transition (top or bottom edge).
 * Place at the boundary between two background colours.
 */
export function WaveDivider({
  className = '',
  fill = 'fill-cream',
  flip = false,
}: {
  className?: string
  fill?: string
  flip?: boolean
}) {
  return (
    <div className={`pointer-events-none w-full leading-[0] ${className}`} aria-hidden>
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className={`h-10 w-full sm:h-14 ${fill} ${flip ? 'rotate-180' : ''}`}
      >
        <path d="M0 40c180 36 360 36 540 16s360-56 540-44 252 52 360 60v8H0z" />
      </svg>
    </div>
  )
}

export default BotanicalDivider
