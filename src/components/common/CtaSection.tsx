import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { WhatsAppButton } from './WhatsAppButton'
import { LeafSprig } from './Botanical'
import { generalWhatsAppUrl } from '@/utils/whatsapp'

interface CtaSectionProps {
  title?: string
  description?: string
  className?: string
}

/** Reusable final call-to-action band shown near the bottom of most pages. */
export function CtaSection({
  title = 'Need help choosing the right product?',
  description = 'Tell us what kind of wellness support you’re looking for and we’ll guide you personally — over WhatsApp or through our contact form.',
  className = '',
}: CtaSectionProps) {
  return (
    <section className={`container-site py-14 sm:py-20 ${className}`}>
      <div className="relative overflow-hidden rounded-5xl bg-leaf-grad px-6 py-14 text-center shadow-lift sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-grain bg-grain opacity-25" aria-hidden />
        <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-12 -left-6 h-44 w-44 rounded-full bg-turmeric-300/20 blur-2xl" aria-hidden />
        <div className="relative mx-auto max-w-2xl">
          <LeafSprig className="mx-auto h-6 w-24 text-sage-300/80" />
          <h2 className="mt-5 text-display-sm font-semibold text-cream">{title}</h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-sage-100">{description}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <WhatsAppButton url={generalWhatsAppUrl()} label="Chat on WhatsApp" />
            <Link to="/contact" className="btn bg-cream text-forest-800 hover:bg-white">
              Send an enquiry
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CtaSection
