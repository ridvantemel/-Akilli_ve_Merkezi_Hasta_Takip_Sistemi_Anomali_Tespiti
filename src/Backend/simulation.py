"""
HealthGuard: Klinik Simülasyon ve Anomali Loglama Motoru
-------------------------------------------------------
Bu modül, geçmiş hasta verilerini (CSV formatında) okuyarak HealthGuard Karar Destek 
Algoritmasını (RiskAnalyzer) maksimum hızda test etmek için tasarlanmıştır.

Alarm Yorgunluğunu (Alarm Fatigue) önleme prensipleri doğrultusunda, hastanın 
stabil olduğu 'Normal' durumlar terminalde gizlenir. Sistem sadece:
1. Kritik Tıbbi Krizleri (Asistol, Şok, Hipoksi vb.)
2. Sensör / Donanım Artefaktlarını (Hareket, Kopma)
tespit ettiğinde, saniye bazlı filtreleme (Throttling) uygulayarak rapor üretir.
"""

import pandas as pd
from analyzer import RiskAnalyzer
import schemas

def run_simulation(csv_file_path: str):
    """
    Belirtilen CSV dosyasındaki hasta hayati bulgularını satır satır okur ve 
    analiz motoruna gönderir. Sadece anomalileri saniye bazlı filtreleyerek ekrana basar.
    
    Args:
        csv_file_path (str): Analiz edilecek hasta veri setinin dosya yolu.
    """
    # 1. Analiz Motorunu Başlat
    analyzer = RiskAnalyzer()
    
    try:
        df = pd.read_csv(csv_file_path)
    except FileNotFoundError:
        print(f"HATA: '{csv_file_path}' dosyası bulunamadı. Lütfen dosya yolunu kontrol edin.")
        return

    print(f"--- HealthGuard: ANOMALİ ODAKLI SİMÜLASYON ({csv_file_path}) ---")
    print("Durum: 'Normal' periyotlar gizlendi. Sadece kritik krizler ve donanım uyarıları izleniyor...\n")

    toplam_anomali_sn = 0
    last_printed_second = -1 

    # 2. Veri Setini Akış (Stream) Mantığıyla Tarama
    for index, row in df.iterrows():
        # Veritabanından veya donanımdan geliyormuş gibi Data Transfer Object (DTO) oluşturulur
        vital_data = schemas.VitalSignBase(
            patient_id=int(row['id']),
            isim=str(row['isim']),
            yas=int(row['yas']),
            kan_grubu=str(row['kan_grubu']),
            heart_rate=row['hr'],
            respiration=row['rr'],
            systolic_bp=row['sys'],
            diastolic_bp=row['dia'],
            sao2=row['spo2'],
            temperature=row['temp'],
            elapsed_time=float(row['elapsed_time'])
        )
        
        # Karar Destek Motorunu Besle: Her satır, hafızayı (SlidingWindow) ve 
        # zamanlayıcıları (Persistence Counters) güncel tutmak için analiz edilmek zorundadır.
        result = analyzer.analyze_vitals(vital_data)

        # Simülasyonun o anki tam saniyesi hesaplanır
        current_second = int(vital_data.elapsed_time)
        
        # 3. Anomali Tespiti ve Raporlama (Saniye Bazlı Filtreleme - Throttling)
        if result['status'] != "Normal":
            # Aynı saniye içinde daha önce log basılmadıysa ekrana yazdır (Terminal kirliliğini önler)
            if current_second > last_printed_second:
                z = result['z_scores']
                
                # Tıbbi kriz ile teknik donanım hatasının arayüzsel ayrımı
                if result['alarm']:
                    ikon = "🚨 KRİTİK ALARM"
                else:
                    ikon = "⚠️ TEKNİK UYARI"

                # Konsol Çıktısı (UI Simülasyonu)
                print(f"[Saniye: {current_second:03d}] {ikon} | {result['status']}")
                print(f"   ► Değerler : HR: {row['hr']} | SPO2: {row['spo2']} | MAP: {result['map']} | RR: {row['rr']}")
                print(f"   ► Z-Skor   : HR:{z['hr']} | SPO2:{z['spo2']} | SYS:{z['sys']}")
                print("-" * 75)
                
                toplam_anomali_sn += 1
                last_printed_second = current_second

    # 4. Simülasyon Özeti
    print(f"\n--- Analiz Tamamlandı ---")
    print(f"Simülasyon Özeti: Toplam {toplam_anomali_sn} saniye boyunca anomali (klinik kriz veya artefakt) tespit edildi.")


if __name__ == "__main__":
    # Test etmek istenen dosya adını buradan değiştirerek simülasyonu başlatabilirsiniz.
    hedef_dosya = 'hareket_artefakt_hasta.csv' 
    run_simulation(hedef_dosya)