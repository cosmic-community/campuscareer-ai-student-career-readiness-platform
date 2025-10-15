import { Badge } from '@/types'
import { Award } from 'lucide-react'

interface BadgeDisplayProps {
  badge: Badge
}

export default function BadgeDisplay({ badge }: BadgeDisplayProps) {
  const badgeColor = badge.metadata.badge_color || '#7C3AED'
  
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:border-primary-300 transition-colors">
      <div 
        className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: `${badgeColor}20` }}
      >
        {badge.metadata.badge_icon ? (
          <img
            src={`${badge.metadata.badge_icon.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
            alt={badge.metadata.badge_name}
            width={32}
            height={32}
            className="rounded-full"
          />
        ) : (
          <Award className="w-6 h-6" style={{ color: badgeColor }} />
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-900 text-sm truncate">
          {badge.metadata.badge_name}
        </h4>
        {badge.metadata.description && (
          <p className="text-xs text-gray-600 truncate">{badge.metadata.description}</p>
        )}
        {badge.metadata.points_value !== undefined && (
          <p className="text-xs text-primary-600 font-medium mt-1">
            +{badge.metadata.points_value} points
          </p>
        )}
      </div>
    </div>
  )
}