import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

/** Appears after scrolling down; returns the user to the top of the page. */
export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
      }}
      className="fixed bottom-24 right-5 z-30 grid h-11 w-11 place-items-center rounded-full border border-beige bg-cream text-forest-700 shadow-lift transition-transform hover:scale-105 active:scale-95"
      aria-label="Scroll to top"
    >
      <ArrowUp className="h-5 w-5" aria-hidden />
    </button>
  )
}

export default ScrollToTopButton
