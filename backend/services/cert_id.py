from datetime import datetime
from models import Certificate
import secrets
import string
import hashlib

def generate_certificate_id(category: str) -> str:
    """
    Generate unique certificate ID with secure random format
    Format: NIT-XXXXXXXX
    
    NOTE: This function needs to be checked against DB asynchronously in the caller
    or refactored to be an async function itself. Given it's called from an async route,
    we can make it returning a candidate ID, but uniqueness check is better done in loop here 
    if we make this async.
    """
    pass

async def generate_unique_certificate_id(category: str) -> str:
    """
    Async version of certificate ID generator
    """
    max_attempts = 100
    
    for _ in range(max_attempts):
        # Generate timestamp-based component (2 chars)
        timestamp = str(datetime.now().timestamp()).encode()
        hash_component = hashlib.sha256(timestamp).hexdigest()[:2].upper()
        
        # Generate 6 random characters
        chars = string.ascii_uppercase + string.digits
        random_component = ''.join(secrets.choice(chars) for _ in range(6))
        
        # Combine: NIT-<2 hash chars><6 random chars>
        certificate_id = f"NIT-{hash_component}{random_component}"
        
        # Check if ID already exists in database
        existing = await Certificate.find_one(Certificate.certificate_id == certificate_id)
        
        if not existing:
            return certificate_id
    
    # Fallback
    random_full = ''.join(secrets.choice(string.ascii_uppercase + string.digits) for _ in range(8))
    return f"NIT-{random_full}"

