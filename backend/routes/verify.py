from fastapi import APIRouter, HTTPException, status

from models import Certificate
from schemas import CertificateVerify

router = APIRouter(prefix="/api/verify", tags=["Verification"])

@router.get("/{certificate_id}", response_model=CertificateVerify)
async def verify_certificate(certificate_id: str):
    """
    Public endpoint to verify a certificate
    Returns certificate details and validity status
    """
    certificate = await Certificate.find_one(Certificate.certificate_id == certificate_id)
    
    if not certificate:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Certificate not found"
        )
    
    # Format duration
    duration = f"{certificate.start_date.strftime('%B %d, %Y')} to {certificate.end_date.strftime('%B %d, %Y')}"
    
    return CertificateVerify(
        certificate_id=certificate.certificate_id,
        student_name=certificate.student_name,
        project_title=certificate.project_title,
        category=certificate.category,
        duration=duration,
        issue_date=certificate.issue_date,
        is_valid=certificate.is_valid,
        status="VALID" if certificate.is_valid else "REVOKED"
    )

