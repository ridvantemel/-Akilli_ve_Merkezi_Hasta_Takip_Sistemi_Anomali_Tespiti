from sqlalchemy import Column, Integer, Float, String, DateTime
from database import Base
import datetime

class PatientVitalRecord(Base):
    __tablename__ = "patient_vitals"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, index=True, nullable=False)
    isim = Column(String, nullable=True)
    elapsed_time = Column(Float, nullable=False)
    
    # Hayati Bulgular
    heart_rate = Column(Float, nullable=True)
    respiration = Column(Float, nullable=True)
    systolic_bp = Column(Float, nullable=True)
    diastolic_bp = Column(Float, nullable=True)
    sao2 = Column(Float, nullable=True)
    temperature = Column(Float, nullable=True)
    
    # Karar Motoru Çıktıları
    status = Column(String, nullable=False) # stabil, kritik, teknik arıza
    analysis_note = Column(String, nullable=True) # Algoritmanın teşhisi
    
    # Kayıt Zaman Damgası
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    personel_no = Column(String, unique=True, index=True, nullable=False)
    password = Column(String, nullable=False) # Gerçek projelerde hashlenir
    name = Column(String, nullable=False)
    role = Column(String, nullable=False)
    hospital = Column(String, default="NO TIME TO DIE")
class PatientNote(Base):
    __tablename__ = "patient_notes"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, index=True, nullable=False)
    doctor_name = Column(String, nullable=False) 
    note_text = Column(String, nullable=False)   
    simulation_time = Column(String, nullable=False) # 00:00 formatındaki grafik saati
    created_at = Column(DateTime, default=datetime.datetime.utcnow)