'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles, Shield, TrendingUp, Users } from 'lucide-react';
import Hero from '@/components/Hero';

const features = [
  {
    name: 'AI-Powered Matching',
    description: 'Our intelligent algorithms match you with the perfect fintech opportunities based on your skills and career goals.',
    icon: Sparkles,
  },
  {
    name: 'Real-time Market Insights',
    description: 'Get instant salary benchmarks, demand trends, and skill gap analysis for the fintech industry.',
    icon: TrendingUp,
  },
  {
    name: 'Verified Employers',
    description: 'All employers are vetted to ensure legitimacy. No scams, no spam - just real opportunities.',
    icon: Shield,
  },
  {
    name: 'Direct Connections',
    description: 'Connect directly with hiring managers and recruiters at top fintech companies.',
    icon: Users,
  },
];

const stats = [
  { label: 'Active Jobs', value: '2,500+' },
  { label: 'Companies', value: '450+' },
  { label: 'Successful Hires', value: '12,000+' },
  { label: 'Avg. Salary Increase', value: '24%' },
];

export default function LandingPage() {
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

            <div className="hidden md:flex items-center gap-4">
              <Link
                href="/login"
                className="text-gray-300 hover:text-white transition-colors font-medium px-4 py-2"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="bg-accent-500 hover:bg-accent-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Sign up
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why Choose Finjobsly?
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              We're not just another job board. We're your AI-powered career partner in the fintech industry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div
                key={feature.name}
                className="bg-fintech-card border border-fintech-border rounded-xl p-6 hover:border-accent-500/50 transition-colors"
              >
                <div className="w-12 h-12 bg-accent-500/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-accent-500" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.name}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-primary-500/10">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-accent-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Accelerate Your Fintech Career?
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who found their dream fintech roles through our AI-powered platform.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/jobs"
              className="btn-primary flex items-center gap-2"
            >
              Explore Jobs <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/signup"
              className="btn-outline flex items-center gap-2"
            >
              Create Free Account
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-fintech-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-accent-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-xl font-bold text-white">Finjobsly</span>
              </div>
              <p className="text-gray-400 text-sm">
                AI-powered job platform for the fintech industry.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">For Job Seekers</h4>
              <ul className="space-y-2">
                <li><Link href="/jobs" className="text-gray-400 hover:text-white transition-colors">Browse Jobs</Link></li>
                <li><Link href="/agent" className="text-gray-400 hover:text-white transition-colors">AI Career Agent</Link></li>
                <li><Link href="/salaries" className="text-gray-400 hover:text-white transition-colors">Salary Insights</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">For Employers</h4>
              <ul className="space-y-2">
                <li><Link href="/post-job" className="text-gray-400 hover:text-white transition-colors">Post a Job</Link></li>
                <li><Link href="/dashboard" className="text-gray-400 hover:text-white transition-colors">Recruiter Dashboard</Link></li>
                <li><Link href="/pricing" className="text-gray-400 hover:text-white transition-colors">Pricing</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-fintech-border text-center text-gray-400 text-sm">
            © 2026 Finjobsly. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}