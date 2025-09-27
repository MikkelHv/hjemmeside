import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="min-h-[60vh] flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
              Mikkel
            </h1>
            <div className="text-lg md:text-xl text-gray-600 dark:text-gray-400 font-mono">
              Builder • Maker • Student
            </div>
          </div>
          
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            I build things. From AI-powered web apps to fermentation experiments. 
            Everything here is made from scratch, one project at a time.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/projects" className="px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium rounded-md hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
              See My Work
            </Link>
            <Link href="/about" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
              About me →
            </Link>
          </div>
        </div>
      </section>



      {/* Recent Work */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900" id="projects">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Recent Work</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A few things I've been building lately. Each one teaches me something new.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Impact Tracker */}
            <Link href="/projects/impact-tracker" className="group block">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700">
                <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-600 p-6 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-4xl mb-2">📊</div>
                    <div className="font-semibold">Impact Tracker</div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">Live Product</span>
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    AI-Powered Activity Tracker
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Helps freelancers see which daily efforts actually drive results. Built with Next.js and OpenAI.
                  </p>
                </div>
              </div>
            </Link>

            {/* Auction System */}
            <Link href="/projects/auction-system" className="group block">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700">
                <div className="h-48 bg-gradient-to-br from-purple-500 to-purple-600 p-6 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-4xl mb-2">🔨</div>
                    <div className="font-semibold">Auction System</div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">Completed</span>
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    Microservice Architecture
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Full-stack auction platform with real-time bidding, built with Java Spring Boot and Docker.
                  </p>
                </div>
              </div>
            </Link>

            {/* Kombucha */}
            <Link href="/projects/kombucha" className="group block">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700">
                <div className="h-48 bg-gradient-to-br from-green-500 to-green-600 p-6 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-4xl mb-2">🧪</div>
                    <div className="font-semibold">Kombucha Lab</div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">Active</span>
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                    Fermentation Experiments
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Growing SCOBYs, testing flavor combinations, documenting the brewing process.
                  </p>
                </div>
              </div>
            </Link>
          </div>

          <div className="text-center">
            <Link 
              href="/projects" 
              className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors font-medium"
            >
              View all projects 
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Simple Contact */}
      <section className="py-20 bg-white dark:bg-gray-800" id="contact-section">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">Let's Connect</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Got questions about a project? Want to collaborate? I'm always up for talking about building things.
          </p>
          
          <a 
            href="https://www.linkedin.com/in/mikkel-hvedegaard-205512178" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium rounded-md hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            Connect on LinkedIn
          </a>
        </div>
      </section>
    </div>
  );
}
