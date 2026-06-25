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
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'
  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment} ${className}`}>
      {eyebrow && (
        <span className="eyebrow">
          <span className="h-px w-6 bg-turmeric-500" aria-hidden />
          {eyebrow}
        </span>
      )}
      <Tag className="text-3xl font-semibold leading-tight sm:text-4xl">{title}</Tag>
      {description && <p className="text-base leading-relaxed text-charcoal-muted">{description}</p>}
    </div>
  )
}

export default SectionHeading
