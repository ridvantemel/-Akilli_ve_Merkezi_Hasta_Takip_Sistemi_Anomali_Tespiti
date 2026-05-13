from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
import asyncio
from baglanti import manager

# Kendi yazdığımız modüller
from baglanti import manager
from simulation import main_simulation # Eğer dosyanın adını simulasyon_motoru yaptıysan buradan değiştir

app = FastAPI()

# Next.js'in (Port 3000) Python'a (Port 8000) erişebilmesi için Güvenlik Duvarı İzni (CORS)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Geliştirme aşamasında her yere açık
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Rıdvan'ın bağlanacağı canlı veri borusu
@app.websocket("/ws/monitor")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            # Bağlantıyı açık tutmak için bekler
            data = await websocket.receive_text() 
    except WebSocketDisconnect:
        manager.disconnect(websocket)

# Sunucu başlarken simülasyonu otomatik tetikle
@app.on_event("startup")
async def startup_event():
    # 10 hastanın verisini buraya ekliyoruz!
    hedef_dosyalar = [
        "apne_hasta.csv",
        "asistol_hasta.csv",
        "hareket_artefakt_hasta.csv",
        "hemorajik_sok_hasta.csv",
        "hemorajik_sok_düzelen_hasta.csv",
        "hipoksi_hasta.csv",
        "saglikli_hasta.csv",
        "sensor_kopması_hasta.csv",
        "septik_sok_hasta.csv",
        "tasikardi_hasta.csv"
    ]
    # Simülasyon motorunu arka planda çalıştır
    asyncio.create_task(main_simulation(hedef_dosyalar))