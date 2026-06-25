interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  /** Heading level for correct document outline. */
  as?: 'h2' | 'h3'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as: Tag = 'h2',
  className = '',
}: SectionHeadingProps) {
  const center = align === 'center'
  const alignment = center ? 'items-center text-center mx-auto' : 'items-start text-left'
  return (
    <div className={`flex max-w-2xl flex-col gap-3.5 ${alignment} ${className}`}>
      {eyebrow && (
        <span className="eyebrow">
          <span className="h-px w-6 bg-turmeric-500" aria-hidden />
          {eyebrow}
          {center && <span className="h-px w-6 bg-turmeric-500" aria-hidden />}
        </span>
      )}
      <Tag className="text-display-sm font-semibold text-forest-900">{title}</Tag>
      {description && (
        <p className="text-pretty text-base leading-relaxed text-charcoal-muted sm:text-[1.05rem]">
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
