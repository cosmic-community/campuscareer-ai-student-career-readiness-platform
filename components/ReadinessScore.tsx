import { formatReadinessScore, getReadinessColor, getReadinessLevel } from '@/lib/utils'

interface ReadinessScoreProps {
  score?: number
}

export default function ReadinessScore({ score }: ReadinessScoreProps) {
  const normalizedScore = score !== undefined && score !== null ? Math.min(100, Math.max(0, score)) : 0
  const circumference = 2 * Math.PI * 45
  const strokeDashoffset = circumference - (normalizedScore / 100) * circumference
  
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32">
        <svg className="w-32 h-32 transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r="45"
            stroke="rgba(255, 255, 255, 0.2)"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="64"
            cy="64"
            r="45"
            stroke="white"
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-3xl font-bold text-white">
              {formatReadinessScore(score)}
            </div>
            <div className="text-xs text-white/80">Score</div>
          </div>
        </div>
      </div>
      
      <div className="mt-3 text-center">
        <div className="text-sm text-white/80">Career Readiness</div>
        <div className="text-white font-medium">{getReadinessLevel(score)}</div>
      </div>
    </div>
  )
}