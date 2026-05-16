import os
from dotenv import load_dotenv
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from sqlalchemy.orm import declarative_base

# .env dosyasındaki gizli şifre ve bağlantı URL'sini oku
load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL")

# Asenkron (bloklamayan) veritabanı motorunu kur
engine = create_async_engine(DATABASE_URL, echo=False, pool_size=20, max_overflow=10)
async_session = async_sessionmaker(bind=engine, class_=AsyncSession, expire_on_commit=False)
Base = declarative_base()

# Sunucu ilk açıldığında tabloları otomatik oluşturacak fonksiyon
async def init_db():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)