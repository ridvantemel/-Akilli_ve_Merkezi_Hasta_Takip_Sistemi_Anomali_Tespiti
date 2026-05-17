"""
Veritabanı Şemaları (ORM Modelleri).
Sağlık verilerinin, klinik notların ve sistem kullanıcılarının 
PostgreSQL veritabanı üzerinde saklanmasını sağlayan SQLAlchemy modelleri.
"""
from sqlalchemy import Column, Integer, Float, String, DateTime
from database import Base
import datetime

class PatientVitalRecord(Base):
    """
    Zaman serisi tabanlı hasta hayati bulgularının ve karar destek motoru 
    tarafından üretilen analiz sonuçlarının tutulduğu veritabanı modeli.
    """
    __tablename__ = "patient_vitals"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, index=True, nullable=False)
    isim = Column(String, nullable=True)
    elapsed_time = Column(Float, nullable=False)
    
    # Fizyolojik Sensör Verileri (Hayati Bulgular)
    heart_rate = Column(Float, nullable=True)
    respiration = Column(Float, nullable=True)
    systolic_bp = Column(Float, nullable=True)
    diastolic_bp = Column(Float, nullable=True)
    sao2 = Column(Float, nullable=True)
    temperature = Column(Float, nullable=True)
    
    # Karar Destek Motoru (RiskAnalyzer) Çıktıları
    status = Column(String, nullable=False) # Klinik durum sınıflandırması (Örn: stabil, kritik, teknik arıza)
    analysis_note = Column(String, nullable=True) # Algoritmik tıbbi teşhis ve anomali açıklaması
    
    # Sistem Kayıt Zaman Damgası
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class User(Base):
    """
    Sistem yetkilendirmesi ve kimlik doğrulama işlemleri için kullanılan 
    medikal personel (Kullanıcı) modeli.
    """
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    personel_no = Column(String, unique=True, index=True, nullable=False)
    password = Column(String, nullable=False) # Güvenlik Notu: Üretim (production) ortamlarında şifreler hashlenerek saklanmalıdır.
    name = Column(String, nullable=False)
    role = Column(String, nullable=False)
    hospital = Column(String, default="NO TIME TO DIE")

class PatientNote(Base):
    """
    Klinik personelin hastaya dair gözlem ve müdahalelerini, 
    simülasyon akış zamanıyla senkronize bir şekilde tutan model.
    """
    __tablename__ = "patient_notes"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, index=True, nullable=False)
    doctor_name = Column(String, nullable=False) 
    note_text = Column(String, nullable=False)   
    simulation_time = Column(String, nullable=False) # Klinik arayüzle senkronize edilmiş simülasyon zaman damgası (MM:SS formatı)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)