"""Market Service - Job market data and trend analysis"""
from typing import Dict, Any, List, Optional
from sqlalchemy import select, desc
from sqlalchemy.ext.asyncio import AsyncSession
from datetime import datetime, timedelta

from app.models.models import MarketTrend, Job


class MarketService:
    """Real-time market data and trend analysis"""

    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_trends(self, sector: str, days: int = 30) -> Dict[str, Any]:
        """Get market trends for a sector"""
        start_date = datetime.utcnow() - timedelta(days=days)

        result = await self.db.execute(
            select(MarketTrend)
            .where(MarketTrend.sector == sector)
            .where(MarketTrend.recorded_at >= start_date)
            .order_by(desc(MarketTrend.recorded_at))
        )
        trends = result.scalars().all()

        if not trends:
            return self._get_default_trends(sector)

        latest = trends[0]

        return {
            "sector": sector,
            "demand_score": latest.demand_score,
            "salary_trend": latest.salary_trend,
            "volume_delta": latest.volume_delta,
            "top_skills": latest.skill_keywords[:10] if latest.skill_keywords else [],
            "recorded_at": latest.recorded_at.isoformat() if latest.recorded_at else None,
            "historical": [
                {
                    "date": t.recorded_at.isoformat(),
                    "demand_score": t.demand_score,
                    "salary_trend": t.salary_trend
                }
                for t in trends[:30]
            ]
        }

    def _get_default_trends(self, sector: str) -> Dict[str, Any]:
        """Return default trends when no data available"""
        return {
            "sector": sector,
            "demand_score": 75.0,
            "salary_trend": 5.2,
            "volume_delta": 12.3,
            "top_skills": ["Python", "Machine Learning", "Data Analysis", "AI", "Fintech"],
            "recorded_at": datetime.utcnow().isoformat(),
            "historical": []
        }

    async def get_sector_comparison(self) -> List[Dict[str, Any]]:
        """Compare demand across sectors"""
        sectors = ["fintech", "ai-ml", "blockchain", "payments", "insurtech", "wealthtech"]
        comparison = []

        for sector in sectors:
            result = await self.db.execute(
                select(MarketTrend)
                .where(MarketTrend.sector == sector)
                .order_by(desc(MarketTrend.recorded_at))
                .limit(1)
            )
            trend = result.scalar_one_or_none()

            comparison.append({
                "sector": sector,
                "demand_score": trend.demand_score if trend else 70.0,
                "salary_trend": trend.salary_trend if trend else 3.5,
                "volume_delta": trend.volume_delta if trend else 8.0
            })

        return comparison

    async def get_salary_benchmarks(self, title: str, location: Optional[str] = None) -> Dict[str, Any]:
        """Get salary benchmarks for a job title"""
        # Query jobs with similar titles
        result = await self.db.execute(
            select(Job)
            .where(Job.title.ilike(f"%{title}%"))
            .where(Job.status == "active")
        )
        jobs = result.scalars().all()

        if not jobs:
            return {
                "title": title,
                "min_salary": 80000,
                "median_salary": 100000,
                "max_salary": 150000,
                "sample_size": 0
            }

        salaries = [j.salary_min for j in jobs if j.salary_min]
        if not salaries:
            return {
                "title": title,
                "min_salary": 80000,
                "median_salary": 100000,
                "max_salary": 150000,
                "sample_size": 0
            }

        salaries.sort()
        return {
            "title": title,
            "min_salary": min(salaries),
            "median_salary": salaries[len(salaries) // 2],
            "max_salary": max(salaries),
            "sample_size": len(salaries)
        }

    async def record_trend(self, sector: str, demand_score: float, salary_trend: float,
                          volume_delta: float, skill_keywords: List[str]) -> MarketTrend:
        """Record a new market trend data point"""
        trend = MarketTrend(
            sector=sector,
            demand_score=demand_score,
            salary_trend=salary_trend,
            volume_delta=volume_delta,
            skill_keywords=skill_keywords,
            source_data={"recorded_by": "system"}
        )
        self.db.add(trend)
        await self.db.flush()
        await self.db.refresh(trend)
        return trend
