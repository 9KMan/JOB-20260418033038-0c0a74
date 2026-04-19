'use client';

import { useState } from 'react';
import AgentChat from '@/components/AgentChat';
import { AgentMessage } from '@/lib/types';
import { Sparkles, TrendingUp, Briefcase, FileText } from 'lucide-react';

const quickActions = [
  { icon: Briefcase, label: 'Find Jobs', prompt: 'Find me backend engineer jobs in fintech with salary over $150k' },
  { icon: TrendingUp, label: 'Salary Insights', prompt: 'What is the average salary for a senior Python developer in fintech?' },
  { icon: FileText, label: 'Resume Review', prompt: 'Can you review my resume for fintech positions?' },
  { icon: Sparkles, label: 'Career Advice', prompt: 'What skills should I learn to advance my career in fintech?' },
];

export default function AgentPage() {
  const [messages, setMessages] = useState<AgentMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (message: string) => {
    setIsLoading(true);

    const userMessage: AgentMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: message,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      const agentMessage: AgentMessage = {
        id: `agent-${Date.now()}`,
        role: 'agent',
        content: data.response?.content || 'I apologize, but I encountered an error. Please try again.',
        timestamp: data.timestamp || new Date().toISOString(),
        metadata: {
          suggestedJobs: data.response?.metadata?.suggestedJobs || [],
          marketInsights: data.response?.metadata?.marketInsights,
        },
      };

      setMessages((prev) => [...prev, agentMessage]);
    } catch (error) {
      const errorMessage: AgentMessage = {
        id: `error-${Date.now()}`,
        role: 'agent',
        content: 'I apologize, but I encountered an error. Please try again.',
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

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
                      item === 'AI Agent' ? 'text-white' : ''
                    }`}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4">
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">AI Career Agent</h1>
          <p className="text-gray-400">
            Get personalized job recommendations, salary insights, and career advice powered by AI.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Quick Actions Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            <div className="card">
              <h3 className="text-white font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                {quickActions.map((action) => (
                  <button
                    key={action.label}
                    onClick={() => handleSendMessage(action.prompt)}
                    disabled={isLoading}
                    className="w-full flex items-center gap-3 p-3 bg-fintech-dark border border-fintech-border rounded-lg hover:border-accent-500/30 transition-colors text-left disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <action.icon className="w-5 h-5 text-accent-500 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{action.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="card bg-gradient-to-br from-primary-500/20 to-accent-500/20 border-primary-500/20">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-accent-500" />
                <span className="text-white font-semibold">Pro Tip</span>
              </div>
              <p className="text-gray-300 text-sm">
                The more specific you are about your skills and preferences, the better matches I can find for you!
              </p>
            </div>
          </div>

          {/* Chat Interface */}
          <div className="lg:col-span-3">
            <div className="h-[600px]">
              <AgentChat
                initialMessages={messages.length > 0 ? messages : undefined}
                onSendMessage={handleSendMessage}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}