from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
import schemas
from analyzer import RiskAnalyzer

app = FastAPI(
    title="HealthGuard API",
    description="Yoğun bakım monitörleri için Z-Skoru ve Hysteresis tabanlı akıllı alarm filtreleme motoru.",
    version="1.0.0"
)

# Analiz motorunun tekil (singleton) örneği oluşturuluyor
analyzer = RiskAnalyzer()

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    """Sistemdeki beklenmeyen hataları JSON formatında güvenli şekilde döner."""
    return JSONResponse(
        status_code=500,
        content={"detail": "Sunucu veya Veritabanı Hatası", "error_msg": str(exc)}
    )

@app.post("/api/analyze", response_model=schemas.PatientDashboardUI, tags=["Core Analysis"])
async def analyze_patient_vitals(vitals: schemas.VitalSignBase):
    """
    Hastanın anlık sensör verilerini alır, gürültü/artefakt analizinden geçirir,
    kompozit endeksleri (MAP, Şok İndeksi) hesaplar ve karar destek sonucunu döner.
    """
    analysis_result = analyzer.analyze_vitals(vitals)

    response_data = schemas.PatientDashboardUI(
        patient_id=vitals.patient_id,
        full_name=vitals.isim,
        yas=vitals.yas,
        kan_grubu=vitals.kan_grubu,
        current_health_status=analysis_result["status"],
        is_alarm_active=analysis_result["alarm"],
        calculated_map=analysis_result["map"],
        shock_index=analysis_result["si"],
        elapsed_time=vitals.elapsed_time
    )
    
    return response_data

@app.get("/", tags=["Health Check"])
def read_root():
    """API ayakta mı diye kontrol etmek için temel uç nokta."""
    return {"message": "HealthGuard Akıllı Alarm Analiz Motoru Çalışıyor"}