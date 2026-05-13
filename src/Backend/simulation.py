import asyncio
import pandas as pd
import json
from analyzer import RiskAnalyzer
import schemas
from baglanti import manager

# --- 1. FRONTEND KÖPRÜSÜ VE DURUM EŞLEŞTİRİCİ ---
def format_for_frontend(vital_data, result, chart_history, gercek_zaman):
    orijinal_durum = str(result['status']).lower()
    
    if "kritik" in orijinal_durum or "alarm" in orijinal_durum or "şok" in orijinal_durum:
        f_status = "kritik"
    elif "artefakt" in orijinal_durum or "cihaz" in orijinal_durum or "gürültü" in orijinal_durum or "hata" in orijinal_durum:
        f_status = "teknik arıza"
    else:
        f_status = "stabil"

    not_metni = "Tüm vital bulgular normal seyrinde. Herhangi bir anomali saptanmadı."
    if f_status == "kritik":
        z_skor_hr = result.get('z_scores', {}).get('hr', 0)
        not_metni = f"DİKKAT: Anomali tespit edildi! Z-Skoru: {z_skor_hr:.2f}. Acil müdahale öneriliyor."
    elif f_status == "teknik arıza":
        not_metni = f"UYARI: Sensör verisi güvenilmez. Cihaz veya bağlantı hatası tespit edildi."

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
            temperature=row.get('temp', 36.5), # Eğer CSV'de temp yoksa 36.5 varsayılan atar
            elapsed_time=current_time
        )

        result = analyzer.analyze_vitals(vital_data)

        current_second = int(current_time)
        if current_second > last_second_recorded:
            
            # YENİ EKLENEN KISIM: Rıdvan'ın istediği tüm yeni veriler eklendi
            chart_history.append({
                "time": zaman_str,
                "heartRate": float(vital_data.heart_rate),
                "spo2": float(vital_data.sao2),
                "temp": float(vital_data.temperature),
                "respRate": float(vital_data.respiration),
                "nibpSys": float(vital_data.systolic_bp),
                "nibpDia": float(vital_data.diastolic_bp)
            })

            # Grafikteki son 5 dakikayı tut (300 saniye)
            if len(chart_history) > 300:
                chart_history.pop(0)

            frontend_paket = format_for_frontend(vital_data, result, chart_history, zaman_str)

            # JSON FORMATINDA KONSOLA BASMA
            print("\n--- FRONTEND'E GÖNDERİLEN GÜNCEL VERİ PAKETİ ---")
            print(json.dumps(frontend_paket, indent=4, ensure_ascii=False))
            
            await manager.broadcast(frontend_paket)
            last_second_recorded = current_second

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
            print(f"⚠️ Uyarı: '{dosya_yolu}' bulunamadı, bu dosya atlanıyor...")

    if toplam_hasta == 0:
        print("Hata: İşlenecek geçerli bir hasta verisi bulunamadı.")
        return

    print(f"--- 1:1 GERÇEK ZAMANLI SİMÜLASYON BAŞLIYOR ({toplam_hasta} Hasta Aynı Anda İşleniyor) ---")
    await asyncio.gather(*tasks)
    print("\n--- Tüm Hastaların Simülasyonu Tamamlandı ---")