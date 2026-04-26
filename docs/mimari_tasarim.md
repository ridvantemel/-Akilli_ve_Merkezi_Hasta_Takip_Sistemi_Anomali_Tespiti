# 🏗️ Mimari Tasarım Dokümanı - Sorumlu: Ceren Yılmaz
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
