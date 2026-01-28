from pydantic_settings import BaseSettings
from functools import lru_cache

class Settings(BaseSettings):
    SECRET_KEY: str = "your-super-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 24 hours
    MONGODB_URI: str = "mongodb+srv://verifyapp:CzGg2MoyQXw6cFpz@certificates.8vymkms.mongodb.net/certificate_verification?retryWrites=true&w=majority&appName=Certificates"
    FRONTEND_URL: str = "https://verify-certificate-omega.vercel.app"
    ONLINE_VERIFY_URL: str = "https://verify-certificate-omega.vercel.app"
    BASE_URL: str = "http://localhost:8000"
    
    class Config:
        env_file = ".env"

@lru_cache()
def get_settings():
    return Settings()
