"""Database Models"""
from datetime import datetime
from typing import Optional, List
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, JSON, Boolean, Float, Enum as SQLEnum
from sqlalchemy.orm import relationship
import enum

from app.core.database import Base


class UserType(str, enum.Enum):
    JOB_SEEKER = "job_seeker"
    RECRUITER = "recruiter"
    ADMIN = "admin"


class JobStatus(str, enum.Enum):
    ACTIVE = "active"
    CLOSED = "closed"
    DRAFT = "draft"


class ApplicationStatus(str, enum.Enum):
    PENDING = "pending"
    REVIEWING = "reviewing"
    INTERVIEWED = "interviewed"
    OFFERED = "offered"
    REJECTED = "rejected"


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255))
    user_type = Column(SQLEnum(UserType), default=UserType.JOB_SEEKER)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Profile fields
    skills = Column(JSON, default=list)
    experience_years = Column(Float, default=0)
    current_title = Column(String(255))
    desired_title = Column(String(255))
    desired_salary = Column(Integer)
    location = Column(String(255))
    remote_preference = Column(Boolean, default=False)

    # AI Agent memory
    agent_memory_id = Column(String(255), nullable=True)
    career_goals = Column(Text)
    resume_text = Column(Text)

    # Relationships
    jobs = relationship("Job", back_populates="recruiter")
    applications = relationship("Application", back_populates="applicant")


class Job(Base):
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    company = Column(String(255), nullable=False)
    description = Column(Text, nullable=False)
    requirements = Column(Text)
    skills_required = Column(JSON, default=list)
    salary_min = Column(Integer)
    salary_max = Column(Integer)
    location = Column(String(255))
    remote_allowed = Column(Boolean, default=False)
    job_type = Column(String(50))  # full-time, contract, etc.
    status = Column(SQLEnum(JobStatus), default=JobStatus.ACTIVE)
    source_url = Column(String(500))
    source_name = Column(String(100))

    # AI-enriched fields
    normalized_sector = Column(String(100))
    market_trend_score = Column(Float)
    candidate_match_scores = Column(JSON, default=dict)

    recruiter_id = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    recruiter = relationship("User", back_populates="jobs")
    applications = relationship("Application", back_populates="job")


class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)
    job_id = Column(Integer, ForeignKey("jobs.id"), nullable=False)
    applicant_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    status = Column(SQLEnum(ApplicationStatus), default=ApplicationStatus.PENDING)
    cover_letter = Column(Text)
    resume_url = Column(String(500))

    # AI matching
    match_score = Column(Float)
    ai_insights = Column(JSON, default=dict)

    applied_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    job = relationship("Job", back_populates="applications")
    applicant = relationship("User", back_populates="applications")


class AgentMemory(Base):
    __tablename__ = "agent_memories"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    vector_id = Column(String(255))  # Pinecone/Chroma ID
    memory_type = Column(String(50))  # career_advice, job_interaction, skill_update, etc.
    content = Column(Text)
    metadata = Column(JSON, default=dict)
    importance_score = Column(Float, default=0.5)
    created_at = Column(DateTime, default=datetime.utcnow)


class MarketTrend(Base):
    __tablename__ = "market_trends"

    id = Column(Integer, primary_key=True, index=True)
    sector = Column(String(100), index=True)
    skill_keywords = Column(JSON, default=list)
    demand_score = Column(Float)
    salary_trend = Column(Float)  # percentage change
    volume_delta = Column(Float)  # percentage change in job volume
    recorded_at = Column(DateTime, default=datetime.utcnow)
    source_data = Column(JSON, default=dict)


class Conversation(Base):
    __tablename__ = "conversations"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    agent_id = Column(String(100))
    messages = Column(JSON, default=list)  # [{role, content, timestamp}]
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
