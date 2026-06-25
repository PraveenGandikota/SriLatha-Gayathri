import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { X, Phone } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { siteData } from '@/data/siteData'
import { Logo } from '@/components/common/Logo'
import { WhatsAppButton } from '@/components/common/WhatsAppButton'
import { generalWhatsAppUrl } from '@/utils/whatsapp'

interface MobileNavProps {
  open: boolean
  onClose: () => void
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  // Close on Escape; lock body scroll; move focus into the panel.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            className="absolute inset-0 bg-forest-950/50 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute right-0 top-0 flex h-full w-[84%] max-w-sm flex-col bg-cream shadow-lift outline-none"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.25, ease: 'easeOut' }}
          >
            <div className="flex items-center justify-between border-b border-beige/70 px-5 py-4">
              <Logo />
              <button
                type="button"
                onClick={onClose}
                className="grid h-10 w-10 place-items-center rounded-full text-forest-700 hover:bg-forest-50"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Mobile">
              <ul className="flex flex-col gap-1">
                {siteData.nav.map((link) => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-forest-700 text-cream'
                            : 'text-charcoal hover:bg-forest-50 hover:text-forest-700'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-3 border-t border-beige/70 px-5 py-5">
              <WhatsAppButton url={generalWhatsAppUrl()} label="Chat on WhatsApp" className="w-full" />
              <a
                href={`tel:${siteData.business.phoneDial}`}
                className="btn-outline w-full"
                onClick={onClose}
              >
                <Phone className="h-4 w-4" aria-hidden />
                {siteData.business.phoneDisplay}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default MobileNav
