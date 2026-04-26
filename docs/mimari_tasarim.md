# 🏗️ Mimari Tasarım Dokümanı - Sorumlu: Ceren Yılmaz

## 📋 İÇİNDEKİLER

* **[1. SİSTEMSEL BAKIŞ VE VERİ AKIŞI](#1-si̇stemsel-bakiş-ve-veri̇-akişi)**
  * [1.1. Sistem Tanımı](#11-sistem-tanımı)
  * [1.2. Alt Sistemler](#12-alt-sistemler)
  * [1.3. Veri Akış Şeması](#13-veri-akış-şeması)
* **[2. KLİNİK MANTIK, ALGORİTMALAR VE ARAYÜZLER](#2-kli̇ni̇k-mantik-algori̇tmalar-ve-arayüzler)**
  * [2.1. Z-Skoru ve Artefakt Tespiti (Gürültü Filtreleme)](#21-z-skoru-ve-artefakt-tespiti-gürültü-filtreleme)
  * [2.2. Klinik Algoritmalar ve Hibrit Karar Mantığı](#22-klinik-algoritmalar-ve-hibrit-karar-mantığı)
  * [2.3. Sistem Arayüzleri ve Veri İletişimi](#23-sistem-arayüzleri-ve-veri-iletişimi)
    * [2.3.1. Modüller Arası Veri Aktarım Arayüzü](#231-modüller-arası-veri-aktarım-arayüzü)
    * [2.3.2. Kullanıcı Arayüzü (Doctor Dashboard) Tanımları](#232-kullanıcı-arayüzü-doctor-dashboard-tanımları)
* **[3. NESNE YÖNELİMLİ TASARIM VE SINIFLAR](#3-nesne-yöneli̇mli̇-tasarim-ve-siniflar)**
  * [3.1. Çekirdek Sınıf Tanımları ve Veri Yapıları](#31-çekirdek-sınıf-tanımları-ve-veri-yapıları)
  * [3.2. Veri Transfer Modelleri (DTO)](#32-veri-transfer-modelleri-dto)
  * [3.3. Hibrit Kontrol Mantığı ve Sistem İşleyişi](#33-hibrit-kontrol-mantığı-ve-sistem-işleyişi)
* **[4. TEKNOLOJİ SEÇİMİ VE KODLAMA STANDARTLARI](#4-teknoloji̇-seçi̇mi̇-ve-kodlama-standartlari)**
  * [4.1. Kullanılacak Teknolojiler](#41-kullanılacak-teknolojiler)
  * [4.2. Kodlama Standartları ve Kurallar](#42-kodlama-standartları-ve-kurallar)
* **[5. TEST YÖNTEMLERİ VE KALİTE KONTROL](#5-test-yöntemleri̇-ve-kali̇te-kontrol)**
* **[6. KAYNAKÇA](#6-kaynakça)**

---

# 1. SİSTEMSEL BAKIŞ VE VERİ AKIŞI

Bu bölüm, gerçek zamanlı hasta takip sisteminin en üst seviye mimarisini, sistemin hiyerarşik yapısını ve verinin kaynaktan kullanıcıya ulaşana kadar geçtiği modüler yolları tanımlar.

## 1.1. Sistem Tanımı

Sistemin temel amacı, tıbbi cihazlardan gelen verilerdeki gürültüleri ayırt ederek alarm yorgunluğunu azaltmak ve klinik sağlık çalışanlarına yüksek doğruluklu karar destek mekanizması sunmayı hedeflemektedir.

Sistem hiyerarşisi üç ana katmandan oluşur:

1. **Uç Birim Katmanı:** Verinin üretildiği sensör veya simülasyon ortamı.
2. **Mantıksal İşlem Katmanı (Backend):** Karar destek algoritmalarının, hibrit kontrol mekanizmalarının ve veri doğrulama süreçlerinin yürütüldüğü FastAPI tabanlı merkez birim.
3. **Sunum Katmanı (Frontend):** Analiz sonuçlarının sağlık çalışanlarına interaktif dashboard'lar üzerinden sunulduğu kullanıcı arayüzü.

## 1.2. Alt Sistemler

Sistemin kararlı ve ölçeklenebilir çalışması için mimari şu alt modüllere bölünmüştür:

* **Veri Toplama (Ingestion):** Sensörlerden veya SensorSimulator modülünden gelen ham verileri kabul eder. Bu birim, gelen verileri sistem içerisinde standart bir paket yapısı olarak dolaşacak olan VitalSign nesnelerine dönüştürür.
* **İşleme (Processing):** Bu modül, hibrit bir mantıkla çalışır. RiskAnalyzer sınıfı aracılığıyla verileri hem kısa vadeli istatistiksel filtrelerden (Z-Skoru) hem de uzun vadeli klinik eşiklerden geçirir. Ayrıca MAP ve Şok İndeksi gibi hayati metrikleri hesaplar.
* **Alarm ve Bildirim (Alerting):** İşleme katmanından gelen analiz sonuçlarını değerlendirerek hastanın sağlık durumunu günceller. Kritik bir sapma tespit edildiğinde, sunum katmanına anlık "Klinik Alarm" iletisi gönderir ve görsel vurgulamalar yapar.
* **Veri Depolama ve Loglama:** Hasta kayıtları, tıbbi geçmiş ve analiz edilen trend verileri veri tabanında kalıcı hale getirilir.

## 1.3. Veri Akış Şeması

Verinin hasta başı monitöründen başlayıp doktorun ekranına ulaşana kadar izlediği süreç şu adımlardan oluşur:

1. **Ham Veri Üretimi:** Sensör veya simülasyon birimi tarafından zaman damgalı fizyolojik veriler üretilir.
2. **Paketleme:** Veri, VitalSign modeliyle standartlaştırılır ve Backend birimine iletilir.
3. **Ön İşleme (Z-Skoru Kontrolü):** Gelen her veri, SlidingWindow içerisindeki 5 dakikalık hareketli ortalamaya göre Z-Skoru testine tabi tutulur. Eğer Z değeri eşik değerini aşarsa, veri "artefakt" olarak işaretlenerek analiz dışı bırakılır.
4. **Hibrit Analiz:** Filtreden geçen temiz veri, HourlyBaseline içerisindeki uzun vadeli ortalamalarla ve klinik algoritmalarla (MAP, SI) karşılaştırılır.
5. **Durum Güncelleme:** Analiz sonuçlarına göre hastanın sağlık durumu (Normal, Artefakt veya Klinik Alarm) belirlenir.
6. **Sunum:** Sonuçlar PatientDashboardUI ve VitalHistoryChart modellerine dönüştürülerek HTTP REST API üzerinden Next.js arayüzüne aktarılır. Sağlık çalışanı, güncel veriyi ve alarmları dashboard üzerinden anlık olarak gözlemler.

<img width="1024" height="768" alt="Akış_Şeması" src="https://github.com/user-attachments/assets/21e6ebf0-ecca-43d5-8b5d-16c038bd934f" />
<div align="center"> Şekil 1:Akış Şeması </div>                                  


# 2. KLİNİK MANTIK, ALGORİTMALAR VE ARAYÜZLER

Bu bölüm, sistemin ham veriyi nasıl anlamlandırdığını, klinik riskleri hangi matematiksel modellerle saptadığını ve alt sistemlerin birbiriyle hangi protokoller üzerinden haberleştiğini tanımlar.

## 2.1. Z-Skoru ve Artefakt Tespiti (Gürültü Filtreleme)

Tıbbi sensörlerden gelen veriler hastanın hareket etmesi veya elektrotların oynaması gibi nedenlerle artefakt adı verilen gürültüler içerebilir. Sistemin hatalı alarm üretmesini önlemek için veriler analiz edilmeden önce dinamik bir istatistiksel süzgeçten geçirilir.

**Matematiksel Model:** Her bir veri noktası `SlidingWindow` sınıfı tarafından sağlanan son 5 dakikalık hareketli ortalama ($\mu$) ve standart sapma ($\sigma$) değerleri kullanılarak standartlaştırılır [6]:

$Z = (x - \mu) / \sigma$

* **Dinamik Koruma Mantığı:** Hesaplanan Z değeri, belirlenen `z_score_threshold` (eşik değer) sınırını aştığında veri noktası dışsal bir gürültü olarak yorumlanır.
* **Aksiyon:** Artefakt olarak işaretlenen bu veriler `data_buffer` yapısına dahil edilmez ve klinik hesaplamalara katılmaz. Böylece analitik sonuçların kirlenmesi önlenir.

## 2.2. Klinik Algoritmalar ve Hibrit Karar Mantığı

Sistem, sadece ham verilere bakmak yerine, bu verilerin birleşiminden türetilen ve klinik açıdan daha anlamlı olan metrikleri hibrit bir kontrol mekanizmasıyla takip eder.

| Algoritma / Metrik | Formül | Klinik Amacı |
| :--- | :--- | :--- |
| **Ortalama Arter Basıncı (MAP)**[4] | $MAP = [SBP + (2 \times DBP)] / 3$ | MAP < 65 mmHg durumu kritik sınır olarak kabul edilir. |
| **Şok İndeksi (SI)**[5] | $SI = HR / SBP$ | Gizli kanama veya kalp yetmezliğini saptar. SI > 0.9 risklidir. |

**Hibrit Kontrol Mekanizması:**

1. **Dinamik Koruma (Kısa Vadeli):** Z-Skoru ile anlık sinyal sıçramaları engellenir.
2. **Statik Koruma (Uzun Vadeli):** Kısa vadeli analizlerin kaçırabileceği kademeli bozulmaları (drift) tespit etmek için anlık veriler `HourlyBaseline` içerisindeki `static_mean` ile sürekli karşılaştırılır. Belirlenen sapma sınırı aşıldığında doğrudan "Klinik Alarm" tetiklenir.

## 2.3. Sistem Arayüzleri ve Veri İletişimi

Sistem bileşenleri arasındaki veri trafiği, 4. bölümde seçilen Python-FastAPI ve Next.js mimarisine en uygun ve sürdürülebilir yöntem olan HTTP REST API üzerinden kurgulanmıştır.

### 2.3.1. Modüller Arası Veri Aktarım Arayüzü

* **HTTP REST API (Short Polling):** Next.js arayüzü, FastAPI backend birimine belirli aralıklarla (örn: her 1-2 saniyede bir) istek göndererek güncel `PatientDashboardUI` verilerini çeker.
* **Veri Transfer Modelleri (DTO):** Sistem içerisinde işlenen analiz sonuçları, sunum katmanına aktarılırken `patientId`, `fullName`, `currentHealthStatus` ve `isAlarmActive` gibi alanları içeren JSON paketlerine dönüştürülür.

### 2.3.2. Kullanıcı Arayüzü (Doctor Dashboard) Tanımları

Arayüz, sağlık çalışanlarının bilişsel yükünü azaltacak ve hızlı karar vermesini sağlayacak şekilde tasarlanmıştır:

* **Kritik İzleme Paneli:** Klinik alarm durumundaki hastalar görsel olarak vurgulanır ve listenin üst sıralarına taşınır.
* **Görselleştirme:** `VitalHistoryChart` modeli kullanılarak ölçüm zamanı ve değer bazlı grafikler sunulur.
* **Hata ve Durum Bildirimleri:** Z-skoru filtresi nedeniyle veri reddedildiğinde veya sensör bağlantısı koptuğunda, kullanıcıya "Sinyal Kalitesi Düşük" veya "Sensör Bağlantısı Kesildi" gibi yönlendirici mesajlar anlık olarak iletilir.

# 3. NESNE YÖNELİMLİ TASARIM VE SINIFLAR

Bu bölüm, hasta takip sisteminin nesne yönelimli mimarisini, veri yapılarının teknik hiyerarşisini ve sınıfların birbirleriyle olan etkileşimini tanımlar. Sistem, verinin simülasyonundan başlayarak klinik karar destek aşamasına kadar olan süreci kapsülleme (encapsulation) ve tek sorumluluk (single responsibility) ilkelerine bağlı kalarak yönetir.

## 3.1. Çekirdek Sınıf Tanımları ve Veri Yapıları

Sistemin veri toplama, işleme ve analiz süreçleri aşağıdaki temel sınıflar üzerinden yürütülmektedir:

* **Patient:**
  * **Kimlik Verileri:** `patient_id`, `full_name`, `age`, `room_number`.
  * **Klinik Durum:** `current_health_status` (normal, artifact, clinical_alarm), `is_monitoring_active`, `last_update_timestamp`.
  * **Sistem Referansları:** `short_term_window`, `long_term_baseline`.
  * **Görevi:** Hastaya ait statik kimlik bilgileri ile dinamik sensör verilerini tek bir çatı altında birleştirir. Alt sistemlerin veri erişimini yetkilendirilmiş metotlar üzerinden koordine eder.

* **SensorSimulator:**
  * **Değişkenler:** `vital_frequency`, `target_vital_sign`, `simulated_noise_level`.
  * **Görevi:** Sistem testleri için zaman damgalı fizyolojik veriler üretir. Rutin okumaların yanı sıra çevresel gürültüleri (artefakt) ve yavaş seyreden klinik bozulmaları (drift) simüle eder.

* **VitalSign:**
  * **Değişkenler:** `measured_value`, `vital_type`, `time_stamp`.
  * **Görevi:** Ölçülen ham sensör verisini, sistem içerisinde kimlik kaybı yaşamadan dolaşabilecek standart bir veri paketine dönüştürür.

* **SlidingWindow:**
  * **Değişkenler:** `data_buffer`, `max_window_size`, `running_sum`, `running_sum_sq`.
  * **Görevi:** Kısa vadeli analizler için 5 dakikalık veri geçmişini tutar. Doğrusal tarama yerine, giren ve çıkan veriyi işleyerek sabit zamanlı $O(1)$ karmaşıklıkla hareketli ortalama ($\mu$) ve standart sapma ($\sigma$) hesaplar.

* **HourlyBaseline:**
  * **Değişkenler:** `static_mean`, `last_update_time`.
  * **Görevi:** Her saat başı hastanın genel ortalamasını dondurarak sistemin uzun vadeli referans noktasını oluşturur.

* **RiskAnalyzer:**
  * **Değişkenler:** `z_score_threshold`, `static_deviation_limit`,
  * **Görevi:** Dinamik Z-Skoru ve statik referans eşiklerini kullanarak gelen verinin doğruluk ve risk analizini gerçekleştirir.

## 3.2. Veri Transfer Modelleri (DTO)

Çekirdek sistemde işlenen analiz sonuçları, sunum katmanına (Dashboard) aktarılırken sistem mimarisine uygun Data Transfer Object modellerine dönüştürülür:

* **PatientDashboardUI:** `patientId`, `fullName`, `currentHealthStatus`, `roomNumber`, `isAlarmActive`.
* **VitalHistoryChart:** `vitalType`, `measurementTime`, `measuredValue`.

## 3.3. Hibrit Kontrol Mantığı ve Sistem İşleyişi

Sistemin karar destek mekanizması, birbirini doğrulayan iki aşamalı bir mimari üzerine kuruludur:

1. **Isınma (Cold Start) Evresi:** Sistem başlatıldığında `data_buffer` hedef boyuta ulaşana kadar istatistiksel filtreleme askıya alınır ve ortalama değer mevcut veri sayısına bölünerek hesaplanır.
2. **Gürültü İzolasyonu (Dinamik Koruma):** Gelen `VitalSign` paketinin anlık Z-Skoru, `z_score_threshold` değerini aştığında sistem bunu dışsal bir gürültü (artefakt) olarak yorumlar. Bu veriler `data_buffer` yapısına dahil edilmez, böylece analitik hesaplamaların kirlenmesi önlenir.
3. **Klinik Sapma Tespiti (Statik Koruma):** Kısa vadeli hareketli ortalamalar, kademeli bozulmaları (drift) kaçırma eğilimindedir. Bunu engellemek için anlık veriler, `HourlyBaseline` içerisindeki `static_mean` ile sürekli karşılaştırılır. Belirlenen `static_deviation_limit` aşıldığında sistem doğrudan "Klinik Alarm" durumunu tetikler.

# 4. TEKNOLOJİ SEÇİMİ VE KODLAMA STANDARTLARI

Bu bölümde projede hangi araçların kullanılacağı, neden bu araçların seçildiği ve kod yazarken dikkat edilecek hususlar açıklanmıştır.

## 4.1. Kullanılacak Teknolojiler

Proje, birbirini tamamlayan 3 ana parçadan oluşmaktadır:

* **Frontend (Next.js):** Kullanıcının (sağlık çalışanı) etkileşime gireceği web arayüzünün tasarımı için Next.js tercih edilmiştir. Modern ve gelişmiş arayüz bileşenleri ile hızlı sayfa yükleme süreleri kullanıcı deneyimini üst seviyeye çıkaracaktır.[2]
* **Backend (Python - FastAPI):** Hasta verileri üzerinde mantıksal ve matematiksel işlemleri yürütmek için tercih edilmiştir. Python'ın güçlü kütüphaneleri sayesinde Z-Skoru ve diğer sağlık verisi analizlerinin hızlı ve hatasız gerçekleştirilmesi hedeflenmektedir.[1]
* **Veritabanı (PostgreSQL):** Hasta kayıtlarının, tıbbi geçmişin ve sistem loglarının güvenli, düzenli ve kalıcı bir şekilde saklanması için tercih edilmiştir. İlişkisel yapısı sayesinde veriler kolayca yönetilecektir.[3]

## 4.2. Kodlama Standartları ve Kurallar

Yazılımın kolay okunabilir ve geliştirilebilir olması için şu standartlar uygulanacaktır:

* **İsimlendirme:** Frontend kısmında camelCase, Backend kısmında ise snake_case standartları zorunlu tutulmuştur.
* **Hata Yönetimi:** Sistemin kararlı bir şekilde çalışmasını sağlamak ve beklenmedik durumlarda (bağlantı hatası, veri kaybı vb.) sistemin tamamen çökmesini önlemek amacıyla şu adımlar izlenecektir.
  * **Merkezi Hata Yakalama (Global Excepting Handling) :** Python/FastAPI tarafında tüm API uç noktalarını kapsayan merkezi bir hata yakalayıcı (Middleware) kullanılacaktır. Bu yapı, herhangi bir işlem sırasında hata oluştuğunda sistemin kapanmasını engelleyerek kullanıcıya standart bir hata mesajı ve uygun bir HTTP durum kodu (400 Bad Request, 500 Internal Server Error vb.) dönecektir.
  * **Sensör ve Veri Kaybı Protokolü:** Veri akışında kopma yaşandığında (Time-out), sistem otomatik olarak son başarılı veriyi baz alacak ve arayüze "Sensör Bağlantısı Kesildi" uyarısını iletecektir. Hatalı veya eksik girilen hasta verileri (negatif kalp atımı, mantıksız ölçüm değerleri) daha veritabanına kaydedilmeden Validation (Doğrulama) katmanında engellenecektir.
  * **Hata Günlüğü (Logging):** Oluşan tüm teknik hatalar, ileride analiz edilmek üzere zaman damgası (timestamp) ve hata tipi ile birlikte bir log dosyasına kaydedilecektir. Bu, bakım aşamasında hataların kaynağını bulmamızı hızlandıracaktır.
  * **Arayüz Geri Bildirimleri:** Kullanıcıya "Sistem hatası" gibi genel ifadeler yerine, sorunun ne olduğunu açıklayan ("Veritabanına ulaşılamıyor, lütfen internetinizi kontrol edin" gibi ) yönlendirici mesajlar Next.js arayüzü üzerinden anlık olarak sunulacaktır.
* **Dökümantasyon:** Her fonksiyonun görevi ve aldığı parametreler kod içerisinde açıklama satırlarıyla belirtilecektir.

# 5. TEST YÖNTEMLERİ VE KALİTE KONTROL

Waterfall modeline uygun olarak, yazılımın doğruluğu 3 aşamalı test süreciyle kontrol edilecektir:

* **Birim Testleri:** Yazılan her bir fonksiyonun (özellikle Z-Skoru hesaplama algoritmalarının) tek başına doğru sonuç verip vermediği kontrol edilecektir.
* **Entegrasyon Testleri:** Next.js ön yüzü ile Python arka yüzünün birbiriyle uyumlu çalışıp çalışmadığı ve veri alışverişinin (API) sorunsuz olduğu denetlenecektir.
* **Stres Testleri:** Sistemin yoğun veri girişi altında (mesela aynı anda çok sayıda hastadan veri gelmesi) performansını koruyup korumadığı ölçülecektir.

# 6. KAYNAKÇA

[1] FastAPI Documentation (2023) https://fastapi.tiangolo.com/.

[2] Next.js Documentation (2023) https://nextjs.org/docs.

[3] PostgreSQL Global Development Group (2023) https://www.postgresql.org/docs/.

[4] Moran, J. L., & Solomon, P. J. (2012). *A review of the mean arterial pressure and its clinical relevance*. Journal of Critical Care.

[5] Allgöwer, M., & Burri, C. (1967). *The "Shock Index"*. Deutsche Medizinische Wochenschrift.

[6] Journal of Clinical Engineering. *Standard Deviation and Z-Score Applications in Medical Signal Processing*.
