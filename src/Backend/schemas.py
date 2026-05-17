from pydantic import BaseModel, Field
from typing import Optional

class VitalSignBase(BaseModel):
    """
    Sensörlerden veya veritabanından gelen ham hasta hayati bulgu verisi (DTO).
    Bu model, analiz motoruna girecek olan girdiyi temsil eder.
    """
    patient_id: int = Field(..., description="Hastanın sistemdeki benzersiz kimliği")
    isim: Optional[str] = Field(default="Bilinmiyor", description="Hastanın tam adı")
    yas: Optional[int] = Field(default=None, description="Hastanın yaşı")
    kan_grubu: Optional[str] = Field(default=None, description="Hastanın kan grubu")
    
    # Hayati Bulgular
    heart_rate: Optional[float] = Field(default=None, description="Nabız (BPM)")
    respiration: Optional[float] = Field(default=None, description="Solunum Hızı (RR)")
    systolic_bp: Optional[float] = Field(default=None, description="Sistolik Kan Basıncı (Büyük Tansiyon)")
    diastolic_bp: Optional[float] = Field(default=None, description="Diastolik Kan Basıncı (Küçük Tansiyon)")
    sao2: Optional[float] = Field(default=None, description="Oksijen Satürasyonu (%)")
    temperature: Optional[float] = Field(default=None, description="Vücut Sıcaklığı (°C)")
    
    elapsed_time: float = Field(default=0.0, description="Simülasyon veya kayıt başlangıcından itibaren geçen süre (Saniye)")

class PatientDashboardUI(BaseModel):
    """
    Frontend (Kullanıcı Arayüzü) tarafına iletilecek olan işlenmiş karar destek modeli.
    Algoritmanın hesapladığı risk durumlarını ve kompozit indeksleri içerir.
    """
    patient_id: int
    full_name: str
    yas: Optional[int] = None
    kan_grubu: Optional[str] = None
    
    current_health_status: str = Field(..., description="Hastanın anlık klinik durumu (Örn: Normal, Taşikardi, Asistol)")
    is_alarm_active: bool = Field(..., description="Ekranda sesli/kırmızı alarm tetiklenecek mi?")
    
    calculated_map: Optional[float] = Field(default=None, description="Hesaplanmış Ortalama Arter Basıncı (MAP)")
    shock_index: Optional[float] = Field(default=None, description="Hesaplanmış Şok İndeksi (HR/SYS)")
    elapsed_time: float = Field(..., description="Grafiklerin X ekseni için zaman damgası")

class LoginRequest(BaseModel):
    personel_no: str
    password: str

class LoginResponse(BaseModel):
    success: bool
    mesaj: str
    user: Optional[dict] = None

class NoteCreate(BaseModel):
    doctor_name: str
    note_text: str
    simulation_time: str