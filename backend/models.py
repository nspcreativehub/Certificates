from typing import Optional
from datetime import datetime
from beanie import Document, Indexed
from pydantic import Field

class AdminUser(Document):
    email: Indexed(str, unique=True)
    password_hash: str
    name: str
    created_at: datetime = Field(default_factory=datetime.now)

    class Settings:
        name = "admin_users"

class Certificate(Document):
    certificate_id: Indexed(str, unique=True)
    student_name: str
    project_title: str
    category: str  # Developer, Data Analyst, AI-ML
    start_date: datetime
    end_date: datetime
    technologies: str
    instructor_name: str
    issue_date: datetime
    pdf_path: Optional[str] = None
    is_valid: bool = True
    created_at: datetime = Field(default_factory=datetime.now)

    class Settings:
        name = "certificates"

