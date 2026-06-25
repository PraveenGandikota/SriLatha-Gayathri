import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

/** Subtle fade/translate wrapper for page content. Respects reduced motion via
 *  Framer Motion's built-in MotionConfig (set in App). */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export default PageTransition
