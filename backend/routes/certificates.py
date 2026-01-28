from datetime import date, datetime
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import FileResponse


from models import Certificate
from schemas import CertificateCreate, CertificateResponse, DashboardStats
from routes.auth import get_current_admin
from services.cert_id import generate_unique_certificate_id
from services.pdf_generator import generate_certificate_pdf

router = APIRouter(prefix="/api/certificates", tags=["Certificates"])

@router.get("/stats", response_model=DashboardStats)
async def get_dashboard_stats(
    current_admin = Depends(get_current_admin)
):
    """Get dashboard statistics"""
    today = datetime.now().date()
    # Beanie query for today needing datetime range usually, but let's simplify for now
    # We will fetch all and filter in python for complex date logic or use aggregation if needed
    # For simplicity in this non-aggregation step:
    
    start_of_day = datetime.combine(today, datetime.min.time())
    start_of_month = datetime.combine(today.replace(day=1), datetime.min.time())
    
    total = await Certificate.count()
    today_count = await Certificate.find(Certificate.created_at >= start_of_day).count()
    month_count = await Certificate.find(Certificate.created_at >= start_of_month).count()
    
    # Category breakdown - using aggregation
    pipeline = [
        {"$group": {"_id": "$category", "count": {"$sum": 1}}}
    ]
    categories = await Certificate.aggregate(pipeline).to_list()
    
    categories_breakdown = {item["_id"]: item["count"] for item in categories}
    
    return DashboardStats(
        total_certificates=total,
        certificates_today=today_count,
        certificates_this_month=month_count,
        categories_breakdown=categories_breakdown
    )

@router.get("/", response_model=List[CertificateResponse])
async def list_certificates(
    skip: int = 0,
    limit: int = 100,
    current_admin = Depends(get_current_admin)
):
    """List all certificates"""
    certificates = await Certificate.find_all().sort("-created_at").skip(skip).limit(limit).to_list()
    return certificates

@router.post("/generate", response_model=CertificateResponse)
async def generate_certificate(
    cert_data: CertificateCreate,
    current_admin = Depends(get_current_admin)
):
    """Generate a new certificate with PDF"""
    # Generate unique certificate ID
    certificate_id = await generate_unique_certificate_id(cert_data.category)
    issue_date = datetime.now()
    
    # Generate PDF
    # Note: pdf_generator might still be synchronous (uses ReportLab). 
    # If it blocks too long, should be run in run_in_executor, but for now it's fine.
    pdf_path = generate_certificate_pdf(
        certificate_id=certificate_id,
        student_name=cert_data.student_name,
        project_title=cert_data.project_title,
        category=cert_data.category,
        start_date=cert_data.start_date.date(), # Convert datetime to date for PDF if needed
        end_date=cert_data.end_date.date(),
        technologies=cert_data.technologies,
        instructor_name=cert_data.instructor_name,
        issue_date=issue_date.date()
    )
    
    # Create database record
    new_certificate = Certificate(
        certificate_id=certificate_id,
        student_name=cert_data.student_name,
        project_title=cert_data.project_title,
        category=cert_data.category,
        start_date=cert_data.start_date,
        end_date=cert_data.end_date,
        technologies=cert_data.technologies,
        instructor_name=cert_data.instructor_name,
        issue_date=issue_date,
        pdf_path=pdf_path,
        is_valid=True
    )
    
    await new_certificate.insert()
    
    return new_certificate

@router.get("/{certificate_id}", response_model=CertificateResponse)
async def get_certificate(
    certificate_id: str,
    current_admin = Depends(get_current_admin)
):
    """Get certificate by ID"""
    certificate = await Certificate.find_one(Certificate.certificate_id == certificate_id)
    
    if not certificate:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Certificate not found"
        )
    
    return certificate

@router.delete("/{certificate_id}")
async def revoke_certificate(
    certificate_id: str,
    current_admin = Depends(get_current_admin)
):
    """Revoke a certificate (mark as invalid)"""
    certificate = await Certificate.find_one(Certificate.certificate_id == certificate_id)
    
    if not certificate:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Certificate not found"
        )
    
    certificate.is_valid = False
    await certificate.save()
    
    return {"message": "Certificate revoked successfully"}

@router.get("/download/{certificate_id}")
async def download_certificate(
    certificate_id: str
):
    """Download certificate PDF"""
    certificate = await Certificate.find_one(Certificate.certificate_id == certificate_id)
    
    if not certificate or not certificate.pdf_path:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Certificate not found"
        )
    
    return FileResponse(
        certificate.pdf_path,
        media_type="application/pdf",
        filename=f"{certificate_id}.pdf"
    )

