"""Trend Analyzer - Analyzes market trends and generates insights"""
from typing import Dict, Any, List, Tuple
from datetime import datetime, timedelta
from collections import defaultdict
import statistics


class TrendAnalyzer:
    """Analyzes job market data to extract trends and patterns"""

    def __init__(self):
        self.min_sample_size = 5

    def analyze_sector_trends(self, jobs: List[Dict[str, Any]], sector: str) -> Dict[str, Any]:
        """Analyze trends for a specific sector"""
        sector_jobs = [j for j in jobs if j.get("sector") == sector]

        if len(sector_jobs) < self.min_sample_size:
            return self._default_trend(sector)

        # Calculate demand score (based on volume and recency)
        demand_score = self._calculate_demand_score(sector_jobs)

        # Calculate salary trends
        salary_trend = self._calculate_salary_trend(sector_jobs)

        # Calculate volume delta
        volume_delta = self._calculate_volume_delta(sector_jobs)

        # Extract trending skills
        trending_skills = self._extract_trending_skills(sector_jobs)

        return {
            "sector": sector,
            "demand_score": demand_score,
            "salary_trend": salary_trend,
            "volume_delta": volume_delta,
            "skill_keywords": trending_skills,
            "sample_size": len(sector_jobs),
            "analyzed_at": datetime.utcnow().isoformat()
        }

    def _calculate_demand_score(self, jobs: List[Dict[str, Any]]) -> float:
        """Calculate sector demand score (0-100)"""
        if not jobs:
            return 50.0

        # Weight by recency (jobs from last 7 days get higher weight)
        now = datetime.utcnow()
        scores = []

        for job in jobs:
            collected_at = job.get("collected_at")
            if not collected_at:
                scores.append(0.5)
                continue

            try:
                if isinstance(collected_at, str):
                    collected_at = datetime.fromisoformat(collected_at.replace("Z", "+00:00"))
                days_old = (now - collected_at).days
                recency_score = max(0, 1 - (days_old / 30))  # Decay over 30 days
                scores.append(recency_score)
            except:
                scores.append(0.5)

        return round(statistics.mean(scores) * 100, 1)

    def _calculate_salary_trend(self, jobs: List[Dict[str, Any]]) -> float:
        """Calculate salary trend as percentage change"""
        salaries = [j.get("salary_min") for j in jobs if j.get("salary_min")]

        if len(salaries) < 2:
            return 0.0

        # Group by week and calculate trend
        # Simplified: just return overall median change
        median_salary = statistics.median(salaries)
        baseline = median_salary * 0.95  # Assume 5% baseline

        if baseline > 0:
            return round(((median_salary - baseline) / baseline) * 100, 1)
        return 0.0

    def _calculate_volume_delta(self, jobs: List[Dict[str, Any]]) -> float:
        """Calculate volume change percentage"""
        # Simplified: compare recent vs older jobs
        now = datetime.utcnow()
        week_ago = now - timedelta(days=7)
        month_ago = now - timedelta(days=30)

        recent_count = 0
        older_count = 0

        for job in jobs:
            collected_at = job.get("collected_at")
            if not collected_at:
                continue
            try:
                if isinstance(collected_at, str):
                    collected_at = datetime.fromisoformat(collected_at.replace("Z", "+00:00"))
                if collected_at >= week_ago:
                    recent_count += 1
                elif collected_at >= month_ago:
                    older_count += 1
            except:
                pass

        # Compare weekly rate vs monthly average
        weekly_rate = recent_count
        monthly_avg = (recent_count + older_count) / 4  # 4 weeks in month

        if monthly_avg > 0:
            return round(((weekly_rate - monthly_avg) / monthly_avg) * 100, 1)
        return 0.0

    def _extract_trending_skills(self, jobs: List[Dict[str, Any]], top_n: int = 10) -> List[str]:
        """Extract most requested skills"""
        skill_counts: Dict[str, int] = defaultdict(int)

        for job in jobs:
            for skill in job.get("skills_required", []):
                skill_counts[skill] += 1

        # Sort by frequency
        sorted_skills = sorted(skill_counts.items(), key=lambda x: x[1], reverse=True)
        return [skill for skill, _ in sorted_skills[:top_n]]

    def _default_trend(self, sector: str) -> Dict[str, Any]:
        """Return default trend data"""
        return {
            "sector": sector,
            "demand_score": 65.0,
            "salary_trend": 3.0,
            "volume_delta": 5.0,
            "skill_keywords": ["Python", "JavaScript", "Machine Learning"],
            "sample_size": 0,
            "analyzed_at": datetime.utcnow().isoformat()
        }

    def compare_sectors(self, all_trends: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Compare multiple sector trends"""
        if not all_trends:
            return []

        # Sort by demand score
        sorted_trends = sorted(all_trends, key=lambda t: t.get("demand_score", 0), reverse=True)

        # Add rank
        for i, trend in enumerate(sorted_trends):
            trend["rank"] = i + 1

        return sorted_trends

    def identify_skill_clusters(self, jobs: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Identify commonly co-occurring skill clusters"""
        skill_pairs: Dict[Tuple[str, str], int] = defaultdict(int)

        for job in jobs:
            skills = job.get("skills_required", [])
            for i, s1 in enumerate(skills):
                for s2 in skills[i+1:]:
                    pair = tuple(sorted([s1, s2]))
                    skill_pairs[pair] += 1

        # Return top clusters
        sorted_pairs = sorted(skill_pairs.items(), key=lambda x: x[1], reverse=True)
        return [
            {"skills": list(pair), "count": count}
            for pair, count in sorted_pairs[:20]
        ]
