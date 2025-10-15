import Link from 'next/link'
import { GraduationCap, FileText, MessageSquare, Trophy, Target, TrendingUp } from 'lucide-react'

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold mb-6">
              Your Path to Career Success Starts Here
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              CampusCareer AI helps college students prepare for internships and placements through AI-powered resume creation, mock interviews, and personalized career guidance.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/students" className="btn btn-secondary">
                View Student Dashboard
              </Link>
              <Link href="/tips" className="btn bg-white text-primary-600 hover:bg-primary-50">
                Explore Career Tips
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Career Readiness
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our comprehensive platform combines AI technology with proven career development strategies.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card p-8">
              <div className="w-14 h-14 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">AI Resume Creator</h3>
              <p className="text-gray-600">
                Generate professional resumes with AI assistance. Get real-time feedback and optimization suggestions to make your resume stand out.
              </p>
            </div>
            
            <div className="card p-8">
              <div className="w-14 h-14 bg-secondary-100 rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="w-8 h-8 text-secondary-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Mock Interviews</h3>
              <p className="text-gray-600">
                Practice behavioral and technical interviews with AI-powered feedback. Build confidence and improve your interview skills.
              </p>
            </div>
            
            <div className="card p-8">
              <div className="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Trophy className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Gamification & Badges</h3>
              <p className="text-gray-600">
                Earn badges and points as you progress. Stay motivated with achievement tracking and friendly competition.
              </p>
            </div>
            
            <div className="card p-8">
              <div className="w-14 h-14 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Performance Analytics</h3>
              <p className="text-gray-600">
                Track your career readiness score and identify areas for improvement with detailed analytics and insights.
              </p>
            </div>
            
            <div className="card p-8">
              <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <GraduationCap className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Career Tips Library</h3>
              <p className="text-gray-600">
                Access curated professional development content covering resume writing, interview prep, networking, and skill development.
              </p>
            </div>
            
            <div className="card p-8">
              <div className="w-14 h-14 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Personalized Dashboard</h3>
              <p className="text-gray-600">
                View your complete career preparation journey in one place. Track progress, achievements, and next steps.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* How It Works */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Four simple steps to career readiness success
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Create Profile</h3>
              <p className="text-gray-600">
                Set up your student profile with education, skills, and experience
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Generate Resume</h3>
              <p className="text-gray-600">
                Use AI to create a professional resume and get optimization tips
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Practice Interviews</h3>
              <p className="text-gray-600">
                Take mock interviews and receive detailed AI-powered feedback
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Track Progress</h3>
              <p className="text-gray-600">
                Monitor your readiness score and earn badges for achievements
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-secondary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Your Career Journey?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of students who are preparing for career success with CampusCareer AI
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/students" className="btn bg-white text-primary-600 hover:bg-primary-50">
              View Student Dashboard
            </Link>
            <Link href="/tips" className="btn btn-outline border-white text-white hover:bg-white/10">
              Browse Career Tips
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}