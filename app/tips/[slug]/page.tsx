// app/tips/[slug]/page.tsx
import { safelyFetchOne } from '@/lib/cosmic'
import { CareerTip } from '@/types'
import { notFound } from 'next/navigation'
import { formatDate, getCategoryColor, getPriorityColor } from '@/lib/utils'
import { ArrowLeft, Calendar, Users, Flag } from 'lucide-react'
import Link from 'next/link'

interface Props {
  params: Promise<{ slug: string }>
}

export const revalidate = 60

export default async function TipDetailPage({ params }: Props) {
  const { slug } = await params
  
  const tip = await safelyFetchOne<CareerTip>({
    type: 'career-tips',
    slug,
    props: ['id', 'title', 'slug', 'metadata', 'created_at'],
    depth: 0,
  })
  
  if (!tip) {
    notFound()
  }
  
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/tips" className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-8">
        <ArrowLeft className="w-4 h-4" />
        Back to Career Tips
      </Link>
      
      {tip.metadata.featured_image && (
        <div className="mb-8 rounded-2xl overflow-hidden">
          <img
            src={`${tip.metadata.featured_image.imgix_url}?w=1200&h=500&fit=crop&auto=format,compress`}
            alt={tip.metadata.tip_title}
            width={1200}
            height={500}
            className="w-full"
          />
        </div>
      )}
      
      <div className="card p-8">
        <div className="flex flex-wrap gap-2 mb-4">
          {tip.metadata.category && (
            <span className={`badge ${getCategoryColor(tip.metadata.category.key)}`}>
              {tip.metadata.category.value}
            </span>
          )}
          
          {tip.metadata.priority_level && (
            <span className={`badge ${getPriorityColor(tip.metadata.priority_level.key)}`}>
              <Flag className="w-3 h-3" />
              {tip.metadata.priority_level.value} Priority
            </span>
          )}
        </div>
        
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          {tip.metadata.tip_title}
        </h1>
        
        <div className="flex flex-wrap gap-6 mb-8 text-gray-600">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            <span>{formatDate(tip.created_at)}</span>
          </div>
          
          {tip.metadata.target_audience && (
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>{tip.metadata.target_audience}</span>
            </div>
          )}
        </div>
        
        {tip.metadata.content && (
          <div 
            className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-primary-600 hover:prose-a:text-primary-700 prose-strong:text-gray-900 prose-ul:text-gray-700 prose-ol:text-gray-700"
            dangerouslySetInnerHTML={{ __html: tip.metadata.content }}
          />
        )}
      </div>
      
      <div className="mt-8 text-center">
        <Link href="/tips" className="btn btn-outline">
          Explore More Tips
        </Link>
      </div>
    </div>
  )
}