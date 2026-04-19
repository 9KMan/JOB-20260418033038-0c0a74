'use client';

import Link from 'next/link';
import { MapPin, Clock, DollarSign, Bookmark, Share2, Building2, Briefcase } from 'lucide-react';
import { Job } from '@/lib/types';
import clsx from 'clsx';

interface JobCardProps {
  job: Job;
  onSave?: (jobId: string) => void;
  isSaved?: boolean;
}

export default function JobCard({ job, onSave, isSaved = false }: JobCardProps) {
  const formatSalary = (min: number, max: number, currency: string) => {
    const formatNum = (num: number) => {
      if (num >= 1000) {
        return `${(num / 1000).toFixed(0)}k`;
      }
      return num.toString();
    };
    return `${currency}${formatNum(min)} - ${currency}${formatNum(max)}`;
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)}w ago`;
    return `${Math.floor(diffInDays / 30)}mo ago`;
  };

  const typeColors = {
    'full-time': 'bg-accent-500/10 text-accent-400 border-accent-500/20',
    'part-time': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    'contract': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    'internship': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  };

  return (
    <div className="card hover:border-accent-500/30 transition-all duration-200 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-primary-500 rounded-lg flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
            {job.company.charAt(0)}
          </div>
          <div>
            <Link href={`/jobs/${job.id}`} className="text-xl font-semibold text-white hover:text-accent-400 transition-colors">
              {job.title}
            </Link>
            <p className="text-gray-400 mt-1">{job.company}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onSave?.(job.id)}
            className={clsx(
              'p-2 rounded-lg transition-colors',
              isSaved
                ? 'bg-accent-500/10 text-accent-400'
                : 'bg-fintech-dark text-gray-400 hover:text-white'
            )}
          >
            <Bookmark className="w-5 h-5" />
          </button>
          <button className="p-2 bg-fintech-dark text-gray-400 hover:text-white rounded-lg transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-400">
        <div className="flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          {job.location}
          {job.remote && (
            <span className="ml-1 text-accent-400">• Remote</span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <DollarSign className="w-4 h-4" />
          {formatSalary(job.salary.min, job.salary.max, job.salary.currency)}
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          {getTimeAgo(job.postedAt)}
        </div>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <span className={clsx(
          'text-xs px-2 py-1 rounded border',
          typeColors[job.type]
        )}>
          {job.type.replace('-', ' ')}
        </span>
        <span className={clsx(
          'text-xs px-2 py-1 rounded border',
          job.experience === 'entry' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
          job.experience === 'senior' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
          'bg-gray-500/10 text-gray-400 border-gray-500/20'
        )}>
          {job.experience} level
        </span>
        <span className="text-xs text-gray-500">
          {job.applications} applicants
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {job.skills.slice(0, 4).map((skill) => (
          <span
            key={skill}
            className="text-xs bg-fintech-dark text-gray-300 px-2 py-1 rounded"
          >
            {skill}
          </span>
        ))}
        {job.skills.length > 4 && (
          <span className="text-xs text-gray-500">+{job.skills.length - 4} more</span>
        )}
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-fintech-border">
        <Link
          href={`/jobs/${job.id}`}
          className="btn-primary flex-1 text-center text-sm"
        >
          Apply Now
        </Link>
        <Link
          href={`/jobs/${job.id}`}
          className="btn-outline flex-1 text-center text-sm"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}