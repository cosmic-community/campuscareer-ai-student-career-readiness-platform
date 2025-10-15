import { safelyFetchObjects } from '@/lib/cosmic'
import { Student } from '@/types'
import StudentCard from '@/components/StudentCard'

export const revalidate = 60

export default async function StudentsPage() {
  const students = await safelyFetchObjects<Student>({
    type: 'students',
    props: ['id', 'title', 'slug', 'metadata'],
    depth: 0,
  })
  
  if (!students || students.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Student Dashboard</h1>
          <p className="text-xl text-gray-600 mb-8">No students found</p>
        </div>
      </div>
    )
  }
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Student Dashboard</h1>
        <p className="text-xl text-gray-600">
          Track student progress, achievements, and career readiness
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {students.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </div>
  )
}