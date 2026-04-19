import Dashboard from '@/components/Dashboard';
import { DashboardStats } from '@/lib/types';

export const metadata = {
  title: 'Recruiter Dashboard - Finjobsly',
  description: 'Manage your job postings and applications',
};

const mockStats: DashboardStats = {
  totalJobs: 24,
  activeJobs: 18,
  totalApplications: 156,
  pendingApplications: 23,
  interviews: 12,
  offers: 4,
  views: 3420,
  matchRate: 87,
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-fintech-dark">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-fintech-dark/95 backdrop-blur-sm border-b border-fintech-border">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-8">
              <a href="/" className="flex items-center gap-2">
                <div className="w-10 h-10 bg-accent-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-xl font-bold text-white">Finjobsly</span>
              </a>

              <div className="hidden md:flex items-center gap-6">
                {['Dashboard', 'Jobs', 'AI Agent'].map((item) => (
                  <a
                    key={item}
                    href={item === 'Jobs' ? '/jobs' : `/${item.toLowerCase()}`}
                    className={`text-gray-300 hover:text-white transition-colors font-medium ${
                      item === 'Dashboard' ? 'text-white' : ''
                    }`}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-300 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                R
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Recruiter Dashboard</h1>
            <p className="text-gray-400 mt-1">Welcome back! Here's your hiring overview.</p>
          </div>
          <div className="flex items-center gap-3">
            <select className="bg-fintech-card border border-fintech-border rounded-lg px-4 py-2 text-white">
              <option>All Time</option>
              <option>Last 30 Days</option>
              <option>Last 7 Days</option>
            </select>
            <button className="btn-primary flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Post New Job
            </button>
          </div>
        </div>

        <Dashboard stats={mockStats} />
      </main>
    </div>
  );
}