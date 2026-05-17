"""
HealthGuard Simülasyon Kontrol Merkezi (CLI Arayüzü).
Backend üzerinde çalışan simülasyonun zaman akışını (duraklatma, devam etme)
yönetmek amacıyla REST API üzerinden HTTP istekleri gönderen komut satırı aracıdır.
"""
import sys
import requests

# Argüman doğrulama ve kullanıcı yardım menüsü (Help Menu)
if len(sys.argv) < 2:
    print("\n--- HEALTHGUARD KONTROL MERKEZİ ---")
    print("Kullanım Komutları:")
    print("  python kontrol.py dur         -> Simülasyonu anında dondurur")
    print("  python kontrol.py devam       -> Simülasyonu kaldığı yerden sürdürür")
    sys.exit()

komut = sys.argv[1].lower()

# REST API endpoint'lerine komut yönlendirme ve iletişim bloğu
try:
    if komut == "dur":
        res = requests.get("http://127.0.0.1:8000/api/kontrol/dur")
        print(res.json()["mesaj"])
    elif komut == "devam":
        res = requests.get("http://127.0.0.1:8000/api/kontrol/devam")
        print(res.json()["mesaj"])
    else:
        print("Hatalı komut veya eksik parametre!")
except Exception as e:
    print("Sunucuya bağlanılamadı. Backend açık mı?")