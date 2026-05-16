import asyncio
import pandas as pd
from analyzer import RiskAnalyzer
import schemas
from baglanti import manager
from database import async_session
from models import PatientVitalRecord

# --- 1. FRONTEND KÖPRÜSÜ VE DURUM EŞLEŞTİRİCİ ---
# --- 1. FRONTEND KÖPRÜSÜ VE DURUM EŞLEŞTİRİCİ ---
def format_for_frontend(vital_data, result, chart_history, gercek_zaman):
    orijinal_durum = str(result['status']).lower()
    
    # 1. ÖNCE SARI UYARILARI (TEKNİK ARIZA) YAKALA
    # analyzer.py'den gelen "Artifact" ve "Teknik Hata" kelimeleri tam eşleşmeli.
    # Bu sayede "Sinyal Kalitesi Düşük" uyarısı yanlışlıkla kırmızıya dönmez.
    if "artifact" in orijinal_durum or "teknik hata" in orijinal_durum:
        f_status = "teknik arıza"
        
    # 2. SONRA KIRMIZI ALARMLARI (KRİTİK) YAKALA
    # Hastalıktan kaynaklanan gerçek alarmlar
    elif "kritik" in orijinal_durum or "alarm" in orijinal_durum or "asistol" in orijinal_durum or "şok" in orijinal_durum or "düşük" in orijinal_durum or "anormal" in orijinal_durum:
        f_status = "kritik"
        
    # 3. HER ŞEY NORMALSE (STABİL)
    else:
        f_status = "stabil"
        
    # Ekrana basılacak tam metin analyzer.py'den olduğu gibi alınır
    not_metni = result['status']
    
    return {
        "id": str(vital_data.patient_id),
        "name": vital_data.isim,
        "age": vital_data.yas,
        "blood": vital_data.kan_grubu,
        "status": f_status,
        "heartRate": float(vital_data.heart_rate),
        "chartData": chart_history,  
        "analysisNote": not_metni,
        "orijinal_backend_mesaji": result['status'] 
    }
# --- 2. BİREBİR GERÇEK ZAMANLI İŞLEME ---
async def process_patient(patient_id, df_patient):
    analyzer = RiskAnalyzer()
    chart_history = []  
    last_second_recorded = -1
    prev_time = 0.0 

    try:
        for index, row in df_patient.iterrows():
            current_time = float(row['elapsed_time'])
            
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
            if current_second > last_second_recorded:
                
                chart_history.append({
                    "time": zaman_str,
                    "heartRate": float(vital_data.heart_rate),
                    "spo2": float(vital_data.sao2),
                    "temp": float(vital_data.temperature),
                    "respRate": float(vital_data.respiration),
                    "nibpSys": float(vital_data.systolic_bp),
                    "nibpDia": float(vital_data.diastolic_bp)
                })

                if len(chart_history) > 300:
                    chart_history.pop(0)

                frontend_paket = format_for_frontend(vital_data, result, chart_history, zaman_str)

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
                    print(f"❌ [DATABASE HATASI] Hasta #{patient_id} kaydedilemedi: {db_hata}")
                # Konsolu kirletmemek için JSON print komutları buradan kaldırıldı.
                
                try:
                    await manager.broadcast(frontend_paket)
                except Exception as broadcast_hata:
                    print(f"🚨 [YAYIN HATASI] Hasta ID {patient_id} verisi WebSocket'e gönderilemedi: {broadcast_hata}")
                    
                last_second_recorded = current_second

    except Exception as islem_hatasi:
         print(f"❌ [İŞLEM HATASI] Hasta ID {patient_id} simülasyonu sırasında kritik bir hata oluştu: {islem_hatasi}")

# --- 3. ÇOKLU DOSYA İÇİN MERKEZİ BAŞLATICI ---
async def main_simulation(csv_dosya_listesi):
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
            print(f"⚠️ [UYARI] '{dosya_yolu}' bulunamadı, bu dosya atlanıyor...")
        except Exception as dosya_hatasi:
            print(f"❌ [DOSYA HATASI] '{dosya_yolu}' okunurken bir sorun oluştu: {dosya_hatasi}")

    if toplam_hasta == 0:
        print("Hata: İşlenecek geçerli bir hasta verisi bulunamadı.")
        return

    print(f"--- 1:1 GERÇEK ZAMANLI SİMÜLASYON BAŞLIYOR ({toplam_hasta} Hasta Aynı Anda İşleniyor) ---")
    print("Sistem arka planda sessizce çalışıyor. Yalnızca hata oluşursa ekrana bilgi düşecektir...\n")
    
    await asyncio.gather(*tasks)
    
    print("\n--- Tüm Hastaların Simülasyonu Tamamlandı ---")