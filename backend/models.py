from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List, Dict, Any
from datetime import datetime

# Auth Models
class UserSignup(BaseModel):
    full_name: str
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: str
    full_name: str
    email: str
    is_premium: bool = False
    credits: int = 1000
    created_at: datetime

# Resume Models
class ExperienceItem(BaseModel):
    company: str = ""
    role: str = ""
    start_date: str = ""
    end_date: str = ""
    description: str = ""

class EducationItem(BaseModel):
    institution: str = ""
    degree: str = ""
    field: str = ""
    year: str = ""

class ParsedResume(BaseModel):
    full_name: str = ""
    email: str = ""
    phone: str = ""
    location: str = ""
    current_role: str = ""
    years_experience: float = 0
    summary: str = ""
    skills: List[str] = []
    experience: List[Dict] = []
    education: List[Dict] = []

# Job Models
class JobFilters(BaseModel):
    search: Optional[str] = None
    job_type: Optional[str] = None
    location: Optional[str] = None
    min_salary: Optional[int] = None
    max_salary: Optional[int] = None

# Profile Models
class ProfileUpdate(BaseModel):
    full_name: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    target_role: Optional[str] = None
    goals: Optional[str] = None
    current_situation: Optional[str] = None

# Credits Models
class SpendCredits(BaseModel):
    amount: int
    reason: str
    job_id: Optional[str] = None

# Coach Models
class ChatMessage(BaseModel):
    message: str
    session_id: Optional[str] = None

# Token
class Token(BaseModel):
    access_token: str
    token_type: str
    user: dict
