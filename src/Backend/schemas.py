from pydantic import BaseModel, Field
from typing import Optional

class VitalSignBase(BaseModel):
    """
    Veri Transfer Nesnesi (DTO) - Ham Hayati Bulgular.
    Sensörlerden veya veritabanından alınan ham hasta verilerini temsil eder 
    ve karar destek motoruna (RiskAnalyzer) girdi olarak sağlanır.
    """
    patient_id: int = Field(..., description="Hastanın sistemdeki tekil (unique) kimlik numarası")
    isim: Optional[str] = Field(default="Bilinmiyor", description="Hastanın tam adı")
    yas: Optional[int] = Field(default=None, description="Hastanın demografik yaş verisi")
    kan_grubu: Optional[str] = Field(default=None, description="Hastanın kan grubu")
    
    # Fizyolojik Sensör Verileri
    heart_rate: Optional[float] = Field(default=None, description="Nabız / Kalp Atım Hızı (BPM)")
    respiration: Optional[float] = Field(default=None, description="Solunum Hızı (RR)")
    systolic_bp: Optional[float] = Field(default=None, description="Sistolik Kan Basıncı (mmHg)")
    diastolic_bp: Optional[float] = Field(default=None, description="Diastolik Kan Basıncı (mmHg)")
    sao2: Optional[float] = Field(default=None, description="Oksijen Satürasyonu (%)")
    temperature: Optional[float] = Field(default=None, description="Vücut Sıcaklığı (°C)")
    
    # Zaman Çizelgesi Senkronizasyonu
    elapsed_time: float = Field(default=0.0, description="Simülasyon veya kayıt başlangıcından itibaren geçen süre (Saniye)")


class PatientDashboardUI(BaseModel):
    """
    Veri Transfer Nesnesi (DTO) - İşlenmiş Klinik Karar Çıktıları.
    Karar destek motoru tarafından işlenen risk durumlarını, medikal indeksleri 
    ve anlık klinik durumu frontend (istemci) tarafına iletmek için kullanılır.
    """
    patient_id: int
    full_name: str
    yas: Optional[int] = None
    kan_grubu: Optional[str] = None
    
    current_health_status: str = Field(..., description="Hastanın anlık algoritmik klinik teşhisi (Örn: Normal, Taşikardi, Asistol)")
    is_alarm_active: bool = Field(..., description="Kullanıcı arayüzünde görsel ve işitsel uyarı tetikleyici bayrak (Flag)")
    
    calculated_map: Optional[float] = Field(default=None, description="Hesaplanmış Ortalama Arter Basıncı (MAP)")
    shock_index: Optional[float] = Field(default=None, description="Hesaplanmış Şok İndeksi (HR / SYS)")
    elapsed_time: float = Field(..., description="Zaman serisi grafikleri için X ekseni zaman damgası")


class LoginRequest(BaseModel):
    """
    Sistem yetkilendirmesi (Authentication) için kullanılan kimlik doğrulama istek modeli.
    """
    personel_no: str
    password: str


class LoginResponse(BaseModel):
    """
    Kimlik doğrulama işlemi sonucunda istemciye döndürülen oturum yanıt modeli.
    """
    success: bool
    mesaj: str
    user: Optional[dict] = None


class NoteCreate(BaseModel):
    """
    Klinik notların sisteme kaydedilmesi sürecinde gelen verileri doğrulayan istek modeli.
    """
    doctor_name: str
    note_text: str
    simulation_time: str