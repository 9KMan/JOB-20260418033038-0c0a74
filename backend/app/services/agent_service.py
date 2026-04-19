"""AI Agent Service - Stateful AI with RAG and Long-term Memory"""
from typing import Optional, List, Dict, Any
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from datetime import datetime
import uuid
import json

from app.models.models import User, Conversation, AgentMemory, Application, Job
from app.core.config import settings


class AgentService:
    """AI Agent with RAG-powered memory and contextual intelligence"""

    def __init__(self, db: AsyncSession):
        self.db = db
        self.openai_client = None
        self.vector_store = None
        if settings.OPENAI_API_KEY:
            import openai
            self.openai_client = openai.OpenAI(api_key=settings.OPENAI_API_KEY)

    async def chat(self, user_id: int, message: str, session_id: Optional[str] = None) -> Dict[str, Any]:
        """Main chat interface with AI agent"""
        user = await self._get_user(user_id)
        if not user:
            raise ValueError("User not found")

        # Get or create session
        if not session_id:
            session_id = str(uuid.uuid4())

        # Retrieve relevant memories using RAG
        memories = await self._retrieve_memories(user_id, message)

        # Build context from memories and user profile
        context = self._build_context(user, memories)

        # Generate response using LLM
        response = await self._generate_response(user_id, message, context, session_id)

        # Store interaction in memory
        await self._store_interaction(user_id, message, response, session_id)

        # Generate insights
        insights = await self._generate_insights(user_id, message, response)

        return {
            "response": response,
            "session_id": session_id,
            "insights": insights
        }

    async def _get_user(self, user_id: int) -> Optional[User]:
        result = await self.db.execute(select(User).where(User.id == user_id))
        return result.scalar_one_or_none()

    async def _retrieve_memories(self, user_id: int, query: str, top_k: int = 5) -> List[Dict]:
        """Retrieve relevant memories using vector similarity"""
        # Get memories from database
        result = await self.db.execute(
            select(AgentMemory)
            .where(AgentMemory.user_id == user_id)
            .order_by(AgentMemory.importance_score.desc())
            .limit(top_k * 2)
        )
        memories = result.scalars().all()

        # If vector store available, use semantic search
        if self.vector_store:
            # Query vector store
            relevant_ids = await self._semantic_search(query, user_id, top_k)
            # Filter memories by relevant IDs
            memories = [m for m in memories if m.id in relevant_ids]

        # Sort by importance and return top_k
        memories = sorted(memories, key=lambda m: m.importance_score, reverse=True)[:top_k]

        return [
            {
                "type": m.memory_type,
                "content": m.content,
                "metadata": m.metadata,
                "created_at": m.created_at.isoformat() if m.created_at else None
            }
            for m in memories
        ]

    async def _semantic_search(self, query: str, user_id: int, top_k: int) -> List[int]:
        """Search vector store for relevant memories"""
        # This would integrate with Pinecone or ChromaDB
        # For now, return empty list to use metadata search
        return []

    def _build_context(self, user: User, memories: List[Dict]) -> str:
        """Build context string for LLM"""
        context_parts = []

        # User profile summary
        profile_parts = []
        if user.current_title:
            profile_parts.append(f"Current title: {user.current_title}")
        if user.desired_title:
            profile_parts.append(f"Desired title: {user.desired_title}")
        if user.skills:
            profile_parts.append(f"Skills: {', '.join(user.skills)}")
        if user.experience_years:
            profile_parts.append(f"Experience: {user.experience_years} years")
        if user.desired_salary:
            profile_parts.append(f"Desired salary: ${user.desired_salary:,}")
        if user.location:
            profile_parts.append(f"Location: {user.location}")

        if profile_parts:
            context_parts.append(f"User Profile:\n" + "\n".join(profile_parts))

        # Career goals
        if user.career_goals:
            context_parts.append(f"Career Goals: {user.career_goals}")

        # Relevant memories
        if memories:
            memory_summaries = []
            for m in memories:
                memory_summaries.append(f"- [{m['type']}] {m['content'][:200]}...")
            context_parts.append(f"Relevant Memories:\n" + "\n".join(memory_summaries))

        return "\n\n".join(context_parts)

    async def _generate_response(
        self,
        user_id: int,
        message: str,
        context: str,
        session_id: str
    ) -> str:
        """Generate AI response using LLM with RAG context"""
        if not self.openai_client:
            return "AI service not configured. Please set OPENAI_API_KEY."

        # Get conversation history
        history = await self._get_conversation_history(user_id, session_id)

        # Build messages
        system_prompt = """You are Finjobsly AI, a sophisticated career advisor specializing in fintech and AI talent acquisition.
You have access to the user's profile and career history. Use this context to provide personalized, actionable advice.
Be specific, data-driven, and focus on the intersection of fintech and AI careers."""

        messages = [{"role": "system", "content": system_prompt + "\n\nContext:\n" + context}]

        # Add conversation history
        for h in history[-10:]:  # Last 10 messages
            messages.append({"role": h.get("role", "user"), "content": h.get("content", "")})

        messages.append({"role": "user", "content": message})

        # Generate response
        response = self.openai_client.chat.completions.create(
            model=settings.OPENAI_MODEL,
            messages=messages,
            temperature=0.7,
            max_tokens=1000
        )

        return response.choices[0].message.content

    async def _get_conversation_history(self, user_id: int, session_id: str) -> List[Dict]:
        """Get recent conversation history"""
        result = await self.db.execute(
            select(Conversation)
            .where(Conversation.user_id == user_id)
            .where(Conversation.agent_id == session_id)
            .order_by(Conversation.updated_at.desc())
            .limit(1)
        )
        conv = result.scalar_one_or_none()
        if conv:
            return conv.messages or []
        return []

    async def _store_interaction(
        self,
        user_id: int,
        user_message: str,
        agent_response: str,
        session_id: str
    ) -> None:
        """Store interaction in conversation history and create memory if important"""
        # Update or create conversation
        result = await self.db.execute(
            select(Conversation)
            .where(Conversation.user_id == user_id)
            .where(Conversation.agent_id == session_id)
        )
        conv = result.scalar_one_or_none()

        if conv:
            messages = conv.messages or []
            messages.extend([
                {"role": "user", "content": user_message, "timestamp": datetime.utcnow().isoformat()},
                {"role": "assistant", "content": agent_response, "timestamp": datetime.utcnow().isoformat()}
            ])
            conv.messages = messages[-50:]  # Keep last 50 messages
            conv.updated_at = datetime.utcnow()
        else:
            conv = Conversation(
                user_id=user_id,
                agent_id=session_id,
                messages=[
                    {"role": "user", "content": user_message, "timestamp": datetime.utcnow().isoformat()},
                    {"role": "assistant", "content": agent_response, "timestamp": datetime.utcnow().isoformat()}
                ]
            )
            self.db.add(conv)

        await self.db.flush()

        # Create memory for important interactions
        if self._is_important_interaction(user_message, agent_response):
            memory = AgentMemory(
                user_id=user_id,
                memory_type="career_advice",
                content=f"User asked about: {user_message[:100]}... Agent advised: {agent_response[:200]}...",
                importance_score=0.7,
                metadata={"session_id": session_id}
            )
            self.db.add(memory)
            await self.db.flush()

    def _is_important_interaction(self, user_message: str, response: str) -> bool:
        """Determine if interaction should be stored as long-term memory"""
        important_keywords = [
            "career change", "promotion", "salary negotiation",
            "skill development", "certification", "interview",
            "job offer", "career path", "transition"
        ]
        text = (user_message + " " + response).lower()
        return any(kw in text for kw in important_keywords)

    async def _generate_insights(self, user_id: int, message: str, response: str) -> Dict[str, Any]:
        """Generate insights about the user's career trajectory"""
        insights = {
            "topics_discussed": [],
            "action_items": [],
            "follow_up_recommended": False
        }

        # Simple keyword-based insight extraction
        text = (message + " " + response).lower()

        topic_keywords = {
            "interview_prep": ["interview", "preparation", "questions"],
            "resume_review": ["resume", "cv", "profile"],
            "salary": ["salary", "compensation", "negotiation"],
            "skill_gap": ["skill", "gap", "learn", "develop"],
            "job_search": ["job", "search", "opportunity"]
        }

        for topic, keywords in topic_keywords.items():
            if any(kw in text for kw in keywords):
                insights["topics_discussed"].append(topic)

        # Recommend follow-up if action items mentioned
        if any(kw in text for kw in ["should", "recommend", "suggest", "consider"]):
            insights["follow_up_recommended"] = True

        return insights

    async def get_memory_summary(self, user_id: int) -> Dict[str, Any]:
        """Get summary of user's agent memory"""
        result = await self.db.execute(
            select(AgentMemory)
            .where(AgentMemory.user_id == user_id)
            .order_by(AgentMemory.created_at.desc())
            .limit(20)
        )
        memories = result.scalars().all()

        # Group by type
        by_type = {}
        for m in memories:
            if m.memory_type not in by_type:
                by_type[m.memory_type] = []
            by_type[m.memory_type].append({
                "content": m.content[:100],
                "importance": m.importance_score,
                "created_at": m.created_at.isoformat() if m.created_at else None
            })

        return {
            "total_memories": len(memories),
            "by_type": by_type,
            "recent": [
                {
                    "type": m.memory_type,
                    "content": m.content[:150],
                    "created_at": m.created_at.isoformat() if m.created_at else None
                }
                for m in memories[:5]
            ]
        }

    async def create_application(self, application_data, user_id: int) -> Application:
        """Create job application with AI-powered insights"""
        # Create application record
        application = Application(
            job_id=application_data.job_id,
            applicant_id=user_id,
            cover_letter=application_data.cover_letter
        )

        # Generate match score using AI
        match_score = await self._calculate_match_score(user_id, application_data.job_id)
        application.match_score = match_score

        self.db.add(application)
        await self.db.flush()
        await self.db.refresh(application)

        # Store application interaction in memory
        memory = AgentMemory(
            user_id=user_id,
            memory_type="job_application",
            content=f"Applied to job ID {application_data.job_id} with match score {match_score}",
            importance_score=0.8,
            metadata={"application_id": application.id, "job_id": application_data.job_id}
        )
        self.db.add(memory)
        await self.db.flush()

        return application

    async def _calculate_match_score(self, user_id: int, job_id: int) -> float:
        """Calculate AI-powered match score between user and job"""
        user = await self._get_user(user_id)
        result = await self.db.execute(select(Job).where(Job.id == job_id))
        job = result.scalar_one_or_none()

        if not user or not job:
            return 0.0

        # Calculate skill match
        user_skills = set(s.lower() for s in (user.skills or []))
        job_skills = set(s.lower() for s in (job.skills_required or []))
        skill_match = len(user_skills & job_skills) / max(len(job_skills), 1) if job_skills else 0

        # Calculate salary match
        salary_match = 0.5  # Default
        if user.desired_salary and job.salary_max:
            if user.desired_salary <= job.salary_max:
                salary_match = 1.0 - (user.desired_salary / job.salary_max) * 0.5
            else:
                salary_match = 0.3

        # Location match
        location_match = 0.5
        if user.remote_preference and job.remote_allowed:
            location_match = 1.0
        elif user.location and job.location:
            if user.location.lower() in job.location.lower():
                location_match = 1.0

        # Weighted combination
        overall = (skill_match * 0.5) + (salary_match * 0.25) + (location_match * 0.25)
        return round(overall * 100, 1)

    async def get_user_applications(self, user_id: int) -> List[Application]:
        """Get all applications for a user"""
        result = await self.db.execute(
            select(Application)
            .where(Application.applicant_id == user_id)
            .order_by(Application.applied_at.desc())
        )
        return result.scalars().all()
