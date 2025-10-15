import { safelyFetchObjects } from '@/lib/cosmic'
import { CareerTip } from '@/types'
import TipCard from '@/components/TipCard'
import { BookOpen } from 'lucide-react'

export const revalidate = 60

export default async function TipsPage() {
  const tips = await safelyFetchObjects<CareerTip>({
    type: 'career-tips',
    props: ['id', 'title', 'slug', 'metadata'],
    depth: 0,
  })
  
  // Group tips by category
  const tipsByCategory: Record<string, CareerTip[]> = {}
  
  if (tips && tips.length > 0) {
    tips.forEach(tip => {
      const categoryKey = tip.metadata.category?.key || 'other'
      if (!tipsByCategory[categoryKey]) {
        tipsByCategory[categoryKey] = []
      }
      tipsByCategory[categoryKey].push(tip)
    })
  }
  
  const categoryOrder = ['resume', 'interview', 'networking', 'skills', 'other']
  const categoryLabels: Record<string, string> = {
    resume: 'Resume Writing',
    interview: 'Interview Prep',
    networking: 'Networking',
    skills: 'Skill Development',
    other: 'Other',
  }
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <BookOpen className="w-10 h-10 text-primary-600" />
          <h1 className="text-4xl font-bold text-gray-900">Career Tips</h1>
        </div>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Expert guidance on resume writing, interview preparation, networking, and skill development to help you succeed in your career journey.
        </p>
      </div>
      
      {(!tips || tips.length === 0) && (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600">No career tips available at this time.</p>
        </div>
      )}
      
      {tips && tips.length > 0 && (
        <div className="space-y-12">
          {categoryOrder
            .filter(categoryKey => {
              const tipsInCategory = tipsByCategory[categoryKey];
              return tipsInCategory && tipsInCategory.length > 0;
            })
            .map((categoryKey) => {
              const tipsInCategory = tipsByCategory[categoryKey];
              
              if (!tipsInCategory) {
                return null;
              }
              
              return (
                <div key={categoryKey}>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    {categoryLabels[categoryKey]}
                  </h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tipsInCategory.map((tip) => (
                      <TipCard key={tip.id} tip={tip} />
                    ))}
                  </div>
                </div>
              );
            })}
        </div>
      )}
    </div>
  )
}