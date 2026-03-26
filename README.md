# 🏥 Akıllı ve Merkezi Hasta Takip Sistemi (Anomali Tespiti)
### KTÜ Bilgisayar Mühendisliği | COM2010 - Yazılım Mühendisliği Projesi

Bu proje, hastanelerdeki "Alarm Yorgunluğu" (Alarm Fatigue) sorununu çözmek amacıyla, istatistiksel anomali tespiti (Z-Score) kullanarak kritik sağlık verilerini analiz eden merkezi bir takip sistemi sunar.

## 👥 Takım Üyeleri ve Roller

| Üye | Öğrenci No | Rol / Liderlik Görevi | GitHub Profili |
| :--- | :--- | :--- | :--- |
| **Umut Soysal** | 434367 | **Proje Yöneticisi** / Sunum ve Demo Lideri (%26 Puan Sorumlusu) | [@umutsysl](https://github.com/umutsysl) |
| **Rıdvan Temel** | 434319 | **Git Repo Lideri** (%24 Puan Sorumlusu) | [@ridvantemel](https://github.com/ridvantemel) |
| **Züleyha Gültekin** | 434320 | Gereksinim Analizi ve Proje Sonuç Lideri | [@zuleyhagultekin](https://github.com/zuleyhagultekin) |
| **Ceren Yılmaz** | 434352 | Mimari Tasarım Lideri | [@cerenyilmz](https://github.com/cerenyilmz) |

## 🚀 Proje Kapsamı ve Özellikler
* **Veri Simülasyonu:** 10+ hastadan gelen eşzamanlı veri akışını (nabız, oksijen vb.) modelleyen yazılım.
* **Anomali Tespiti:** Z-Score analizi ile verilerdeki tutarsız sapmaların tespiti ve alarmların filtrelenmesi.
* **Merkezi Dashboard:** Kritiklik seviyelerine göre önceliklendirilmiş gerçek zamanlı takip paneli.

## 🛠️ GitHub Çalışma Prensiplerimiz
1. **Branch Yönetimi:** `main` branch'i korunur. Her yeni özellik için `feature/ozellik-adi` dalı açılır.
2. **Commit Standartları:** Mesajlar **Conventional Commits** standardına uygun olacaktır (Örn: `feat:`, `fix:`, `docs:`).
3. **Senkronizasyon:** Haftalık periyotlarda anlamlı ve atomik commit'ler atılması zorunludur.

## 📁 Klasör Yapısı
* `/docs`: Gereksinim, Mimari ve Sonuç raporları.
* `/src`: Backend, Frontend ve Sensör simülasyon kodları.
* `/tests`: Algoritma ve entegrasyon testleri.
