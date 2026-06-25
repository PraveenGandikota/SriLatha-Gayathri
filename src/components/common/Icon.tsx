// Resolve a Lucide icon by name (icon names are stored as strings in siteData).
import {
  Activity,
  BadgeCheck,
  Eye,
  Facebook,
  FileText,
  Handshake,
  HeartHandshake,
  Instagram,
  Leaf,
  ListChecks,
  MessageCircle,
  Moon,
  ShieldCheck,
  Sparkles,
  Sprout,
  Youtube,
  type LucideIcon,
} from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  Activity,
  BadgeCheck,
  Eye,
  Facebook,
  FileText,
  Handshake,
  HeartHandshake,
  Instagram,
  Leaf,
  ListChecks,
  MessageCircle,
  Moon,
  ShieldCheck,
  Sparkles,
  Sprout,
  Youtube,
}

interface IconProps {
  name: string
  className?: string
  /** When true, hide from assistive tech (decorative). */
  decorative?: boolean
}

export function Icon({ name, className, decorative = true }: IconProps) {
  const Cmp = ICONS[name] ?? Leaf
  return (
    <Cmp
      className={className}
      aria-hidden={decorative || undefined}
      strokeWidth={1.75}
    />
  )
}

export default Icon
