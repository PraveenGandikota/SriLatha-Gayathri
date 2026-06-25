// ----------------------------------------------------------------------------
// Image with graceful fallback. On load error it renders a tasteful branded
// placeholder (gradient + leaf mark) instead of a broken-image icon. Uses an
// aspect-ratio wrapper to prevent layout shift and native lazy-loading.
// ----------------------------------------------------------------------------

import { useState } from 'react'
import { Leaf } from 'lucide-react'

interface ImageWithFallbackProps {
  src: string
  alt: string
  className?: string
  /** Tailwind aspect-ratio class for the wrapper, e.g. "aspect-[4/3]". */
  aspect?: string
  /** Loading strategy. Defaults to lazy. Use "eager" for above-the-fold images. */
  loading?: 'lazy' | 'eager'
  /** Hint for fetch priority on critical hero images. */
  priority?: boolean
  /** Extra classes on the wrapper element. */
  wrapperClassName?: string
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  aspect = 'aspect-[4/3]',
  loading = 'lazy',
  priority = false,
  wrapperClassName = '',
}: ImageWithFallbackProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading')

  return (
    <div className={`relative overflow-hidden bg-sand ${aspect} ${wrapperClassName}`}>
      {/* Soft skeleton while loading */}
      {status === 'loading' && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-sand to-beige" />
      )}

      {status === 'error' ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-leaf-grad text-cream/90">
          <Leaf className="h-8 w-8" aria-hidden strokeWidth={1.5} />
          <span className="px-4 text-center text-xs font-medium">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : loading}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      )}
    </div>
  )
}

export default ImageWithFallback
