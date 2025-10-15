// app/students/[slug]/page.tsx
import { safelyFetchOne, safelyFetchObjects } from '@/lib/cosmic'
import { Student, StudentBadge, MockInterview, Resume } from '@/types'
import { notFound } from 'next/navigation'
import ReadinessScore from '@/components/ReadinessScore'
import BadgeDisplay from '@/components/BadgeDisplay'
import InterviewCard from '@/components/InterviewCard'
import { FileText, Briefcase, GraduationCap, Mail, Phone } from 'lucide-react'

interface Props {
  params: Promise<{ slug: string }>
}

export const revalidate = 60

export default async function StudentDetailPage({ params }: Props) {
  const { slug } = await params
  
  const student = await safelyFetchOne<Student>({
    type: 'students',
    slug,
    props: ['id', 'title', 'slug', 'metadata'],
    depth: 0,
  })
  
  if (!student) {
    notFound()
  }
  
  // Fetch student badges
  const studentBadges = await safelyFetchObjects<StudentBadge>({
    type: 'student-badges',
    query: { 'metadata.student': student.id },
    props: ['id', 'title', 'slug', 'metadata'],
    depth: 1,
  })
  
  // Fetch student interviews
  const interviews = await safelyFetchObjects<MockInterview>({
    type: 'mock-interviews',
    query: { 'metadata.student': student.id },
    props: ['id', 'title', 'slug', 'metadata'],
    depth: 0,
  })
  
  // Fetch student resume
  const resumes = await safelyFetchObjects<Resume>({
    type: 'resumes',
    query: { 'metadata.student': student.id },
    props: ['id', 'title', 'slug', 'metadata'],
    depth: 0,
  })
  
  const latestResume = resumes && resumes.length > 0 ? resumes[0] : null
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header Section */}
      <div className="bg-gradient-to-br from-primary-600 to-secondary-600 rounded-2xl p-8 mb-8 text-white">
        <div className="flex items-start gap-8">
          {student.metadata.profile_photo && (
            <img
              src={`${student.metadata.profile_photo.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
              alt={student.metadata.full_name}
              width={150}
              height={150}
              className="rounded-full border-4 border-white shadow-lg"
            />
          )}
          
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-4">{student.metadata.full_name}</h1>
            
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5" />
                <span>{student.metadata.college}</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                <span>{student.metadata.major}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                <span>{student.metadata.email}</span>
              </div>
              {student.metadata.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  <span>{student.metadata.phone}</span>
                </div>
              )}
            </div>
            
            <div className="flex gap-4 items-center">
              <div className="bg-white/20 rounded-lg px-4 py-2">
                <span className="text-sm">Graduation: </span>
                <span className="font-bold">{student.metadata.graduation_year}</span>
              </div>
              {student.metadata.gpa && (
                <div className="bg-white/20 rounded-lg px-4 py-2">
                  <span className="text-sm">GPA: </span>
                  <span className="font-bold">{student.metadata.gpa}</span>
                </div>
              )}
              <div className="bg-white/20 rounded-lg px-4 py-2">
                <span className="text-sm">Points: </span>
                <span className="font-bold">{student.metadata.total_points || 0}</span>
              </div>
            </div>
          </div>
          
          <ReadinessScore score={student.metadata.readiness_score} />
        </div>
      </div>
      
      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Profile Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Skills Section */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Skills</h2>
            
            {student.metadata.technical_skills && (
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Technical Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {student.metadata.technical_skills.split(',').map((skill, index) => (
                    <span key={index} className="badge bg-primary-100 text-primary-700">
                      {skill.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {student.metadata.soft_skills && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Soft Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {student.metadata.soft_skills.split(',').map((skill, index) => (
                    <span key={index} className="badge bg-secondary-100 text-secondary-700">
                      {skill.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {/* Projects Section */}
          {student.metadata.projects && student.metadata.projects.length > 0 && (
            <div className="card p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Projects</h2>
              <div className="space-y-4">
                {student.metadata.projects.map((project, index) => (
                  <div key={index} className="border-l-4 border-primary-500 pl-4">
                    <h3 className="text-lg font-semibold text-gray-900">{project.title}</h3>
                    <p className="text-gray-600 mb-2">{project.description}</p>
                    <p className="text-sm text-gray-500">
                      <span className="font-medium">Technologies:</span> {project.technologies}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Work Experience Section */}
          {student.metadata.work_experience && student.metadata.work_experience.length > 0 && (
            <div className="card p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Work Experience</h2>
              <div className="space-y-4">
                {student.metadata.work_experience.map((experience, index) => (
                  <div key={index} className="border-l-4 border-secondary-500 pl-4">
                    <h3 className="text-lg font-semibold text-gray-900">{experience.role}</h3>
                    <p className="text-gray-700 font-medium">{experience.company}</p>
                    <p className="text-sm text-gray-500 mb-2">{experience.duration}</p>
                    <p className="text-gray-600">{experience.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Mock Interviews Section */}
          {interviews && interviews.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Mock Interviews</h2>
              <div className="space-y-4">
                {interviews.map((interview) => (
                  <InterviewCard key={interview.id} interview={interview} />
                ))}
              </div>
            </div>
          )}
        </div>
        
        {/* Right Column - Sidebar */}
        <div className="space-y-8">
          {/* Resume Status */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-6 h-6 text-primary-600" />
              <h2 className="text-xl font-bold text-gray-900">Resume Status</h2>
            </div>
            
            <div className="space-y-3">
              <div>
                <span className="text-sm text-gray-600">Status:</span>
                <div className="mt-1">
                  {student.metadata.resume_status?.value && (
                    <span className={`badge ${
                      student.metadata.resume_status.value === 'Completed' 
                        ? 'bg-success text-white' 
                        : student.metadata.resume_status.value === 'In Progress'
                        ? 'bg-warning text-white'
                        : 'bg-gray-400 text-white'
                    }`}>
                      {student.metadata.resume_status.value}
                    </span>
                  )}
                  {!student.metadata.resume_status?.value && (
                    <span className="badge bg-gray-400 text-white">Not Started</span>
                  )}
                </div>
              </div>
              
              {latestResume && latestResume.metadata.completeness_score !== undefined && (
                <div>
                  <span className="text-sm text-gray-600">Completeness:</span>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full"
                        style={{ width: `${latestResume.metadata.completeness_score}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-900">
                      {latestResume.metadata.completeness_score}%
                    </span>
                  </div>
                </div>
              )}
              
              {latestResume && latestResume.metadata.ai_suggestions && (
                <div className="mt-3 p-3 bg-primary-50 rounded-lg">
                  <p className="text-sm text-gray-700">{latestResume.metadata.ai_suggestions}</p>
                </div>
              )}
            </div>
          </div>
          
          {/* Badges Section */}
          {studentBadges && studentBadges.length > 0 && (
            <div className="card p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Earned Badges</h2>
              <div className="space-y-3">
                {studentBadges.map((studentBadge) => {
                  const badge = studentBadge.metadata.badge;
                  if (!badge) return null;
                  
                  return (
                    <BadgeDisplay key={studentBadge.id} badge={badge} />
                  );
                })}
              </div>
            </div>
          )}
          
          {/* Interview Statistics */}
          {interviews && interviews.length > 0 && (
            <div className="card p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Interview Stats</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Interviews:</span>
                  <span className="text-2xl font-bold text-primary-600">{interviews.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Average Score:</span>
                  <span className="text-2xl font-bold text-secondary-600">
                    {Math.round(
                      interviews.reduce((sum, interview) => 
                        sum + (interview.metadata.performance_score || 0), 0
                      ) / interviews.length
                    )}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}