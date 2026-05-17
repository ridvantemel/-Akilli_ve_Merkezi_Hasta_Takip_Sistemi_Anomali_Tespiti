import asyncio
import pandas as pd
from analyzer import RiskAnalyzer
import schemas
from baglanti import manager
from database import async_session
from models import PatientVitalRecord

# --- SİMÜLASYON ZAMAN VE DURUM YÖNETİMİ ---
class SimulationController:
    """
    Simülasyonun zaman akışını asenkron olarak yöneten kontrol sınıfı.
    Duraklatma (pause) ve devam etme (resume) durumlarını global olarak tutar.
    """
    def __init__(self):
        self.is_paused = False         

sim_control = SimulationController()

# --- 1. VERİ TRANSFER NESNESİ (DTO) DÖNÜŞÜMÜ ---
def format_for_frontend(vital_data, result, current_tick, gercek_zaman):
    """
    Karar destek motorundan çıkan ham sonuçları, istemci (frontend) 
    standartlarına ve triyaj renk kodlarına uygun sözlük (dict) yapısına dönüştürür.
    """
    orijinal_durum = str(result['status']).lower()
    
    if "artifact" in orijinal_durum or "teknik hata" in orijinal_durum:
        f_status = "teknik arıza"
    elif "kritik" in orijinal_durum or "alarm" in orijinal_durum or "asistol" in orijinal_durum or "şok" in orijinal_durum or "düşük" in orijinal_durum or "anormal" in orijinal_durum:
        f_status = "kritik"
    else:
        f_status = "stabil"
        
    not_metni = result['status']
    
    return {
        "id": str(vital_data.patient_id),
        "name": vital_data.isim,
        "age": vital_data.yas,
        "blood": vital_data.kan_grubu,
        "status": f_status,
        "heartRate": float(vital_data.heart_rate),
        "newTick": current_tick, 
        "analysisNote": not_metni,
        "orijinal_backend_mesaji": result['status'] 
    }

# --- 2. ASENKRON GERÇEK ZAMANLI İŞLEME DÖNGÜSÜ ---
async def process_patient(patient_id, df_patient):
    """
    Belirli bir hastaya ait zaman serisi verilerini asenkron olarak okuyan,
    RiskAnalyzer ile işleyen ve sonuçları veritabanı/istemci ağlarına dağıtan ana motor.
    """
    # Global durum yöneticisinin fonksiyon kapsamında tanımlanması
    global sim_control 

    analyzer = RiskAnalyzer()
    last_second_recorded = -1
    prev_time = 0.0 

    try:
        for index, row in df_patient.iterrows():
            current_time = float(row['elapsed_time'])
            
            # 1. Duraklatma (Pause) Kontrolü
            while sim_control.is_paused:
                await asyncio.sleep(0.5) 
            
            # 2. Gerçek Zamanlı Akış Kontrolü
            delta_t = current_time - prev_time
            if index > 0 and delta_t > 0:
                await asyncio.sleep(delta_t) 
                    
            prev_time = current_time

            if 'time' in row:
                zaman_str = str(row['time'])
            else:
                dakika = int(current_time // 60)
                saniye = int(current_time % 60)
                zaman_str = f"{dakika:02d}:{saniye:02d}"

            vital_data = schemas.VitalSignBase(
                patient_id=int(row['id']),
                isim=str(row.get('isim', f"Hasta {patient_id}")),
                yas=int(row.get('yas', 60)),
                kan_grubu=str(row.get('kan_grubu', "A Rh+")),
                heart_rate=row['hr'],
                respiration=row['rr'],
                systolic_bp=row['sys'],
                diastolic_bp=row['dia'],
                sao2=row['spo2'],
                temperature=row.get('temp', 36.5),
                elapsed_time=current_time
            )

            result = analyzer.analyze_vitals(vital_data)

            current_second = int(current_time)
            
            # 3. Veritabanı Kalıcılığı ve İstemci (WebSocket) Yayını
            if current_second > last_second_recorded:
                
                current_tick = {
                    "time": zaman_str, 
                    "heartRate": float(vital_data.heart_rate),
                    "spo2": float(vital_data.sao2),
                    "temp": float(vital_data.temperature),
                    "respRate": float(vital_data.respiration),
                    "nibpSys": float(vital_data.systolic_bp),
                    "nibpDia": float(vital_data.diastolic_bp)
                }

                frontend_paket = format_for_frontend(vital_data, result, current_tick, zaman_str)

                try:
                    async with async_session() as session:
                        async with session.begin():
                            db_record = PatientVitalRecord(
                                patient_id=int(vital_data.patient_id),
                                isim=vital_data.isim,
                                elapsed_time=vital_data.elapsed_time,
                                heart_rate=float(vital_data.heart_rate) if vital_data.heart_rate else None,
                                respiration=float(vital_data.respiration) if vital_data.respiration else None,
                                systolic_bp=float(vital_data.systolic_bp) if vital_data.systolic_bp else None,
                                diastolic_bp=float(vital_data.diastolic_bp) if vital_data.diastolic_bp else None,
                                sao2=float(vital_data.sao2) if vital_data.sao2 else None,
                                temperature=float(vital_data.temperature) if vital_data.temperature else None,
                                status=frontend_paket["status"], 
                                analysis_note=frontend_paket["analysisNote"] 
                            )
                            session.add(db_record)
                except Exception as db_hata:
                    pass
                
                # İstemci (WebSocket) Yayını
                try:
                    await manager.broadcast(frontend_paket)
                except Exception as broadcast_hata:
                    pass
                    
                last_second_recorded = current_second

    except Exception as islem_hatasi:
         print(f"[İŞLEM HATASI]: {islem_hatasi}")

# --- MERKEZİ SİMÜLASYON BAŞLATICISI ---
async def main_simulation(csv_dosya_listesi):
    """
    Sisteme verilen tüm hasta veri setlerini (CSV) okuyup, 
    her bir hasta için bağımsız bir asenkron görev (Task) başlatan yöneticisi fonksiyon.
    """
    tasks = []
    toplam_hasta = 0

    for dosya_yolu in csv_dosya_listesi:
        try:
            df = pd.read_csv(dosya_yolu)
            hasta_gruplari = df.groupby('id')
            toplam_hasta += len(hasta_gruplari)

            for patient_id, df_patient in hasta_gruplari:
                tasks.append(process_patient(patient_id, df_patient))
                
        except FileNotFoundError:
            pass
        except Exception as dosya_hatasi:
            pass

    if toplam_hasta == 0:
        return

    print(f"--- 1:1 GERÇEK ZAMANLI SİMÜLASYON BAŞLIYOR ({toplam_hasta} Hasta İşleniyor) ---")
    await asyncio.gather(*tasks)