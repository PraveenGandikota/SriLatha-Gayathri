import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Scroll to the top of the page whenever the route pathname changes.
 * Respects users who prefer reduced motion by jumping instantly.
 */
export function useScrollToTop(): void {
  const { pathname } = useLocation()

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, left: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
  }, [pathname])
}
