import { Job } from '@/lib/types';
import JobCard from '@/components/JobCard';
import { Briefcase, Filter, Search, SlidersHorizontal, X } from 'lucide-react';

export const metadata = {
  title: 'Find Fintech Jobs - Finjobsly',
  description: 'Search and apply for fintech jobs at top companies',
};

const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Backend Engineer',
    company: 'Stripe',
    location: 'San Francisco, CA',
    type: 'full-time',
    salary: { min: 180000, max: 240000, currency: '$' },
    description: 'Join our team to build the infrastructure that powers millions of transactions.',
    requirements: ['5+ years Python', 'Distributed systems', 'PostgreSQL', 'Redis'],
    benefits: ['Health insurance', '401k matching', 'Unlimited PTO', 'Remote options'],
    skills: ['Python', 'Go', 'Kubernetes', 'AWS', 'PostgreSQL', 'gRPC'],
    experience: 'senior',
    remote: true,
    status: 'active',
    applications: 47,
    postedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    recruiterId: 'r1',
  },
  {
    id: '2',
    title: 'Product Manager',
    company: 'Revolut',
    location: 'London, UK',
    type: 'full-time',
    salary: { min: 120000, max: 160000, currency: '£' },
    description: 'Lead product strategy for our trading and investments platform.',
    requirements: ['3+ years PM experience', 'Fintech background', 'Data-driven'],
    benefits: ['Equity package', 'Health insurance', 'Gym membership'],
    skills: ['Product Strategy', 'Data Analysis', 'Agile', 'SQL', 'Figma'],
    experience: 'mid',
    remote: false,
    status: 'active',
    applications: 32,
    postedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    recruiterId: 'r2',
  },
  {
    id: '3',
    title: 'Machine Learning Engineer',
    company: 'Klarna',
    location: 'Stockholm, Sweden',
    type: 'full-time',
    salary: { min: 140000, max: 190000, currency: '€' },
    description: 'Build ML models to power our buy-now-pay-later recommendations.',
    requirements: ['MS/PhD in ML', 'Python expertise', 'TensorFlow/PyTorch'],
    benefits: ['25 days vacation', 'Relocation support', 'Stock options'],
    skills: ['Python', 'TensorFlow', 'PyTorch', 'MLOps', 'A/B Testing'],
    experience: 'senior',
    remote: true,
    status: 'active',
    applications: 28,
    postedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    recruiterId: 'r3',
  },
  {
    id: '4',
    title: 'Frontend Developer',
    company: 'Robinhood',
    location: 'Menlo Park, CA',
    type: 'full-time',
    salary: { min: 150000, max: 200000, currency: '$' },
    description: 'Create intuitive trading interfaces for millions of users.',
    requirements: ['React expert', '4+ years experience', 'Performance optimization'],
    benefits: ['Equity', 'Unlimited PTO', 'Learning budget'],
    skills: ['React', 'TypeScript', 'Redux', 'WebSockets', 'D3.js'],
    experience: 'mid',
    remote: true,
    status: 'active',
    applications: 56,
    postedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    recruiterId: 'r4',
  },
  {
    id: '5',
    title: 'DevOps Engineer',
    company: 'Adyen',
    location: 'Amsterdam, Netherlands',
    type: 'full-time',
    salary: { min: 100000, max: 140000, currency: '€' },
    description: 'Scale our payment infrastructure to handle billions in transactions.',
    requirements: ['Infrastructure as code', 'Container orchestration', 'Monitoring'],
    benefits: ['Public transport', '28 vacation days', 'Pension scheme'],
    skills: ['Terraform', 'Docker', 'Kubernetes', 'GCP', 'Python'],
    experience: 'mid',
    remote: false,
    status: 'active',
    applications: 19,
    postedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    recruiterId: 'r5',
  },
  {
    id: '6',
    title: 'Data Scientist',
    company: 'TransferWise',
    location: 'New York, NY',
    type: 'full-time',
    salary: { min: 160000, max: 220000, currency: '$' },
    description: 'Analyze transaction patterns to detect fraud and optimize pricing.',
    requirements: ['Statistics PhD', 'Python/R', 'SQL mastery', 'Fraud detection exp'],
    benefits: ['Health insurance', '401k', 'Conference budget'],
    skills: ['Python', 'R', 'SQL', 'Spark', 'Tableau', 'Statistical Modeling'],
    experience: 'senior',
    remote: true,
    status: 'active',
    applications: 41,
    postedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    recruiterId: 'r6',
  },
];

const jobTypes = ['full-time', 'part-time', 'contract', 'internship'];
const experienceLevels = ['entry', 'mid', 'senior', 'lead'];
const locations = ['Remote', 'San Francisco', 'New York', 'London', 'Singapore'];

export default function JobsPage() {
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
                {['Jobs', 'Dashboard', 'AI Agent'].map((item) => (
                  <a
                    key={item}
                    href={item === 'Jobs' ? '/jobs' : `/${item.toLowerCase()}`}
                    className={`text-gray-300 hover:text-white transition-colors font-medium ${
                      item === 'Jobs' ? 'text-white' : ''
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
              <a
                href="/login"
                className="bg-accent-500 hover:bg-accent-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Log in
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Search & Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search jobs, companies, or skills..."
                className="input-field pl-12"
              />
            </div>
            <div className="flex gap-4">
              <select className="input-field w-40">
                <option value="">Job Type</option>
                {jobTypes.map((type) => (
                  <option key={type} value={type}>{type.replace('-', ' ')}</option>
                ))}
              </select>
              <select className="input-field w-40">
                <option value="">Experience</option>
                {experienceLevels.map((level) => (
                  <option key={level} value={level}>{level} level</option>
                ))}
              </select>
              <select className="input-field w-40">
                <option value="">Location</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Active Filters */}
          <div className="flex items-center gap-3">
            <span className="text-gray-400 text-sm">Active filters:</span>
            <button className="flex items-center gap-2 bg-accent-500/10 text-accent-400 px-3 py-1 rounded-full text-sm hover:bg-accent-500/20 transition-colors">
              Remote <X className="w-4 h-4" />
            </button>
            <button className="text-sm text-gray-400 hover:text-white transition-colors">
              Clear all
            </button>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-accent-500" />
            <span className="text-gray-300">
              Showing <span className="text-white font-semibold">{mockJobs.length}</span> jobs
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gray-400 text-sm">Sort by:</span>
            <select className="bg-fintech-card border border-fintech-border rounded px-3 py-1 text-white text-sm">
              <option>Most Recent</option>
              <option>Highest Salary</option>
              <option>Most Applications</option>
            </select>
          </div>
        </div>

        {/* Job Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {mockJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        {/* Load More */}
        <div className="mt-12 text-center">
          <button className="btn-outline">
            Load More Jobs
          </button>
        </div>

        {/* AI Agent CTA */}
        <div className="mt-12 bg-gradient-to-r from-primary-500/20 to-accent-500/20 border border-primary-500/20 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Not sure what you're looking for?
          </h3>
          <p className="text-gray-300 max-w-2xl mx-auto mb-6">
            Let our AI agent analyze your skills and preferences to find your perfect fintech role.
          </p>
          <a
            href="/agent"
            className="btn-primary inline-flex items-center gap-2"
          >
            Chat with AI Agent <SlidersHorizontal className="w-5 h-5" />
          </a>
        </div>
      </main>
    </div>
  );
}