'use client';

import Link from 'next/link';
import { ArrowRight, Search, MapPin, Briefcase, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `/jobs?search=${encodeURIComponent(searchQuery)}&location=${encodeURIComponent(location)}`;
  };

  return (
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 via-transparent to-accent-500/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-500/30 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
              <span className="text-accent-400 text-sm font-medium">AI-Powered Job Matching Available</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Find Your Dream
              <span className="text-accent-500"> Fintech </span>
              Job
            </h1>

            <p className="text-xl text-gray-300 mb-8 max-w-xl">
              Connect with top fintech companies. Get AI-powered job recommendations, real-time market insights, and land your next role faster.
            </p>

            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Job title, keywords, or company"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field pl-12"
                />
              </div>
              <div className="flex-1 relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="City, state, or remote"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="input-field pl-12"
                />
              </div>
              <button type="submit" className="btn-primary whitespace-nowrap">
                Search Jobs
              </button>
            </form>

            <div className="flex flex-wrap gap-2 mb-8">
              <span className="text-gray-400 text-sm">Popular:</span>
              {['Software Engineer', 'Product Manager', 'Data Scientist', 'DevOps', 'UX Designer'].map((tag) => (
                <Link
                  key={tag}
                  href={`/jobs?search=${encodeURIComponent(tag)}`}
                  className="text-sm text-accent-400 hover:text-accent-300 transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center text-white font-semibold">
                  J
                </div>
                <div>
                  <p className="text-white font-medium">John D.</p>
                  <p className="text-gray-400 text-xs">Landed a job in 2 weeks</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-accent-500 rounded-full flex items-center justify-center text-white font-semibold">
                  S
                </div>
                <div>
                  <p className="text-white font-medium">Sarah K.</p>
                  <p className="text-gray-400 text-xs">Salary increased 35%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Featured jobs preview */}
          <div className="hidden lg:block">
            <div className="bg-fintech-card border border-fintech-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white font-semibold">Featured Opportunities</h3>
                <Link href="/jobs" className="text-accent-400 text-sm flex items-center gap-1 hover:text-accent-300 transition-colors">
                  View all <ChevronRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="space-y-4">
                {[
                  { title: 'Senior Backend Engineer', company: 'Stripe', salary: '$180k - $240k', tags: ['Remote', 'Python', 'Kubernetes'] },
                  { title: 'Product Manager', company: 'Revolut', salary: '$150k - $200k', tags: ['London', 'Fintech', 'Growth'] },
                  { title: 'ML Engineer', company: 'Klarna', salary: '$160k - $220k', tags: ['Remote', 'Python', 'ML'] },
                ].map((job, i) => (
                  <div key={i} className="bg-fintech-dark border border-fintech-border rounded-xl p-4 hover:border-accent-500/30 transition-colors cursor-pointer">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-white font-medium mb-1">{job.title}</h4>
                        <p className="text-gray-400 text-sm">{job.company}</p>
                      </div>
                      <span className="text-accent-400 text-sm font-medium">{job.salary}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {job.tags.map((tag) => (
                        <span key={tag} className="text-xs bg-primary-500/20 text-primary-300 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-accent-500/10 border border-accent-500/20 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent-500 rounded-full flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Your AI Agent is ready</p>
                    <p className="text-gray-400 text-sm">Get personalized job recommendations</p>
                  </div>
                </div>
                <Link
                  href="/agent"
                  className="mt-4 flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                  Chat with AI Agent <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}