from pydantic import BaseModel, EmailStr, Field
from datetime import date, datetime
from typing import Optional, Any
from beanie import PydanticObjectId

# Auth Schemas
class AdminLogin(BaseModel):
    email: EmailStr
    password: str

class AdminCreate(BaseModel):
    email: EmailStr
    password: str
    name: str

class AdminResponse(BaseModel):
    id: PydanticObjectId = Field(alias="_id")
    email: str
    name: str
    created_at: datetime
    
    class Config:
        populate_by_name = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# Certificate Schemas
class CertificateCreate(BaseModel):
    student_name: str
    project_title: str
    category: str  # Developer, Data Analyst, AI-ML
    start_date: datetime
    end_date: datetime
    technologies: str
    instructor_name: str

class CertificateResponse(BaseModel):
    id: PydanticObjectId = Field(alias="_id")
    certificate_id: str
    student_name: str
    project_title: str
    category: str
    start_date: datetime
    end_date: datetime
    technologies: str
    instructor_name: str
    issue_date: datetime
    pdf_path: Optional[str]
    is_valid: bool
    created_at: datetime
    
    class Config:
        populate_by_name = True


class CertificateVerify(BaseModel):
    certificate_id: str
    student_name: str
    project_title: str
    category: str
    duration: str
    issue_date: date
    is_valid: bool
    status: str  # VALID or INVALID

class DashboardStats(BaseModel):
    total_certificates: int
    certificates_today: int
    certificates_this_month: int
    categories_breakdown: dict
