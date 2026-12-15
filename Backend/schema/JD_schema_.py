from pydantic import BaseModel
from typing import Optional


class Experience(BaseModel):
    minimum: Optional[int] = None
    maximum: Optional[int] = None


class JobDescription(BaseModel):

    job_title: Optional[str] = None
    company: Optional[str] = None
    location: Optional[str] = None

    experience: Experience = Experience()

    required_skills: list[str] = []
    preferred_skills: list[str] = []
    responsibilities: list[str] = []
    qualifications: list[str] = []

    education: Optional[str] = None
    employment_type: Optional[str] = None
    salary_range: Optional[str] = None
    job_description: Optional[str] = None