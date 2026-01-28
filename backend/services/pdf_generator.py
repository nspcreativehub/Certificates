import os
from io import BytesIO
from datetime import date
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm, cm
from reportlab.lib.colors import HexColor
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from PIL import Image

from services.qr_generator import generate_qr_code

# Colors
NAVY_BLUE = HexColor("#1a365d")
GOLD = HexColor("#c9a227")
DARK_GOLD = HexColor("#9a7b1a")
LIGHT_GOLD = HexColor("#f4e4b5")
WHITE = HexColor("#ffffff")
LIGHT_GRAY = HexColor("#f8f9fa")

# Paths
STORAGE_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "storage", "certificates")
ASSETS_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "assets")
STAMP_PATH = os.path.join(ASSETS_DIR, "ChatGPT Image Jan 3, 2026, 05_52_29 PM.png")  # Novantix Stamp
LOGO_PATH = os.path.join(ASSETS_DIR, "ChatGPT Image Jan 3, 2026, 05_52_34 PM.png")  # Novantix Logo
WATERMARK_PATH = os.path.join(ASSETS_DIR, "ChatGPT Image Jan 3, 2026, 05_54_41 PM.png")  # Novantix Watermark

os.makedirs(STORAGE_DIR, exist_ok=True)

# Standard QR Size for all corners
QR_SIZE = 20*mm

def draw_certificate_background(c, width, height):
    """Draw premium certificate background with navy blue and gold theme"""
    
    # Main background - slight off-white
    c.setFillColor(HexColor("#fefefe"))
    c.rect(0, 0, width, height, fill=True, stroke=False)
    
    # Outer border - Navy Blue
    c.setStrokeColor(NAVY_BLUE)
    c.setLineWidth(3)
    c.rect(15*mm, 15*mm, width - 30*mm, height - 30*mm, fill=False, stroke=True)
    
    # Inner border - Gold
    c.setStrokeColor(GOLD)
    c.setLineWidth(2)
    c.rect(18*mm, 18*mm, width - 36*mm, height - 36*mm, fill=False, stroke=True)
    
    # Bottom decorative gold bar
    c.setFillColor(GOLD)
    c.rect(width/2 - 70*mm, 50*mm, 140*mm, 2.5*mm, fill=True, stroke=False)

def draw_watermark(c, width, height):
    """Draw subtle watermark in the center of the certificate"""
    if os.path.exists(WATERMARK_PATH):
        # Calculate center position
        watermark_size = 80*mm  # Adjust size as needed
        x = (width - watermark_size) / 2
        y = (height - watermark_size) / 2
        
        # Draw with low opacity (transparency)
        c.saveState()
        c.setFillAlpha(0.1)  # 10% opacity for subtle watermark
        c.drawImage(WATERMARK_PATH, x, y, 
                   width=watermark_size, height=watermark_size, 
                   mask='auto', preserveAspectRatio=True)
        c.restoreState()

def generate_certificate_pdf(
    certificate_id: str,
    student_name: str,
    project_title: str,
    category: str,
    start_date: date,
    end_date: date,
    technologies: str,
    instructor_name: str,
    issue_date: date
) -> str:
    """
    Generate professional certificate PDF
    Returns the file path of the generated PDF
    """
    
    # Create PDF
    filename = f"{certificate_id}.pdf"
    filepath = os.path.join(STORAGE_DIR, filename)
    
    width, height = A4
    c = canvas.Canvas(filepath, pagesize=A4)
    
    # Draw background
    draw_certificate_background(c, width, height)
    
    # Draw watermark (behind all content)
    draw_watermark(c, width, height)
    
    # Generate QR code image once
    qr_image = generate_qr_code(certificate_id)
    
    # Helper function to draw QR code
    def draw_qr(x, y):
        qr_buffer = BytesIO()
        qr_image.save(qr_buffer, format="PNG")
        qr_buffer.seek(0)
        qr_reader = ImageReader(qr_buffer)
        c.drawImage(qr_reader, x, y, width=QR_SIZE, height=QR_SIZE)
    
    # === TOP SECTION ===
    top_margin = height - 22*mm
    
    # TOP-LEFT QR Code
    draw_qr(20*mm, top_margin - QR_SIZE)
    
    # TOP-RIGHT QR Code
    draw_qr(width - 20*mm - QR_SIZE, top_margin - QR_SIZE)
    
    # Header - Institute name (BETWEEN the two top QR codes)
    c.setFillColor(NAVY_BLUE)
    c.setFont("Helvetica-Bold", 16)
    c.drawCentredString(width/2, top_margin - 8*mm, "NOVANTIX INNOVATION TECHNOLOGY")
    
    c.setFont("Helvetica", 10)
    c.setFillColor(HexColor("#666666"))
    c.drawCentredString(width/2, top_margin - 16*mm, "Training & Development Center")
    
    # Gold bar under header
    c.setFillColor(GOLD)
    c.rect(width/2 - 70*mm, top_margin - 24*mm, 140*mm, 2.5*mm, fill=True, stroke=False)
    
    # === MAIN CONTENT (adjusted position) ===
    content_start = height - 60*mm
    
    # Certificate Title
    c.setFillColor(GOLD)
    c.setFont("Helvetica-Bold", 30)
    c.drawCentredString(width/2, content_start, "CERTIFICATE")
    
    c.setFont("Helvetica", 13)
    c.setFillColor(NAVY_BLUE)
    c.drawCentredString(width/2, content_start - 12*mm, "OF COMPLETION")
    
    # "This is to certify that" text
    c.setFont("Helvetica", 11)
    c.setFillColor(HexColor("#444444"))
    c.drawCentredString(width/2, content_start - 30*mm, "This is to certify that")
    
    # Student Name - Large and Bold
    c.setFillColor(NAVY_BLUE)
    c.setFont("Helvetica-Bold", 26)
    c.drawCentredString(width/2, content_start - 48*mm, student_name.upper())
    
    # Decorative line under name
    c.setStrokeColor(GOLD)
    c.setLineWidth(1)
    name_width = c.stringWidth(student_name.upper(), "Helvetica-Bold", 26)
    c.line(width/2 - name_width/2 - 8*mm, content_start - 53*mm, 
           width/2 + name_width/2 + 8*mm, content_start - 53*mm)
    
    # "has successfully completed" text
    c.setFont("Helvetica", 11)
    c.setFillColor(HexColor("#444444"))
    c.drawCentredString(width/2, content_start - 64*mm, "has successfully completed the project")
    
    # Project Title - Highlighted
    c.setFillColor(GOLD)
    c.setFont("Helvetica-Bold", 16)
    if len(project_title) > 45:
        words = project_title.split()
        mid = len(words) // 2
        line1 = " ".join(words[:mid])
        line2 = " ".join(words[mid:])
        c.drawCentredString(width/2, content_start - 78*mm, f'"{line1}')
        c.drawCentredString(width/2, content_start - 88*mm, f'{line2}"')
        next_y = content_start - 100*mm
    else:
        c.drawCentredString(width/2, content_start - 80*mm, f'"{project_title}"')
        next_y = content_start - 92*mm
    
    # Category
    c.setFont("Helvetica", 10)
    c.setFillColor(HexColor("#444444"))
    c.drawCentredString(width/2, next_y, f"in the domain of {category}")
    
    # Duration
    duration_text = f"Duration: {start_date.strftime('%B %d, %Y')} to {end_date.strftime('%B %d, %Y')}"
    c.setFont("Helvetica", 9)
    c.drawCentredString(width/2, next_y - 10*mm, duration_text)
    
    # Technologies
    c.setFont("Helvetica", 9)
    c.setFillColor(HexColor("#555555"))
    tech_text = f"Technologies: {technologies}"
    c.drawCentredString(width/2, next_y - 20*mm, tech_text[:75] + ("..." if len(tech_text) > 75 else ""))
    
    # === BOTTOM SECTION (moved up more to reduce gap) ===
    bottom_y = 85*mm

    
    # BOTTOM-LEFT QR Code
    draw_qr(20*mm, 25*mm)  # Moved higher to reduce vertical gap
    
    # BOTTOM-RIGHT QR Code  
    draw_qr(width - 20*mm - QR_SIZE, 25*mm)
    
    # Issue Date and Certificate ID - left side above QR
    c.setFont("Helvetica", 9)
    c.setFillColor(HexColor("#444444"))
    c.drawString(20*mm, bottom_y + 5*mm, f"Issue Date: {issue_date.strftime('%B %d, %Y')}")
    c.drawString(20*mm, bottom_y - 5*mm, f"ID: {certificate_id}")
    
    # CENTER - Novantix Stamp (with realistic ink effect)
    if os.path.exists(STAMP_PATH):
        # Open the stamp image and process it to look like real ink stamp
        from PIL import Image
        stamp_img = Image.open(STAMP_PATH)
        
        # Convert to RGBA if not already
        if stamp_img.mode != 'RGBA':
            stamp_img = stamp_img.convert('RGBA')
        
        # Create a new image with transparency
        data = stamp_img.getdata()
        new_data = []
        
        # Apply blue ink color and remove black background
        for item in data:
            # If pixel is very dark (black background), make it transparent
            if item[0] < 50 and item[1] < 50 and item[2] < 50:
                new_data.append((255, 255, 255, 0))  # Fully transparent
            else:
                # Apply blue ink color (keeping brightness from original)
                brightness = (item[0] + item[1] + item[2]) / 3
                # Blue ink effect: RGB(25, 55, 135) - traditional stamp blue
                intensity = int(brightness * 0.8)  # Slightly reduce intensity
                new_data.append((25, 55, 135, intensity))
        
        stamp_img.putdata(new_data)
        
        # Save processed image to BytesIO
        stamp_buffer = BytesIO()
        stamp_img.save(stamp_buffer, format='PNG')
        stamp_buffer.seek(0)
        
        
        # Draw the stamp with slight transparency for realistic effect - ON signature area
        stamp_size = 40*mm
        stamp_x = width - 47.5*mm - stamp_size/2  # Centered with signature text
        stamp_y = bottom_y - 5*mm  # Positioned over the signature area (moved upward)
        
        c.saveState()
        c.setFillAlpha(0.85)  # Slight transparency for ink effect
        stamp_reader = ImageReader(stamp_buffer)
        c.drawImage(stamp_reader, stamp_x, stamp_y, 
                   width=stamp_size, height=stamp_size, 
                   mask='auto', preserveAspectRatio=True)
        c.restoreState()
    
    # RIGHT SIDE - Signature
    c.setStrokeColor(NAVY_BLUE)
    c.setLineWidth(1)
    c.line(width - 70*mm, bottom_y + 2*mm, width - 25*mm, bottom_y + 2*mm)
    
    c.setFont("Helvetica-Bold", 10)
    c.setFillColor(NAVY_BLUE)
    c.drawCentredString(width - 47.5*mm, bottom_y - 6*mm, instructor_name)
    
    c.setFont("Helvetica", 8)
    c.setFillColor(HexColor("#666666"))
    c.drawCentredString(width - 47.5*mm, bottom_y - 14*mm, "Authorized Signatory")

    # Disclaimer - at the very bottom
    c.setFont("Helvetica-Oblique", 7)
    c.setFillColor(HexColor("#999999"))
    c.drawCentredString(width/2, 15*mm, 
                        "This is a Training & Project Completion Certificate issued by NSP Creative Hub")
    
    # Save PDF
    c.save()
    
    return filepath

