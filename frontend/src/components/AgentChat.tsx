'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles, Briefcase, TrendingUp } from 'lucide-react';
import { AgentMessage, Job } from '@/lib/types';
import clsx from 'clsx';

interface AgentChatProps {
  initialMessages?: AgentMessage[];
  onSendMessage?: (message: string) => Promise<void>;
}

export default function AgentChat({ initialMessages = [], onSendMessage }: AgentChatProps) {
  const [messages, setMessages] = useState<AgentMessage[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (initialMessages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          role: 'agent',
          content: "Hello! I'm your AI career agent. I can help you find the perfect fintech job, provide salary insights, and answer any questions about the industry. What are you looking for today?",
          timestamp: new Date().toISOString(),
        },
      ]);
    }
  }, [initialMessages.length]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: AgentMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      setIsTyping(true);
      
      // Simulate agent response - in production this would call the API
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      const agentResponse: AgentMessage = {
        id: `agent-${Date.now()}`,
        role: 'agent',
        content: `Based on your interest in "${userMessage.content}", I can help you find relevant opportunities. Let me search through our database of 2,500+ fintech jobs. In the meantime, could you tell me more about your experience level and preferred location?`,
        timestamp: new Date().toISOString(),
        metadata: {
          suggestedJobs: [],
          marketInsights: 'The fintech industry is growing 15% YoY, with highest demand for React, Python, and cloud engineering skills.',
        },
      };

      setMessages((prev) => [...prev, agentResponse]);
    } catch (error) {
      const errorMessage: AgentMessage = {
        id: `error-${Date.now()}`,
        role: 'agent',
        content: 'I apologize, but I encountered an error. Please try again or rephrase your question.',
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-fintech-card rounded-xl border border-fintech-border overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-fintech-border bg-fintech-dark/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent-500 rounded-full flex items-center justify-center">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-white font-semibold">AI Career Agent</h3>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
              <span className="text-xs text-gray-400">Online</span>
            </div>
          </div>
          <div className="ml-auto">
            <button className="p-2 text-gray-400 hover:text-white transition-colors">
              <Sparkles className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={clsx(
              'flex gap-3',
              message.role === 'user' && 'flex-row-reverse'
            )}
          >
            <div
              className={clsx(
                'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                message.role === 'agent' ? 'bg-accent-500' : 'bg-primary-500'
              )}
            >
              {message.role === 'agent' ? (
                <Bot className="w-4 h-4 text-white" />
              ) : (
                <User className="w-4 h-4 text-white" />
              )}
            </div>

            <div
              className={clsx(
                'max-w-[80%] rounded-xl p-4',
                message.role === 'agent'
                  ? 'bg-fintech-dark border border-fintech-border'
                  : 'bg-accent-500/10 border border-accent-500/20'
              )}
            >
              <p className="text-white whitespace-pre-wrap">{message.content}</p>

              {message.metadata?.suggestedJobs && message.metadata.suggestedJobs.length > 0 && (
                <div className="mt-4 pt-4 border-t border-fintech-border">
                  <p className="text-sm text-gray-400 mb-2">Suggested Jobs:</p>
                  <div className="space-y-2">
                    {message.metadata.suggestedJobs.map((job) => (
                      <div
                        key={job.id}
                        className="bg-fintech-card border border-fintech-border rounded-lg p-3 hover:border-accent-500/30 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <Briefcase className="w-4 h-4 text-accent-400" />
                          <span className="text-white font-medium">{job.title}</span>
                        </div>
                        <p className="text-sm text-gray-400 mt-1">{job.company} • {job.location}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {message.metadata?.marketInsights && (
                <div className="mt-4 pt-4 border-t border-fintech-border">
                  <div className="flex items-center gap-2 text-sm text-accent-400">
                    <TrendingUp className="w-4 h-4" />
                    <span>Market Insight</span>
                  </div>
                  <p className="text-sm text-gray-300 mt-2">{message.metadata.marketInsights}</p>
                </div>
              )}

              {message.metadata?.salaryRange && (
                <div className="mt-4 pt-4 border-t border-fintech-border">
                  <p className="text-sm text-gray-400">Salary Range:</p>
                  <p className="text-accent-400 font-semibold">
                    ${message.metadata.salaryRange.min.toLocaleString()} - ${message.metadata.salaryRange.max.toLocaleString()}
                  </p>
                </div>
              )}

              <p className="text-xs text-gray-500 mt-2">
                {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-accent-500 flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="bg-fintech-dark border border-fintech-border rounded-xl p-4">
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 text-accent-400 animate-spin" />
                <span className="text-gray-400">Thinking...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-fintech-border bg-fintech-dark/50">
        <div className="flex items-center gap-3">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything about fintech careers..."
            disabled={isLoading}
            className="flex-1 input-field"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className={clsx(
              'p-3 rounded-lg transition-colors',
              input.trim() && !isLoading
                ? 'bg-accent-500 hover:bg-accent-600 text-white'
                : 'bg-fintech-border text-gray-500 cursor-not-allowed'
            )}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
          <span>Press Enter to send</span>
          <span className="flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            Powered by AI
          </span>
        </div>
      </div>
    </div>
  );
}