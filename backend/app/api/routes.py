"""API Routes"""
from fastapi import APIRouter, Depends, HTTPException, WebSocket, WebSocketDisconnect
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Optional
from pydantic import BaseModel, EmailStr

from app.core.database import get_db
from app.models.models import User, Job, Application, UserType, JobStatus, ApplicationStatus
from app.services.job_service import JobService
from app.services.agent_service import AgentService
from app.services.match_service import MatchService

api_router = APIRouter()


# Pydantic Schemas
class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: str
    user_type: UserType = UserType.JOB_SEEKER


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    email: str
    full_name: str
    user_type: UserType

    class Config:
        from_attributes = True


class JobCreate(BaseModel):
    title: str
    company: str
    description: str
    requirements: Optional[str] = None
    skills_required: List[str] = []
    salary_min: Optional[int] = None
    salary_max: Optional[int] = None
    location: Optional[str] = None
    remote_allowed: bool = False
    job_type: Optional[str] = "full-time"


class JobResponse(BaseModel):
    id: int
    title: str
    company: str
    description: str
    status: JobStatus

    class Config:
        from_attributes = True


class ApplicationCreate(BaseModel):
    job_id: int
    cover_letter: Optional[str] = None


class ApplicationResponse(BaseModel):
    id: int
    job_id: int
    status: ApplicationStatus
    match_score: Optional[float]

    class Config:
        from_attributes = True


class AgentMessage(BaseModel):
    message: str
    session_id: Optional[str] = None


class AgentResponse(BaseModel):
    response: str
    session_id: str
    insights: Optional[dict] = None


# Auth Endpoints
@api_router.post("/auth/register", response_model=UserResponse)
async def register(user: UserCreate, db: AsyncSession = Depends(get_db)):
    from app.services.auth_service import AuthService
    auth_service = AuthService(db)
    return await auth_service.register(user)


@api_router.post("/auth/login")
async def login(credentials: UserLogin, db: AsyncSession = Depends(get_db)):
    from app.services.auth_service import AuthService
    auth_service = AuthService(db)
    return await auth_service.login(credentials)


# Job Endpoints
@api_router.get("/jobs", response_model=List[JobResponse])
async def list_jobs(
    skip: int = 0,
    limit: int = 20,
    status: JobStatus = JobStatus.ACTIVE,
    db: AsyncSession = Depends(get_db)
):
    job_service = JobService(db)
    return await job_service.list_jobs(skip=skip, limit=limit, status=status)


@api_router.get("/jobs/{job_id}", response_model=JobResponse)
async def get_job(job_id: int, db: AsyncSession = Depends(get_db)):
    job_service = JobService(db)
    job = await job_service.get_job(job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job


@api_router.post("/jobs", response_model=JobResponse)
async def create_job(job: JobCreate, db: AsyncSession = Depends(get_db)):
    job_service = JobService(db)
    return await job_service.create_job(job)


@api_router.get("/jobs/recommended/{user_id}")
async def get_recommended_jobs(user_id: int, db: AsyncSession = Depends(get_db)):
    match_service = MatchService(db)
    return await match_service.get_recommended_jobs(user_id)


# Application Endpoints
@api_router.post("/applications", response_model=ApplicationResponse)
async def create_application(
    application: ApplicationCreate,
    user_id: int,
    db: AsyncSession = Depends(get_db)
):
    app_service = AgentService(db)
    return await app_service.create_application(application, user_id)


@api_router.get("/applications/user/{user_id}")
async def get_user_applications(user_id: int, db: AsyncSession = Depends(get_db)):
    app_service = AgentService(db)
    return await app_service.get_user_applications(user_id)


# AI Agent Endpoints
@api_router.post("/agent/chat", response_model=AgentResponse)
async def chat_with_agent(
    message: AgentMessage,
    user_id: int,
    db: AsyncSession = Depends(get_db)
):
    agent_service = AgentService(db)
    return await agent_service.chat(user_id, message.message, message.session_id)


@api_router.get("/agent/memory/{user_id}")
async def get_agent_memory(user_id: int, db: AsyncSession = Depends(get_db)):
    agent_service = AgentService(db)
    return await agent_service.get_memory_summary(user_id)


# Dashboard Endpoints (for Recruiters)
@api_router.get("/dashboard/stats/{user_id}")
async def get_dashboard_stats(user_id: int, db: AsyncSession = Depends(get_db)):
    from app.services.dashboard_service import DashboardService
    dashboard_service = DashboardService(db)
    return await dashboard_service.get_recruiter_stats(user_id)


@api_router.get("/dashboard/pipeline/{user_id}")
async def get_pipeline_view(user_id: int, db: AsyncSession = Depends(get_db)):
    from app.services.dashboard_service import DashboardService
    dashboard_service = DashboardService(db)
    return await dashboard_service.get_pipeline_view(user_id)


# Market Trends
@api_router.get("/trends/{sector}")
async def get_market_trends(sector: str, db: AsyncSession = Depends(get_db)):
    from app.services.market_service import MarketService
    market_service = MarketService(db)
    return await market_service.get_trends(sector)
