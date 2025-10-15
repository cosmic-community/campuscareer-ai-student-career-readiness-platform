import { CareerTip } from '@/types'
import Link from 'next/link'
import { getCategoryColor, getPriorityColor } from '@/lib/utils'
import { ArrowRight, Flag } from 'lucide-react'

interface TipCardProps {
  tip: CareerTip
}

export default function TipCard({ tip }: TipCardProps) {
  // Strip HTML tags for preview
  const getTextPreview = (html?: string): string => {
    if (!html) return ''
    const text = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
    return text.substring(0, 150) + (text.length > 150 ? '...' : '')
  }
  
  return (
    <Link href={`/tips/${tip.slug}`} className="card block hover:shadow-xl transition-shadow h-full">
      {tip.metadata.featured_image && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={`${tip.metadata.featured_image.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
            alt={tip.metadata.tip_title}
            width={400}
            height={200}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-3">
          {tip.metadata.category && (
            <span className={`badge text-xs ${getCategoryColor(tip.metadata.category.key)}`}>
              {tip.metadata.category.value}
            </span>
          )}
          
          {tip.metadata.priority_level && (
            <span className={`badge text-xs ${getPriorityColor(tip.metadata.priority_level.key)}`}>
              <Flag className="w-3 h-3" />
              {tip.metadata.priority_level.value}
            </span>
          )}
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
          {tip.metadata.tip_title}
        </h3>
        
        <p className="text-gray-600 mb-4 line-clamp-3">
          {getTextPreview(tip.metadata.content)}
        </p>
        
        {tip.metadata.target_audience && (
          <p className="text-sm text-gray-500 mb-4">
            For: {tip.metadata.target_audience}
          </p>
        )}
        
        <div className="flex items-center gap-2 text-primary-600 font-medium">
          <span>Read More</span>
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </Link>
  )
}