from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
import asyncio

# Kendi yazdığımız modüller
from baglanti import manager
from simulation import main_simulation 
from database import init_db

app = FastAPI()

# Güvenlik Duvarı İzni (CORS)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Test Kapısı (Tarayıcıdan girip test etmek için)
@app.get("/")
async def root():
    return {"mesaj": "HealthGuard API Sapasağlam Çalışıyor!"}

# Rıdvan'ın bağlanacağı canlı veri borusu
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

# Sunucu başlarken simülasyonu otomatik tetikle
@app.on_event("startup")
async def startup_event():
    print("Veritabanı tabloları kontrol ediliyor...")
    await init_db()
    # Dosya yollarının doğru olduğundan emin ol (Eğer dosyalar bulunamazsa terminalde hata yazar ama sunucu çökmez)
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