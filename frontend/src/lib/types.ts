export interface User {
  id: string;
  email: string;
  name: string;
  role: 'jobseeker' | 'recruiter' | 'admin';
  avatar?: string;
  company?: string;
  createdAt: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'internship';
  salary: {
    min: number;
    max: number;
    currency: string;
  };
  description: string;
  requirements: string[];
  benefits: string[];
  skills: string[];
  experience: 'entry' | 'mid' | 'senior' | 'lead';
  remote: boolean;
  status: 'active' | 'closed' | 'draft';
  applications: number;
  postedAt: string;
  recruiterId: string;
}

export interface Application {
  id: string;
  jobId: string;
  userId: string;
  status: 'pending' | 'reviewing' | 'interview' | 'rejected' | 'accepted';
  appliedAt: string;
  resume?: string;
  coverLetter?: string;
  notes?: string;
}

export interface AgentMessage {
  id: string;
  role: 'user' | 'agent';
  content: string;
  timestamp: string;
  metadata?: {
    suggestedJobs?: Job[];
    marketInsights?: string;
    salaryRange?: { min: number; max: number };
  };
}

export interface AgentSession {
  id: string;
  userId: string;
  messages: AgentMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalJobs: number;
  activeJobs: number;
  totalApplications: number;
  pendingApplications: number;
  interviews: number;
  offers: number;
  views: number;
  matchRate: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  color?: string;
}

export interface JobMatch {
  job: Job;
  matchScore: number;
  matchingSkills: string[];
  missingSkills: string[];
}