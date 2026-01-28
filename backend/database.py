from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie
from config import get_settings
from models import AdminUser, Certificate

settings = get_settings()

async def init_db():
    client = AsyncIOMotorClient(settings.MONGODB_URI)
    database = client.get_default_database()
    
    await init_beanie(database, document_models=[
        AdminUser,
        Certificate
    ])

