'use client';

import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, Users, Briefcase, DollarSign, Eye, MessageSquare, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { DashboardStats } from '@/lib/types';
import clsx from 'clsx';

interface DashboardProps {
  stats: DashboardStats;
}

const mockChartData = {
  applications: [
    { month: 'Jan', count: 45 },
    { month: 'Feb', count: 52 },
    { month: 'Mar', count: 61 },
    { month: 'Apr', count: 58 },
    { month: 'May', count: 72 },
    { month: 'Jun', count: 85 },
  ],
  views: [
    { day: 'Mon', views: 240 },
    { day: 'Tue', views: 320 },
    { day: 'Wed', views: 280 },
    { day: 'Thu', views: 410 },
    { day: 'Fri', views: 360 },
    { day: 'Sat', views: 180 },
    { day: 'Sun', views: 140 },
  ],
  sources: [
    { name: 'Direct', value: 35, color: '#10b981' },
    { name: 'Referral', value: 25, color: '#1e3a5f' },
    { name: 'Social', value: 20, color: '#6366f1' },
    { name: 'Search', value: 20, color: '#8b5cf6' },
  ],
};

const recentApplications = [
  { id: '1', name: 'Alex Thompson', role: 'Senior Frontend Engineer', appliedAt: '2 hours ago', status: 'reviewing' },
  { id: '2', name: 'Maria Garcia', role: 'Product Manager', appliedAt: '5 hours ago', status: 'interview' },
  { id: '3', name: 'James Wilson', role: 'DevOps Engineer', appliedAt: '1 day ago', status: 'pending' },
  { id: '4', name: 'Sarah Chen', role: 'Data Scientist', appliedAt: '2 days ago', status: 'accepted' },
];

const statusColors = {
  pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  reviewing: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  interview: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  accepted: 'bg-green-500/10 text-green-400 border-green-500/20',
  rejected: 'bg-red-500/10 text-red-400 border-red-500/20',
};

export default function Dashboard({ stats }: DashboardProps) {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');

  const statCards = [
    { label: 'Total Jobs', value: stats.totalJobs, icon: Briefcase, change: '+12%', up: true },
    { label: 'Active Applications', value: stats.totalApplications, icon: Users, change: '+8%', up: true },
    { label: 'Interview Rate', value: `${Math.round((stats.interviews / stats.totalApplications) * 100)}%`, icon: MessageSquare, change: '+3%', up: true },
    { label: 'Profile Views', value: stats.views, icon: Eye, change: '-5%', up: false },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <div key={stat.label} className="card">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-accent-500/10 rounded-lg flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-accent-500" />
              </div>
              <div className={clsx(
                'flex items-center gap-1 text-sm font-medium',
                stat.up ? 'text-green-400' : 'text-red-400'
              )}>
                {stat.up ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                {stat.change}
              </div>
            </div>
            <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
            <p className="text-gray-400 text-sm">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Applications Chart */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white font-semibold">Application Trends</h3>
            <div className="flex gap-2">
              {(['7d', '30d', '90d'] as const).map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={clsx(
                    'px-3 py-1 text-sm rounded transition-colors',
                    timeRange === range
                      ? 'bg-accent-500 text-white'
                      : 'bg-fintech-dark text-gray-400 hover:text-white'
                  )}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={mockChartData.applications}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#fff' }}
              />
              <Bar dataKey="count" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Views Chart */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white font-semibold">Profile Views</h3>
            <select className="bg-fintech-dark border border-fintech-border rounded px-3 py-1 text-sm text-gray-400">
              <option>This Week</option>
              <option>Last Week</option>
              <option>This Month</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={mockChartData.views}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#fff' }}
              />
              <Line type="monotone" dataKey="views" stroke="#1e3a5f" strokeWidth={2} dot={{ fill: '#10b981' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Application Sources */}
        <div className="card">
          <h3 className="text-white font-semibold mb-6">Application Sources</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={mockChartData.sources}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                dataKey="value"
              >
                {mockChartData.sources.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {mockChartData.sources.map((source) => (
              <div key={source.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: source.color }} />
                <span className="text-sm text-gray-400">{source.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Applications */}
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white font-semibold">Recent Applications</h3>
            <button className="text-sm text-accent-400 hover:text-accent-300 transition-colors">
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-400 border-b border-fintech-border">
                  <th className="pb-3 font-medium">Candidate</th>
                  <th className="pb-3 font-medium">Role</th>
                  <th className="pb-3 font-medium">Applied</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentApplications.map((app) => (
                  <tr key={app.id} className="border-b border-fintech-border last:border-0">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                          {app.name.charAt(0)}
                        </div>
                        <span className="text-white font-medium">{app.name}</span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-300">{app.role}</td>
                    <td className="py-4 text-gray-400 text-sm">{app.appliedAt}</td>
                    <td className="py-4">
                      <span className={clsx(
                        'text-xs px-2 py-1 rounded border',
                        statusColors[app.status as keyof typeof statusColors]
                      )}>
                        {app.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Match Rate & Salary Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-accent-500/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-accent-500" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Match Rate</h3>
              <p className="text-sm text-gray-400">Based on your profile</p>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="#334155"
                  strokeWidth="12"
                  fill="none"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="#10b981"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${stats.matchRate * 4.4} 440`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-white">{stats.matchRate}%</span>
                <span className="text-sm text-gray-400">Match</span>
              </div>
            </div>
          </div>
          <div className="mt-6 text-center">
            <p className="text-gray-400 text-sm">Your profile matches</p>
            <p className="text-white font-medium">{Math.floor(stats.activeJobs * stats.matchRate / 100)} jobs</p>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-accent-500/10 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-accent-500" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Salary Benchmark</h3>
              <p className="text-sm text-gray-400">Based on market data</p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Your Target</span>
                <span className="text-white font-medium">$120k - $150k</span>
              </div>
              <div className="h-2 bg-fintech-dark rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-gradient-to-r from-accent-500 to-accent-400 rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Market Average</span>
                <span className="text-white font-medium">$115k - $140k</span>
              </div>
              <div className="h-2 bg-fintech-dark rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-primary-500 rounded-full" />
              </div>
            </div>
            <div className="pt-4 border-t border-fintech-border">
              <p className="text-sm text-gray-400">You are above</p>
              <p className="text-2xl font-bold text-accent-400">73%</p>
              <p className="text-sm text-gray-400">of similar profiles</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}