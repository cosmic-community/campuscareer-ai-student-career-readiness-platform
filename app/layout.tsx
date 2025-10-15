import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Link from 'next/link'
import CosmicBadge from '@/components/CosmicBadge'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CampusCareer AI - Student Career Readiness Platform',
  description: 'AI-powered career preparation platform for college students featuring resume creation, mock interviews, gamification, and performance analytics.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string;
  
  return (
    <html lang="en">
      <head>
        <script src="/dashboard-console-capture.js"></script>
      </head>
      <body className={inter.className}>
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <Link href="/" className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">CC</span>
                </div>
                <span className="text-xl font-bold text-gray-900">CampusCareer AI</span>
              </Link>
              
              <div className="flex items-center gap-8">
                <Link href="/" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                  Home
                </Link>
                <Link href="/students" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                  Students
                </Link>
                <Link href="/tips" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                  Career Tips
                </Link>
              </div>
            </div>
          </div>
        </nav>
        
        <main className="min-h-screen">
          {children}
        </main>
        
        <footer className="bg-gray-900 text-white py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xl">CC</span>
                  </div>
                  <span className="text-xl font-bold">CampusCareer AI</span>
                </div>
                <p className="text-gray-400">
                  Empowering students to achieve career success through AI-powered tools and personalized guidance.
                </p>
              </div>
              
              <div>
                <h3 className="font-bold text-lg mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  <li>
                    <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/students" className="text-gray-400 hover:text-white transition-colors">
                      Students
                    </Link>
                  </li>
                  <li>
                    <Link href="/tips" className="text-gray-400 hover:text-white transition-colors">
                      Career Tips
                    </Link>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-bold text-lg mb-4">Features</h3>
                <ul className="space-y-2 text-gray-400">
                  <li>AI Resume Creator</li>
                  <li>Mock Interviews</li>
                  <li>Performance Analytics</li>
                  <li>Badge System</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
              <p>&copy; 2025 CampusCareer AI. All rights reserved.</p>
            </div>
          </div>
        </footer>
        
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}