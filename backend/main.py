from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os

from database import init_db
from models import AdminUser, Certificate
from routes import auth, certificates, verify
from config import get_settings

settings = get_settings()

app = FastAPI(
    title="Certificate Generation API",
    description="Professional Certificate Generation System by NSP Creative Hub",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        settings.FRONTEND_URL, 
        "http://localhost:3000", 
        "http://localhost:3001",
        "http://localhost:3002",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
        "http://127.0.0.1:3002",
        "https://verify-certificate-omega.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Mount static files for certificate storage
storage_path = os.path.join(os.path.dirname(__file__), "storage", "certificates")
os.makedirs(storage_path, exist_ok=True)
app.mount("/storage", StaticFiles(directory=os.path.join(os.path.dirname(__file__), "storage")), name="storage")

# Include routers
app.include_router(auth.router)
app.include_router(certificates.router)
app.include_router(verify.router)

@app.get("/")
async def root():
    return {
        "message": "Certificate Generation API",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.on_event("startup")
async def on_startup():
    await init_db()
    
    # Create default admin if not exists
    from passlib.context import CryptContext
    pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
    
    existing_admin = await AdminUser.find_one(AdminUser.email == "admin@nspcreativehub.com")
    
    if not existing_admin:
        default_admin = AdminUser(
            email="admin@nspcreativehub.com",
            password_hash=pwd_context.hash("admin123"),
            name="NSP Admin"
        )
        await default_admin.insert()
        print("✅ Default admin created: admin@nspcreativehub.com / admin123")
