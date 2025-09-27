import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Impact Tracker - Mikkel Hvedegaard',
  description: 'AI-powered app that helps freelancers identify which daily activities create real impact. Built with Next.js and OpenAI.',
};

export default function ImpactTrackerPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm font-medium">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Live Product
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Impact Tracker
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              AI-powered app that helps freelancers identify which daily activities create real impact. 
              Currently in beta with real users providing feedback.
            </p>
            <div className="flex justify-center">
              <a 
                href="https://impact-tracker-xi.vercel.app" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors"
              >
                Visit Live App →
              </a>
            </div>
          </div>
          
          {/* Screenshot */}
          <div className="relative w-full h-64 md:h-96 rounded-lg shadow-xl overflow-hidden">
            <Image 
              src="/images/projects/impact-tracker/screenshot.png"
              alt="Impact Tracker application dashboard showing work tracking and AI insights"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1000px"
              style={{ objectFit: 'cover' }}
              className="rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="md:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">The Problem</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                As a freelancer, I struggled to understand which daily activities actually moved the needle. 
                I'd spend hours on tasks that felt productive but didn't translate to real business impact. 
                I needed a way to track activities and see which ones correlated with meaningful outcomes.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">The Solution</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                Impact Tracker uses AI to analyze your daily activities and identify patterns that lead to real impact. 
                You log what you do each day, define what "impact" means for your work, and the AI finds correlations 
                between your activities and outcomes.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Key Features</h3>
              <ul className="space-y-3 text-gray-700 dark:text-gray-300 mb-6">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Activity Logging:</strong> Simple interface to log daily activities and time spent</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Impact Definition:</strong> Define what success looks like for your work</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>AI Analysis:</strong> GPT-powered insights that identify high-impact activities</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Pattern Recognition:</strong> Spot trends and correlations over time</span>
                </li>
              </ul>

              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">The Process</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                I started by building this for myself - I needed to understand which activities in my day actually 
                contributed to meaningful progress. The first version was a simple logging system, but I quickly 
                realized the power was in the analysis, not just the data collection.
              </p>
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                After seeing promising results in my own productivity, I decided to build it as a proper web app 
                and share it with other freelancers. The current version is in beta with several users providing 
                feedback on the AI insights and user experience.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">What I Learned</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                This project taught me a lot about building with AI APIs, especially around prompt engineering 
                and managing API costs. I also learned about the importance of user feedback loops when building 
                productivity tools - what works for me doesn't necessarily work for everyone.
              </p>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Tech Stack</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-700 dark:text-gray-300">Next.js 14</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-700 dark:text-gray-300">OpenAI GPT-4</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-700 dark:text-gray-300">Supabase</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-700 dark:text-gray-300">TailwindCSS</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-700 dark:text-gray-300">Vercel</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Project Status</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Live</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Currently in beta testing with real users
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Active Development</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Regular updates based on user feedback
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Links</h3>
                <div className="space-y-3">
                  <a 
                    href="https://impact-tracker-xi.vercel.app" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Live Application →
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Back to Projects */}
          <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
            <Link 
              href="/projects" 
              className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to all projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}