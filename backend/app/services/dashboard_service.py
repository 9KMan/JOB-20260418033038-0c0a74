"""Dashboard Service - Recruiter analytics and pipeline visualization"""
from typing import Dict, Any, List
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from datetime import datetime, timedelta

from app.models.models import User, Job, Application, ApplicationStatus


class DashboardService:
    """Real-time recruiter dashboard and analytics"""

    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_recruiter_stats(self, user_id: int) -> Dict[str, Any]:
        """Get comprehensive recruiter statistics"""
        # Count jobs posted by recruiter
        result = await self.db.execute(
            select(func.count(Job.id)).where(Job.recruiter_id == user_id)
        )
        total_jobs = result.scalar() or 0

        # Count active jobs
        result = await self.db.execute(
            select(func.count(Job.id))
            .where(Job.recruiter_id == user_id)
            .where(Job.status == "active")
        )
        active_jobs = result.scalar() or 0

        # Count total applications across all recruiter jobs
        result = await self.db.execute(
            select(func.count(Application.id))
            .join(Job)
            .where(Job.recruiter_id == user_id)
        )
        total_applications = result.scalar() or 0

        # Count applications by status
        status_counts = {}
        for status in ApplicationStatus:
            result = await self.db.execute(
                select(func.count(Application.id))
                .join(Job)
                .where(Job.recruiter_id == user_id)
                .where(Application.status == status)
            )
            status_counts[status.value] = result.scalar() or 0

        # Calculate average match score
        result = await self.db.execute(
            select(func.avg(Application.match_score))
            .join(Job)
            .where(Job.recruiter_id == user_id)
        )
        avg_match_score = result.scalar() or 0

        # Recent activity (last 7 days)
        week_ago = datetime.utcnow() - timedelta(days=7)
        result = await self.db.execute(
            select(func.count(Application.id))
            .join(Job)
            .where(Job.recruiter_id == user_id)
            .where(Application.applied_at >= week_ago)
        )
        recent_applications = result.scalar() or 0

        return {
            "total_jobs": total_jobs,
            "active_jobs": active_jobs,
            "total_applications": total_applications,
            "applications_by_status": status_counts,
            "average_match_score": round(avg_match_score, 1) if avg_match_score else 0,
            "recent_applications": recent_applications,
            "timeframe": "last_7_days"
        }

    async def get_pipeline_view(self, user_id: int) -> Dict[str, Any]:
        """Get candidate pipeline visualization data"""
        # Get all jobs for recruiter
        result = await self.db.execute(
            select(Job).where(Job.recruiter_id == user_id)
        )
        jobs = result.scalars().all()

        pipeline_data = []
        for job in jobs:
            # Get applications for each job with applicant info
            result = await self.db.execute(
                select(Application, User)
                .join(User)
                .where(Application.job_id == job.id)
                .order_by(Application.match_score.desc())
            )
            applications = result.all()

            job_pipeline = {
                "job_id": job.id,
                "job_title": job.title,
                "total_candidates": len(applications),
                "stages": {
                    "pending": 0,
                    "reviewing": 0,
                    "interviewed": 0,
                    "offered": 0,
                    "rejected": 0
                },
                "candidates": []
            }

            for app, user in applications:
                job_pipeline["stages"][app.status.value] += 1
                job_pipeline["candidates"].append({
                    "id": app.id,
                    "name": user.full_name,
                    "email": user.email,
                    "current_title": user.current_title,
                    "match_score": app.match_score,
                    "status": app.status.value,
                    "applied_at": app.applied_at.isoformat() if app.applied_at else None
                })

            pipeline_data.append(job_pipeline)

        # Calculate pipeline summary
        summary = {
            "total_candidates": sum(p["total_candidates"] for p in pipeline_data),
            "total_in_review": sum(p["stages"]["reviewing"] for p in pipeline_data),
            "total_interviewed": sum(p["stages"]["interviewed"] for p in pipeline_data),
            "total_offers": sum(p["stages"]["offered"] for p in pipeline_data),
            "conversion_rates": self._calculate_conversion_rates(pipeline_data)
        }

        return {
            "jobs": pipeline_data,
            "summary": summary
        }

    def _calculate_conversion_rates(self, pipeline_data: List[Dict]) -> Dict[str, float]:
        """Calculate stage-to-stage conversion rates"""
        total = sum(p["total_candidates"] for p in pipeline_data)
        if total == 0:
            return {"application_to_review": 0, "review_to_interview": 0, "interview_to_offer": 0}

        reviewed = sum(p["stages"]["reviewing"] for p in pipeline_data) + \
                   sum(p["stages"]["interviewed"] for p in pipeline_data) + \
                   sum(p["stages"]["offered"] for p in pipeline_data) + \
                   sum(p["stages"]["rejected"] for p in pipeline_data)

        interviewed = sum(p["stages"]["interviewed"] for p in pipeline_data) + \
                      sum(p["stages"]["offered"] for p in pipeline_data) + \
                      sum(p["stages"]["rejected"] for p in pipeline_data)

        offered = sum(p["stages"]["offered"] for p in pipeline_data)

        return {
            "application_to_review": round(reviewed / total * 100, 1) if total > 0 else 0,
            "review_to_interview": round(interviewed / reviewed * 100, 1) if reviewed > 0 else 0,
            "interview_to_offer": round(offered / interviewed * 100, 1) if interviewed > 0 else 0
        }

    async def get_time_series_data(self, user_id: int, days: int = 30) -> Dict[str, List]:
        """Get time-series data for charts"""
        start_date = datetime.utcnow() - timedelta(days=days)

        # This would aggregate application data by day
        # For now, return placeholder structure
        return {
            "dates": [],
            "applications": [],
            "views": [],
            "hires": []
        }
