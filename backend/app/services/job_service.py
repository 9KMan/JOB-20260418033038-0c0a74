"""Job Service - Business logic for job operations"""
from typing import List, Optional
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from datetime import datetime

from app.models.models import Job, JobStatus


class JobService:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def list_jobs(self, skip: int = 0, limit: int = 20, status: JobStatus = JobStatus.ACTIVE) -> List[Job]:
        result = await self.db.execute(
            select(Job)
            .where(Job.status == status)
            .order_by(Job.created_at.desc())
            .offset(skip)
            .limit(limit)
        )
        return result.scalars().all()

    async def get_job(self, job_id: int) -> Optional[Job]:
        result = await self.db.execute(select(Job).where(Job.id == job_id))
        return result.scalar_one_or_none()

    async def create_job(self, job_data) -> Job:
        job = Job(
            title=job_data.title,
            company=job_data.company,
            description=job_data.description,
            requirements=job_data.requirements,
            skills_required=job_data.skills_required,
            salary_min=job_data.salary_min,
            salary_max=job_data.salary_max,
            location=job_data.location,
            remote_allowed=job_data.remote_allowed,
            job_type=job_data.job_type,
            status=JobStatus.ACTIVE,
            source_name="direct"
        )
        self.db.add(job)
        await self.db.flush()
        await self.db.refresh(job)
        return job

    async def update_job(self, job_id: int, job_data) -> Optional[Job]:
        job = await self.get_job(job_id)
        if not job:
            return None

        for key, value in job_data.dict(exclude_unset=True).items():
            setattr(job, key, value)

        job.updated_at = datetime.utcnow()
        await self.db.flush()
        await self.db.refresh(job)
        return job

    async def close_job(self, job_id: int) -> Optional[Job]:
        job = await self.get_job(job_id)
        if not job:
            return None
        job.status = JobStatus.CLOSED
        job.updated_at = datetime.utcnow()
        await self.db.flush()
        return job

    async def search_jobs(self, query: str, filters: dict = None) -> List[Job]:
        # Implement full-text search with filters
        result = await self.db.execute(
            select(Job)
            .where(Job.status == JobStatus.ACTIVE)
            .order_by(Job.created_at.desc())
        )
        return result.scalars().all()
