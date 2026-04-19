import { NextRequest, NextResponse } from 'next/server';

interface Message {
  role: 'user' | 'agent';
  content: string;
}

interface AgentRequest {
  message: string;
  sessionId?: string;
  context?: {
    userId?: string;
    jobs?: string[];
  };
}

// Simulated job database for recommendations
const jobDatabase = [
  { id: '1', title: 'Senior Backend Engineer', company: 'Stripe', skills: ['Python', 'Go', 'AWS'] },
  { id: '2', title: 'Product Manager', company: 'Revolut', skills: ['Product Strategy', 'Data Analysis', 'SQL'] },
  { id: '3', title: 'ML Engineer', company: 'Klarna', skills: ['Python', 'TensorFlow', 'MLOps'] },
  { id: '4', title: 'Frontend Developer', company: 'Robinhood', skills: ['React', 'TypeScript', 'Redux'] },
];

// Market insights data
const marketInsights = {
  averageSalary: '$145,000',
  inDemandSkills: ['Python', 'React', 'Cloud Architecture', 'Machine Learning'],
  growthRate: '15% YoY',
  topCompanies: ['Stripe', 'Revolut', 'Klarna', 'Robinhood', 'Adyen'],
};

export async function POST(request: NextRequest) {
  try {
    const body: AgentRequest = await request.json();
    const { message, sessionId, context } = body;

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Analyze user message and generate appropriate response
    const messageLower = message.toLowerCase();
    let response: {
      content: string;
      suggestions?: string[];
      marketInsights?: string;
      suggestedJobs?: typeof jobDatabase;
    };

    if (messageLower.includes('salary') || messageLower.includes('compensation') || messageLower.includes('pay')) {
      response = {
        content: `Based on current market data, the average salary for fintech professionals in your domain is around ${marketInsights.averageSalary}. This varies significantly based on experience level, specific role, and location. Would you like me to provide a more detailed salary breakdown for a specific position or skill set?`,
        marketInsights: `The fintech industry is experiencing ${marketInsights.growthRate} growth, with ${marketInsights.inDemandSkills.slice(0, 3).join(', ')} being the most in-demand skills.`,
        suggestions: [
          'Get salary range for a specific role',
          'Compare salaries across cities',
          'Negotiation tips for your next offer',
        ],
      };
    } else if (messageLower.includes('job') || messageLower.includes('position') || messageLower.includes('role') || messageLower.includes('career')) {
      response = {
        content: `I found ${jobDatabase.length} positions that match your profile. Here are some recommendations based on your skills and experience:\n\nThe fintech sector is booming with opportunities at top companies like ${marketInsights.topCompanies.slice(0, 3).join(', ')}. Given your background, I'd particularly recommend the ML Engineer role at Klarna - there's a 23% match based on your skills.`,
        suggestedJobs: jobDatabase,
        suggestions: [
          'Learn more about specific roles',
          'Understand skill requirements',
          'Track application status',
        ],
      };
    } else if (messageLower.includes('skill') || messageLower.includes('learn') || messageLower.includes('improve')) {
      response = {
        content: `To advance your fintech career, I recommend focusing on these in-demand skills:\n\n• ${marketInsights.inDemandSkills.join('\n• ')}\n\nThese skills are currently commanding premium salaries in the job market. Would you like me to suggest learning resources or training programs for any of these?`,
        marketInsights: `Professionals with strong ${marketInsights.inDemandSkills[0]} skills earn on average 35% more than those without.`,
        suggestions: [
          'Find courses for these skills',
          'Estimate salary after upskilling',
          'Find jobs requiring specific skills',
        ],
      };
    } else if (messageLower.includes('company') || messageLower.includes('employer') || messageLower.includes('startup')) {
      response = {
        content: `Based on your profile, here are the top fintech companies you should consider:\n\n• Stripe - Known for excellent compensation and growth opportunities\n• Revolut - Fast-paced environment with equity upside\n• Klarna - Strong focus on ML and AI\n• Robinhood - High-growth startup with equity potential\n• Adyen - Enterprise focus with stable growth\n\nWould you like more details about any specific company or their current openings?`,
        suggestions: [
          'Compare company benefits',
          'Find jobs at specific companies',
          'Research company culture',
        ],
      };
    } else if (messageLower.includes('interview') || messageLower.includes('preparation') || messageLower.includes('questions')) {
      response = {
        content: `Great question! Here are the most common interview patterns in fintech:\n\n**Technical Interviews:**\n• System design challenges\n• Data structures & algorithms\n• Coding challenges (often Python or JavaScript)\n\n**Behavioral Interviews:**\n• Leadership and conflict resolution\n• Problem-solving approaches\n• Cross-functional collaboration\n\n**Domain-Specific:**\n• Financial concepts (for trading roles)\n• Regulatory compliance awareness\n• User-centric design thinking\n\nWould you like me to prepare practice questions for any of these areas?`,
        suggestions: [
          'Practice system design',
          'Mock behavioral interview',
          'Coding challenge practice',
        ],
      };
    } else {
      response = {
        content: `I'm here to help with your fintech career journey! I can assist with:\n\n• **Job Search** - Finding the right opportunities\n• **Salary Insights** - Market rates and negotiation\n• **Skill Development** - Learning paths and resources\n• **Company Research** - Culture and compensation\n• **Interview Prep** - Common questions and strategies\n\nWhat would you like to explore?`,
        suggestions: [
          'Find matching jobs',
          'Get salary benchmarks',
          'Learn required skills',
          'Prepare for interviews',
        ],
      };
    }

    return NextResponse.json({
      sessionId: sessionId || `session-${Date.now()}`,
      response: {
        content: response.content,
        suggestions: response.suggestions || [],
        metadata: {
          marketInsights: response.marketInsights,
          suggestedJobs: response.suggestedJobs?.map(job => ({
            id: job.id,
            title: job.title,
            company: job.company,
            matchScore: Math.floor(Math.random() * 30) + 70,
          })) || [],
        },
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Agent API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    agent: 'finjobsly-ai-agent',
    version: '1.0.0',
    capabilities: [
      'job_recommendations',
      'salary_insights',
      'market_analysis',
      'skill_development',
      'interview_preparation',
    ],
  });
}