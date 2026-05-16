from fastapi import FastAPI, WebSocket, WebSocketDisconnect, Query
from fastapi.middleware.cors import CORSMiddleware
import asyncio
from datetime import datetime, timedelta
from sqlalchemy import select, func, text # text modülü eklendi

# Kendi yazdığımız modüller
from baglanti import manager
from simulation import main_simulation 
from database import init_db, async_session
from models import PatientVitalRecord

app = FastAPI()

# Güvenlik Duvarı İzni (CORS)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Test Kapısı
@app.get("/")
async def root():
    return {"mesaj": "HealthGuard API Sapasağlam Çalışıyor!"}

# ================= KUSURSUZLAŞTIRILMIŞ ANALİTİK ENDPOINT'I =================
@app.get("/api/patients/{patient_id}/analytics")
async def get_patient_analytics(patient_id: int, range_type: str = Query("1h", description="5m, 1h veya 24h")):
    """
    Geçmiş verileri 00:00 (dakika:saniye) formatında ve mükemmel kronolojik sırada getiren API.
    """
    async with async_session() as session:
        
        # 1. CANLI GRAFİK İLKLENDİRMESİ (Son 5 Dakika - ID Sıralı)
        if range_type == "5m":
            # created_at yerine benzersiz oto-artan 'id' kullanılarak zaman kayması engellenir
            stmt = select(PatientVitalRecord).where(
                PatientVitalRecord.patient_id == patient_id
            ).order_by(PatientVitalRecord.id.desc()).limit(300)
            
            result = await session.execute(stmt)
            records = result.scalars().all()
            
            chart_data = []
            for r in reversed(records):
                dakika = int(r.elapsed_time // 60)
                saniye = int(r.elapsed_time % 60)
                chart_data.append({
                    "time": f"{dakika:02d}:{saniye:02d}",
                    "heartRate": r.heart_rate,
                    "spo2": r.sao2,
                    "temp": r.temperature,
                    "respRate": r.respiration,
                    "nibpSys": r.systolic_bp,
                    "nibpDia": r.diastolic_bp
                })
            return {"range": "5m", "total_points": len(chart_data), "data": chart_data}
            
        # 2. SON 1 SAAT (Tüm Akış - ID Sıralı)
        elif range_type == "1h":
            stmt = select(PatientVitalRecord).where(
                PatientVitalRecord.patient_id == patient_id
            ).order_by(PatientVitalRecord.id.asc())
            
            result = await session.execute(stmt)
            records = result.scalars().all()
            
            chart_data = []
            for r in records:
                dakika = int(r.elapsed_time // 60)
                saniye = int(r.elapsed_time % 60)
                chart_data.append({
                    "time": f"{dakika:02d}:{saniye:02d}",
                    "heartRate": r.heart_rate,
                    "spo2": r.sao2,
                    "temp": r.temperature,
                    "respRate": r.respiration,
                    "nibpSys": r.systolic_bp,
                    "nibpDia": r.diastolic_bp,
                    "status": r.status
                })
            return {"range": "1h", "total_points": len(chart_data), "data": chart_data}
            
        # 3. SON 24 SAAT (Dakika Dakika Gruplanmış ve Seyreltilmiş)
        elif range_type == "24h":
            trunc_minute = func.date_trunc('minute', PatientVitalRecord.created_at)
            stmt = select(
                trunc_minute.label('minute_time'),
                func.avg(PatientVitalRecord.elapsed_time).label('avg_elapsed'),
                func.avg(PatientVitalRecord.heart_rate).label('avg_hr'),
                func.avg(PatientVitalRecord.sao2).label('avg_spo2'),
                func.avg(PatientVitalRecord.temperature).label('avg_temp'),
                func.avg(PatientVitalRecord.respiration).label('avg_rr'),
                func.avg(PatientVitalRecord.systolic_bp).label('avg_sys'),
                func.avg(PatientVitalRecord.diastolic_bp).label('avg_dia')
            ).where(
                PatientVitalRecord.patient_id == patient_id
            ).group_by(trunc_minute).order_by(trunc_minute.asc())
            
            result = await session.execute(stmt)
            records = result.all()
            
            chart_data = []
            for r in records:
                dakika = int(r.avg_elapsed // 60) if r.avg_elapsed else 0
                saniye = int(r.avg_elapsed % 60) if r.avg_elapsed else 0
                chart_data.append({
                    "time": f"{dakika:02d}:{saniye:02d}",
                    "heartRate": round(r.avg_hr, 1) if r.avg_hr else None,
                    "spo2": round(r.avg_spo2, 1) if r.avg_spo2 else None,
                    "temp": round(r.avg_temp, 1) if r.avg_temp else None,
                    "respRate": round(r.avg_rr, 1) if r.avg_rr else None,
                    "nibpSys": round(r.avg_sys, 1) if r.avg_sys else None,
                    "nibpDia": round(r.avg_dia, 1) if r.avg_dia else None,
                    "status": "Grafik Özeti"
                })
            return {"range": "24h", "total_points": len(chart_data), "data": chart_data}

# Canlı veri borusu
@app.websocket("/ws/monitor")
async def websocket_endpoint(websocket: WebSocket):
    print("🟡 BİRİ BAĞLANMAYA ÇALIŞIYOR (KAPI ÇALINDI)...")
    await manager.connect(websocket)
    print("🟢 KAPILARI AÇTIK, NEXT.JS BAĞLANTISI BAŞARILI!")
    try:
        while True:
            data = await websocket.receive_text() 
    except WebSocketDisconnect:
        manager.disconnect(websocket)
        print("🔴 NEXT.JS BAĞLANTISI KOPTU.")

# Sunucu başlarken otomatik tetiklenen kısım
@app.on_event("startup")
async def startup_event():
    print("Veritabanı tabloları kontrol ediliyor...")
    await init_db()
    
    # --- TEMİZ SAYFA MEKANİZMASI (ZAMAN SIKIŞMASINI ÖNLER) ---
    print("Eski simülasyon kalıntıları temizleniyor...")
    try:
        async with async_session() as session:
            async with session.begin():
                # Tabloyu sıfırlar ve ID sayacını 1'den başlatır
                await session.execute(text("TRUNCATE TABLE patient_vitals RESTART IDENTITY;"))
        print("🗑️ Veritabanı başarıyla sıfırlandı. Yeni temiz simülasyon hazır!")
    except Exception as e:
        print(f"⚠️ Sıfırlama adımı atlandı: {e}")
    # --------------------------------------------------------

    hedef_dosyalar = [
        "../Database/apne_hasta.csv",
        "../Database/asistol_hasta.csv",
        "../Database/hareket_artefakt_hasta.csv",
        "../Database/hemorajik_sok_hasta.csv",
        "../Database/hemorajik_sok_duzelen_hasta.csv",
        "../Database/hipoksi_hasta.csv",
        "../Database/saglikli_hasta.csv",
        "../Database/sensor_kopması_hasta.csv",
        "../Database/septik_sok_hasta.csv",
        "../Database/tasikardi_hasta.csv"
    ]
    asyncio.create_task(main_simulation(hedef_dosyalar))