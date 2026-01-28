import qrcode
from io import BytesIO
from PIL import Image
from config import get_settings

settings = get_settings()

def generate_qr_code(certificate_id: str) -> Image.Image:
    """
    Generate QR code that points to verification URL
    Returns PIL Image object
    """
    verification_url = f"{settings.ONLINE_VERIFY_URL}/verify?id={certificate_id}"
    
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=10,
        border=2,
    )
    qr.add_data(verification_url)
    qr.make(fit=True)
    
    # Create QR code image with navy blue color
    qr_image = qr.make_image(fill_color="#1a365d", back_color="white")
    
    return qr_image.get_image()

def get_qr_code_bytes(certificate_id: str) -> bytes:
    """
    Generate QR code and return as bytes for embedding in PDF
    """
    qr_image = generate_qr_code(certificate_id)
    buffer = BytesIO()
    qr_image.save(buffer, format="PNG")
    buffer.seek(0)
    return buffer.getvalue()
