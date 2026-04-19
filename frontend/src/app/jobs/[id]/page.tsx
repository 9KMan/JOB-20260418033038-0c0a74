import { Job } from '@/lib/types';
import { MapPin, Clock, DollarSign, Building2, Briefcase, Share2, Bookmark, Users, ArrowLeft, CheckCircle2, XCircle, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Job Details - Finjobsly',
  description: 'View job details and apply',
};

const mockJob: Job = {
  id: '1',
  title: 'Senior Backend Engineer',
  company: 'Stripe',
  location: 'San Francisco, CA',
  type: 'full-time',
  salary: { min: 180000, max: 240000, currency: '$' },
  description: `We're looking for a Senior Backend Engineer to join our team building the infrastructure that powers millions of transactions worldwide. You'll work with a team of talented engineers to design, build, and maintain scalable systems that handle billions of dollars in payments.

This role offers the opportunity to solve challenging problems at scale, work with cutting-edge technology, and make a real impact on how people and businesses handle money globally.`,
  requirements: [
    '5+ years of professional software development experience',
    'Strong proficiency in Python or Go',
    'Experience with distributed systems and microservices architecture',
    'Proficiency with PostgreSQL, Redis, and message queues',
    'Experience with cloud platforms (AWS, GCP, or Azure)',
    'Understanding of security best practices',
    'Excellent problem-solving and communication skills',
  ],
  benefits: [
    'Competitive salary ($180k-$240k) + equity',
    'Comprehensive health, dental, and vision insurance',
    '401(k) with generous matching',
    'Unlimited PTO',
    'Remote work options',
    'Learning and development budget',
    'Home office setup allowance',
  ],
  skills: ['Python', 'Go', 'Kubernetes', 'AWS', 'PostgreSQL', 'Redis', 'gRPC', 'Docker', 'Terraform'],
  experience: 'senior',
  remote: true,
  status: 'active',
  applications: 47,
  postedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  recruiterId: 'r1',
};

const similarJobs = [
  { id: '2', title: 'Backend Engineer', company: 'Square', location: 'Remote', salary: '$160k - $200k' },
  { id: '3', title: 'Senior Software Engineer', company: 'PayPal', location: 'San Jose, CA', salary: '$170k - $220k' },
  { id: '4', title: 'Staff Engineer', company: 'Block', location: 'Oakland, CA', salary: '$200k - $260k' },
];

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const formatSalary = (min: number, max: number, currency: string) => {
    const formatNum = (num: number) => `$${(num / 1000).toFixed(0)}k`;
    return `${formatNum(min)} - ${formatNum(max)}`;
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} days ago`;
    return `${Math.floor(diffInDays / 7)} weeks ago`;
  };

  return (
    <div className="min-h-screen bg-fintech-dark">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-fintech-dark/95 backdrop-blur-sm border-b border-fintech-border">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-10 h-10 bg-accent-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-xl font-bold text-white">Finjobsly</span>
              </Link>

              <div className="hidden md:flex items-center gap-6">
                {['Jobs', 'Dashboard', 'AI Agent'].map((item) => (
                  <Link
                    key={item}
                    href={item === 'Jobs' ? '/jobs' : `/${item.toLowerCase()}`}
                    className="text-gray-300 hover:text-white transition-colors font-medium"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-300 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <Link
                href="/login"
                className="bg-accent-500 hover:bg-accent-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Log in
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Link */}
        <Link
          href="/jobs"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Jobs
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Job Header */}
            <div className="card mb-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-primary-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                  {mockJob.company.charAt(0)}
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-white mb-2">{mockJob.title}</h1>
                  <p className="text-xl text-gray-300">{mockJob.company}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 mb-6 text-gray-400">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  {mockJob.location}
                  {mockJob.remote && (
                    <span className="ml-1 text-accent-400">• Remote OK</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  {formatSalary(mockJob.salary.min, mockJob.salary.max, mockJob.salary.currency)}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Posted {getTimeAgo(mockJob.postedAt)}
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  {mockJob.applications} applicants
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mb-6">
                <span className="bg-accent-500/10 text-accent-400 px-3 py-1 rounded border border-accent-500/20 text-sm">
                  {mockJob.type.replace('-', ' ')}
                </span>
                <span className="bg-primary-500/10 text-primary-400 px-3 py-1 rounded border border-primary-500/20 text-sm">
                  {mockJob.experience} level
                </span>
                {mockJob.remote && (
                  <span className="bg-green-500/10 text-green-400 px-3 py-1 rounded border border-green-500/20 text-sm">
                    Remote Allowed
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                <button className="btn-primary flex-1 sm:flex-none">
                  Apply Now
                </button>
                <button className="btn-outline flex items-center gap-2">
                  <Bookmark className="w-5 h-5" />
                  Save Job
                </button>
                <button className="btn-outline flex items-center gap-2">
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
              </div>
            </div>

            {/* Job Description */}
            <div className="card mb-6">
              <h2 className="text-xl font-semibold text-white mb-4">About This Role</h2>
              <div className="prose prose-invert max-w-none">
                {mockJob.description.split('\n\n').map((paragraph, i) => (
                  <p key={i} className="text-gray-300 mb-4 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Requirements */}
            <div className="card mb-6">
              <h2 className="text-xl font-semibold text-white mb-4">Requirements</h2>
              <ul className="space-y-3">
                {mockJob.requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits */}
            <div className="card mb-6">
              <h2 className="text-xl font-semibold text-white mb-4">Benefits</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {mockJob.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-accent-500/10 rounded-lg flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-accent-500" />
                    </div>
                    <span className="text-gray-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="card">
              <h2 className="text-xl font-semibold text-white mb-4">Required Skills</h2>
              <div className="flex flex-wrap gap-2">
                {mockJob.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-fintech-dark text-gray-300 px-4 py-2 rounded-lg border border-fintech-border"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Company Card */}
            <div className="card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center text-white text-xl font-bold">
                  {mockJob.company.charAt(0)}
                </div>
                <div>
                  <h3 className="text-white font-semibold">{mockJob.company}</h3>
                  <p className="text-gray-400 text-sm">Financial Services</p>
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-gray-400">
                  <Building2 className="w-4 h-4" />
                  10,000+ employees
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <MapPin className="w-4 h-4" />
                  San Francisco, CA
                </div>
                <a href="#" className="flex items-center gap-2 text-accent-400 hover:text-accent-300 transition-colors">
                  View Company Profile <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Apply Card */}
            <div className="card bg-gradient-to-br from-primary-500/20 to-accent-500/20 border-primary-500/20">
              <h3 className="text-white font-semibold mb-4">Ready to Apply?</h3>
              <p className="text-gray-300 text-sm mb-4">
                Apply with your Finjobsly profile to get matched with this job.
              </p>
              <button className="btn-primary w-full mb-3">
                Apply Now
              </button>
              <p className="text-center text-gray-400 text-xs">
                Takes about 2 minutes
              </p>
            </div>

            {/* Similar Jobs */}
            <div className="card">
              <h3 className="text-white font-semibold mb-4">Similar Jobs</h3>
              <div className="space-y-4">
                {similarJobs.map((job) => (
                  <Link
                    key={job.id}
                    href={`/jobs/${job.id}`}
                    className="block bg-fintech-dark border border-fintech-border rounded-lg p-4 hover:border-accent-500/30 transition-colors"
                  >
                    <h4 className="text-white font-medium mb-1">{job.title}</h4>
                    <p className="text-gray-400 text-sm mb-2">{job.company}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">{job.location}</span>
                      <span className="text-sm text-accent-400 font-medium">{job.salary}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}