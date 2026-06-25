import { Sparkles } from 'lucide-react'
import { siteData } from '@/data/siteData'

export function AnnouncementBar() {
  if (!siteData.announcement.enabled) return null
  return (
    <div className="bg-forest-800 text-cream">
      <div className="container-site flex items-center justify-center gap-2 py-2 text-center text-xs sm:text-sm">
        <Sparkles className="hidden h-3.5 w-3.5 shrink-0 text-turmeric-300 sm:block" aria-hidden />
        <p className="font-medium">{siteData.announcement.message}</p>
      </div>
    </div>
  )
}

export default AnnouncementBar
