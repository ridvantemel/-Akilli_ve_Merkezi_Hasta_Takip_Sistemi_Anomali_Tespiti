from fastapi import FastAPI, WebSocket, WebSocketDisconnect, Query
from fastapi.middleware.cors import CORSMiddleware
import asyncio
from datetime import datetime, timedelta
from sqlalchemy import select, func, text 
from models import User
import schemas

# Kendi yazdığımız modüller
from baglanti import manager
from simulation import main_simulation 
from database import init_db, async_session
from models import PatientVitalRecord,PatientNote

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

# --- KLİNİK NOTLAR İÇİN ENDPOINTLER ---

@app.post("/api/patients/{patient_id}/notes")
async def add_patient_note(patient_id: int, note: schemas.NoteCreate):
    async with async_session() as session:
        async with session.begin():
            yeni_not = PatientNote(
                patient_id=patient_id,
                doctor_name=note.doctor_name,
                note_text=note.note_text,
                simulation_time=note.simulation_time # Frontend'den gelen simülasyon saati
            )
            session.add(yeni_not)
        return {"success": True, "mesaj": "Not başarıyla kaydedildi"}

@app.get("/api/patients/{patient_id}/notes")
async def get_patient_notes(patient_id: int):
    async with async_session() as session:
        # Notları id'ye göre en yeniden eskiye sıralayarak getir
        stmt = select(PatientNote).where(PatientNote.patient_id == patient_id).order_by(PatientNote.id.desc())
        result = await session.execute(stmt)
        notes = result.scalars().all()
        
        formatted_notes = []
        for n in notes:
            formatted_notes.append({
                "id": n.id,
                "doctor_name": n.doctor_name,
                "note_text": n.note_text,
                "time": n.simulation_time # Gerçek saat yerine artık "00:14" gibi simülasyon saati dönecek
            })
            
        return {"success": True, "notes": formatted_notes}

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

@app.on_event("startup")
async def startup_event():
    print("Veritabanı tabloları kontrol ediliyor...")
    await init_db()
    
    # EKRAN TEMİZLEME VE SIFIRLAMA ADIMI
    print("Eski simülasyon kalıntıları temizleniyor...")
    try:
        async with async_session() as session:
            async with session.begin():
                # DİKKAT: Virgül koyarak hem patient_vitals hem de patient_notes tablosunu ekledik.
                # RESTART IDENTITY komutu sayesinde ID sayaçları da tekrar 1'den başlayacak.
                # 'users' tablosuna dokunmadığımız için doktor hesapları asla silinmez!
                await session.execute(text("TRUNCATE TABLE patient_vitals, patient_notes RESTART IDENTITY;"))
        print("🗑️ Hasta sensör verileri ve klinik notlar sıfırlandı. Doktor hesapları KORUNDU.")
    except Exception as e:
        print(f"⚠️ Sıfırlama adımı atlandı: {e}")

    # İLK YÖNETİCİ HESABINI OLUŞTUR (Eğer hiç kullanıcı yoksa)
    try:
        async with async_session() as session:
            result = await session.execute(select(User))
            if not result.scalars().first():
                print("👤 Veritabanında hiç kullanıcı yok. Varsayılan Dr. Züleyha hesabı oluşturuluyor...")
                seed_user = User(
                    personel_no="272727", 
                    password="ceng123", 
                    name="Dr. Züleyha Gültekin", 
                    role="Kardiyoloji Uzmanı"
                )
                session.add(seed_user)
                await session.commit()
    except Exception as e:
         print(f"Kullanıcı kontrolü hatası: {e}")

    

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

@app.post("/api/auth/login")
async def login(req: schemas.LoginRequest):
    """
    Kullanıcının veritabanındaki bilgilerini kontrol eden giriş kapısı.
    """
    async with async_session() as session:
        stmt = select(User).where(User.personel_no == req.personel_no, User.password == req.password)
        result = await session.execute(stmt)
        user = result.scalars().first()
        
        if user:
            return {
                "success": True, 
                "mesaj": "Giriş başarılı", 
                "user": {"name": user.name, "role": user.role, "hospital": user.hospital}
            }
        else:
            return {"success": False, "mesaj": "Personel numarası veya şifre hatalı!"}