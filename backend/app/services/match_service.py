"""Matching Service - AI-powered job recommendations"""
from typing import List, Dict, Any
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.models import User, Job, JobStatus


class MatchService:
    """Predictive matching between candidates and jobs"""

    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_recommended_jobs(self, user_id: int, limit: int = 10) -> List[Dict[str, Any]]:
        """Get AI-recommended jobs for a user"""
        result = await self.db.execute(select(User).where(User.id == user_id))
        user = result.scalar_one_or_none()

        if not user:
            return []

        # Get active jobs
        result = await self.db.execute(
            select(Job)
            .where(Job.status == JobStatus.ACTIVE)
            .order_by(Job.created_at.desc())
        )
        all_jobs = result.scalars().all()

        # Calculate match scores
        scored_jobs = []
        for job in all_jobs:
            score = self._calculate_match_score(user, job)
            scored_jobs.append({
                "job": job,
                "match_score": score,
                "score_breakdown": self._get_score_breakdown(user, job)
            })

        # Sort by score and return top recommendations
        scored_jobs.sort(key=lambda x: x["match_score"], reverse=True)
        return scored_jobs[:limit]

    def _calculate_match_score(self, user: User, job: Job) -> float:
        """Calculate overall match score"""
        breakdown = self._get_score_breakdown(user, job)
        # Weighted average
        weights = {"skills": 0.4, "experience": 0.25, "salary": 0.2, "location": 0.15}
        return sum(breakdown[k] * weights[k] for k in weights)

    def _get_score_breakdown(self, user: User, job: Job) -> Dict[str, float]:
        """Get detailed score breakdown"""
        # Skill match
        user_skills = set(s.lower() for s in (user.skills or []))
        job_skills = set(s.lower() for s in (job.skills_required or []))
        skill_match = len(user_skills & job_skills) / max(len(job_skills), 1) if job_skills else 0.5

        # Experience match (simplified)
        exp_match = 0.8  # Default
        if user.experience_years:
            if job.salary_min and job.salary_min > 100000:
                exp_match = 0.9 if user.experience_years >= 3 else 0.5

        # Salary match
        salary_match = 0.5
        if user.desired_salary and job.salary_max:
            if user.desired_salary <= job.salary_max:
                salary_match = 0.9
            else:
                salary_match = 0.3

        # Location match
        location_match = 0.5
        if user.remote_preference and job.remote_allowed:
            location_match = 1.0
        elif user.location and job.location:
            if user.location.lower() in job.location.lower():
                location_match = 1.0

        return {
            "skills": skill_match,
            "experience": exp_match,
            "salary": salary_match,
            "location": location_match
        }

    async def get_candidate_matches(self, job_id: int, limit: int = 20) -> List[Dict[str, Any]]:
        """Get best matching candidates for a job (for recruiters)"""
        result = await self.db.execute(select(Job).where(Job.id == job_id))
        job = result.scalar_one_or_none()

        if not job:
            return []

        result = await self.db.execute(select(User))
        all_users = result.scalars().all()

        scored_candidates = []
        for user in all_users:
            if user.user_type.value != "job_seeker":
                continue
            score = self._calculate_match_score(user, job)
            scored_candidates.append({
                "user": user,
                "match_score": score,
                "breakdown": self._get_score_breakdown(user, job)
            })

        scored_candidates.sort(key=lambda x: x["match_score"], reverse=True)
        return scored_candidates[:limit]
