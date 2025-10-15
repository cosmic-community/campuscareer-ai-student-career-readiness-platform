import { MockInterview } from '@/types'
import { formatDate } from '@/lib/utils'
import { MessageSquare, Clock, TrendingUp } from 'lucide-react'

interface InterviewCardProps {
  interview: MockInterview
}

export default function InterviewCard({ interview }: InterviewCardProps) {
  const interviewType = interview.metadata.interview_type?.value || 'Interview'
  const performanceScore = interview.metadata.performance_score
  
  const getScoreColor = (score?: number) => {
    if (score === undefined || score === null) return 'text-gray-400'
    if (score >= 80) return 'text-success'
    if (score >= 60) return 'text-primary-500'
    if (score >= 40) return 'text-warning'
    return 'text-danger'
  }
  
  return (
    <div className="card p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-primary-600" />
          <h3 className="text-lg font-bold text-gray-900">{interviewType}</h3>
        </div>
        
        {performanceScore !== undefined && performanceScore !== null && (
          <div className="flex items-center gap-2">
            <TrendingUp className={`w-5 h-5 ${getScoreColor(performanceScore)}`} />
            <span className={`text-xl font-bold ${getScoreColor(performanceScore)}`}>
              {Math.round(performanceScore)}
            </span>
          </div>
        )}
      </div>
      
      <div className="space-y-2 mb-4 text-sm text-gray-600">
        {interview.metadata.completed_date && (
          <div className="flex items-center gap-2">
            <span>Completed: {formatDate(interview.metadata.completed_date)}</span>
          </div>
        )}
        
        {interview.metadata.duration !== undefined && interview.metadata.duration !== null && (
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>{interview.metadata.duration} minutes</span>
          </div>
        )}
      </div>
      
      {interview.metadata.ai_feedback && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2 text-sm">AI Feedback</h4>
          <div 
            className="text-sm text-gray-700 prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: interview.metadata.ai_feedback }}
          />
        </div>
      )}
      
      {interview.metadata.questions_responses && interview.metadata.questions_responses.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <h4 className="font-semibold text-gray-900 mb-2 text-sm">
            Questions: {interview.metadata.questions_responses.length}
          </h4>
        </div>
      )}
    </div>
  )
}