import { Student } from '@/types'
import Link from 'next/link'
import { formatReadinessScore, getReadinessColor, getReadinessLevel } from '@/lib/utils'
import { GraduationCap, TrendingUp } from 'lucide-react'

interface StudentCardProps {
  student: Student
}

export default function StudentCard({ student }: StudentCardProps) {
  const resumeStatus = student.metadata.resume_status?.value || 'Not Started'
  const readinessScore = student.metadata.readiness_score
  
  return (
    <Link href={`/students/${student.slug}`} className="card block hover:shadow-xl transition-shadow">
      <div className="p-6">
        <div className="flex items-start gap-4 mb-4">
          {student.metadata.profile_photo && (
            <img
              src={`${student.metadata.profile_photo.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
              alt={student.metadata.full_name}
              width={80}
              height={80}
              className="rounded-full"
            />
          )}
          
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-gray-900 mb-1 truncate">
              {student.metadata.full_name}
            </h3>
            <div className="flex items-center gap-2 text-gray-600 mb-2">
              <GraduationCap className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm truncate">{student.metadata.college}</span>
            </div>
            <p className="text-sm text-gray-600 truncate">{student.metadata.major}</p>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Resume Status:</span>
            <span className={`badge text-xs ${
              resumeStatus === 'Completed' 
                ? 'bg-success text-white' 
                : resumeStatus === 'In Progress'
                ? 'bg-warning text-white'
                : 'bg-gray-400 text-white'
            }`}>
              {resumeStatus}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Readiness Score:</span>
            <span className={`text-lg font-bold ${getReadinessColor(readinessScore)}`}>
              {formatReadinessScore(readinessScore)}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Level:</span>
            <div className="flex items-center gap-1">
              <TrendingUp className={`w-4 h-4 ${getReadinessColor(readinessScore)}`} />
              <span className="text-sm font-medium text-gray-900">
                {getReadinessLevel(readinessScore)}
              </span>
            </div>
          </div>
          
          <div className="pt-3 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Total Points:</span>
              <span className="text-lg font-bold text-primary-600">
                {student.metadata.total_points || 0}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}