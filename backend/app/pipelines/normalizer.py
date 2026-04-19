"""Market Normalizer - Normalizes and categorizes job market data"""
from typing import Dict, Any, List, Set
import re
from datetime import datetime


class MarketNormalizer:
    """Normalizes job data from multiple sources into standardized format"""

    # Fintech and AI sector keywords
    SECTOR_KEYWORDS = {
        "fintech": ["payment", "banking", "lending", "wealth", "insurtech", "regtech", "crypto", "trading"],
        "ai_ml": ["machine learning", "deep learning", "nlp", "computer vision", "ai", "artificial intelligence"],
        "blockchain": ["blockchain", "web3", "defi", "smart contract", "solidity", "nft"],
        "data": ["data science", "analytics", "big data", "data engineering", "bi"],
        "cloud": ["aws", "azure", "gcp", "cloud", "infrastructure", "devops"]
    }

    # Skill normalization mapping
    SKILL_ALIASES = {
        "js": "javascript",
        "ts": "typescript",
        "py": "python",
        "ml": "machine learning",
        "ai": "artificial intelligence",
        "dl": "deep learning",
        "nlp": "natural language processing",
        "cv": "computer vision",
        "react.js": "react",
        "reactjs": "react",
        "node.js": "nodejs",
        "nodejs": "nodejs",
        "postgres": "postgresql",
        "postgresdb": "postgresql",
        "k8s": "kubernetes",
    }

    def normalize_job(self, raw_job: Dict[str, Any]) -> Dict[str, Any]:
        """Normalize a single job posting"""
        normalized = {
            "title": self._normalize_title(raw_job.get("title", "")),
            "company": raw_job.get("company", "").strip(),
            "description": raw_job.get("description", "").strip(),
            "requirements": raw_job.get("requirements", "").strip(),
            "location": self._normalize_location(raw_job.get("location", "")),
            "remote_allowed": self._detect_remote(raw_job),
            "skills_required": self._normalize_skills(raw_job.get("skills", [])),
            "sector": self._detect_sector(raw_job),
            "salary_min": self._normalize_salary(raw_job.get("salary_min")),
            "salary_max": self._normalize_salary(raw_job.get("salary_max")),
            "job_type": self._normalize_job_type(raw_job.get("job_type", "")),
            "source_name": raw_job.get("source", "unknown"),
            "source_url": raw_job.get("url", ""),
            "collected_at": datetime.utcnow().isoformat()
        }
        return normalized

    def _normalize_title(self, title: str) -> str:
        """Normalize job title"""
        if not title:
            return "Unknown Position"
        # Title case for consistency
        title = title.strip().title()
        return title

    def _normalize_location(self, location: str) -> str:
        """Normalize location string"""
        if not location:
            return "Remote"
        location = location.strip()

        # Detect remote indicators
        remote_indicators = ["remote", "anywhere", "work from home", "wfh"]
        if any(r in location.lower() for r in remote_indicators):
            return "Remote"

        return location

    def _detect_remote(self, job: Dict[str, Any]) -> bool:
        """Detect if job allows remote work"""
        title = job.get("title", "").lower()
        location = job.get("location", "").lower()
        description = job.get("description", "").lower()

        remote_keywords = ["remote", "anywhere", "work from home", "wfh", "distributed"]

        for field in [title, location, description]:
            if any(rk in field for rk in remote_keywords):
                return True

        return False

    def _normalize_skills(self, skills: List[str]) -> List[str]:
        """Normalize skill names"""
        if not skills:
            return []

        normalized = []
        seen: Set[str] = set()

        for skill in skills:
            skill_lower = skill.lower().strip()

            # Check aliases
            if skill_lower in self.SKILL_ALIASES:
                skill_lower = self.SKILL_ALIASES[skill_lower]

            # Skip duplicates
            if skill_lower not in seen:
                seen.add(skill_lower)
                normalized.append(skill_lower)

        return normalized

    def _detect_sector(self, job: Dict[str, Any]) -> str:
        """Detect the sector/industry for a job"""
        text = (
            job.get("title", "") + " " +
            job.get("description", "") + " " +
            job.get("requirements", "")
        ).lower()

        sector_scores: Dict[str, int] = {}

        for sector, keywords in self.SECTOR_KEYWORDS.items():
            score = sum(1 for kw in keywords if kw in text)
            if score > 0:
                sector_scores[sector] = score

        if sector_scores:
            return max(sector_scores, key=sector_scores.get)
        return "general"

    def _normalize_salary(self, salary: Any) -> Optional[int]:
        """Normalize salary to integer"""
        if not salary:
            return None

        if isinstance(salary, int):
            return salary

        # Remove currency symbols and commas
        salary_str = str(salary).replace("$", "").replace(",", "").strip()

        # Extract numeric value
        match = re.search(r"(\d+)", salary_str)
        if match:
            value = int(match.group(1))
            # Assume annual if small number (e.g., 100 = $100k)
            if value < 1000:
                value *= 1000
            return value

        return None

    def _normalize_job_type(self, job_type: str) -> str:
        """Normalize job type"""
        if not job_type:
            return "full-time"

        job_type = job_type.lower().strip()

        type_mapping = {
            "full time": "full-time",
            "fulltime": "full-time",
            "part time": "part-time",
            "parttime": "part-time",
            "contractor": "contract",
            "freelance": "contract",
            "temporary": "contract"
        }

        return type_mapping.get(job_type, job_type)

    def batch_normalize(self, raw_jobs: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Normalize a batch of jobs"""
        return [self.normalize_job(job) for job in raw_jobs]
