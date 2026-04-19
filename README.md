# Finjobsly - AI-Powered Job Platform

> Intelligent Talent Acquisition at the intersection of Global Fintech and AI

## Architecture Overview

Finjobsly is a production-ready AI-powered job platform featuring:

- **Stateful AI Career Agents**: Persistent AI agents that act as lifelong career advisors with long-term memory via RAG systems
- **Real-time Data Pipelines**: High-frequency job market data mining with automated normalization for niche sectors
- **Predictive Matching Engine**: Bridge between high-volume data and user profiles using advanced matching algorithms
- **Recruiter Dashboard**: Sophisticated real-time visualization dashboards for power users

## Tech Stack

### Backend
- **Python 3.11+** with **FastAPI**
- **Pydantic** for data validation
- **SQLAlchemy** for ORM
- **Redis** for caching and session management
- **Pinecone/Chroma** for vector storage and RAG
- **Celery** for async task processing
- **WebSockets** for real-time communication

### Frontend
- **Next.js 14** with App Router
- **React 18** with TypeScript
- **TailwindCSS** for styling
- **Recharts** for data visualization
- **Socket.io** for real-time updates

### Infrastructure
- **Docker** containers
- **MinIO** for object storage
- **PostgreSQL** for relational data

## Project Structure

```
finjobsly/
├── backend/
│   ├── app/
│   │   ├── api/          # API routes
│   │   ├── core/         # Core configuration
│   │   ├── models/       # Database models
│   │   ├── services/     # Business logic
│   │   ├── agents/       # AI agent system
│   │   └── pipelines/    # Data pipelines
│   └── tests/
├── frontend/
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Next.js pages
│   │   ├── lib/          # Utilities
│   │   └── styles/       # Global styles
│   └── public/
└── docs/
```

## Core Features

### 1. AI Career Agent System
- Persistent, stateful agents with RAG-powered memory
- Long-term career advice and job recommendations
- Contextual understanding of user career trajectory

### 2. Market Data Pipelines
- Real-time job posting aggregation
- Niche sector trend detection
- Automated normalization and categorization

### 3. Predictive Matching
- Skill-to-job matching algorithms
- Career progression predictions
- Salary trend analysis

### 4. Recruiter Dashboard
- Real-time analytics
- Candidate pipeline visualization
- Performance metrics

## Getting Started

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## License
Proprietary - Finjobsly Inc.