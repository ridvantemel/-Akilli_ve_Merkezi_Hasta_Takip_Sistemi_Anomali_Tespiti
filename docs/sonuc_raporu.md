# 📋 Sonuç Raporu - Sorumlu: Züleyha Gültekin
# 0. GİRİŞ

**PROJE KONUSU:** İstatistiksel anomali tespiti kullanarak gereksiz alarmları eleyen, akıllı ve merkezi bir hasta takip sistemi.

---

## İÇİNDEKİLER

1. [PROBLEM TANIMI VE PROJENİN BAŞLATILMA GEREKÇESİ](#1-problem-tanimi-ve-projenin-baslatilma-gerekcesi)
   * 1.1 Problem Tanımı
   * 1.2 Projenin Başlatılma Gerekçesi
   * 1.3 Gereksinim Belirleme Süreçleri ve Literatür Taraması
2. [YAZILIM GELİŞTİRME METODOLOJİSİ](#2-yazilim-gelistirme-metodolojisi)
   * 2.1 Ardışıl Yapı ve Süreç Akışı
   * 2.2 Neden Waterfall Modeli?
3. [PAYDAŞ ANALİZİ](#3-paydas-analizi)
   * 3.1 İç Paydaşlar
   * 3.2 Dış Paydaşlar
4. [GEREKSİNİM ANALİZİ](#4-gereksinim-analizi)
   * 4.1 Fonksiyonel Gereksinimler
   * 4.2 Fonksiyonel Olmayan Gereksinimler (NFR)
   * 4.3 Donanımsal Gereksinimler
5. [GEREKSİNİMLERİN SINIFLANDIRILMASI](#5-gereksinimlerin-siniflandirilmasi)
6. [KULLANIM SENARYOLARI (USE CASES)](#6-kullanim-senaryolari-use-cases)
7. [SİSTEMSEL BAKIŞ VE VERİ AKIŞI](#7-sistemsel-bakis-ve-veri-akisi)
   * 7.1 Sistem Tanımı
   * 7.2 Alt Sistemler
   * 7.3 Veri Akış Şeması
8. [KLİNİK MANTIK, ALGORİTMALAR VE ARAYÜZLER](#8-klinik-mantik-algoritmalar-ve-arayuzler)
   * 8.1 Z-Skoru ve Artefakt Tespiti (Gürültü Filtreleme)
   * 8.2 Klinik Algoritmalar ve Hibrit Karar Mantığı
   * 8.3 Sistem Arayüzleri ve Veri İletişimi
     * 8.3.1 Modüller Arası Veri Aktarım Arayüzü
     * 8.3.2 Kullanıcı Arayüzü (Doctor Dashboard) Tanımları
9. [NESNE YÖNELİMLİ TASARIM VE SINIFLAR](#9-nesne-yonelimli-tasarim-ve-siniflar)
   * 9.1 Çekirdek Sınıf Tanımlamaları ve Veri Yapıları
   * 9.2 Veri Transfer Modelleri (DTO)
   * 9.3 Hibrit Kontrol Mantığı ve Sistem İşleyişi
10. [TEKNOLOJİ SEÇİMİ VE KODLAMA STANDARTLARI](#10-teknoloji-secimi-ve-kodlama-standartlari)
    * 10.1 Kullanılacak Teknolojiler
    * 10.2 Kodlama Standartları ve Kurallar
11. [TEST YÖNTEMLERİ VE KALİTE KONTROL](#11-test-yontemleri-ve-kalite-kontrol)
12. SONUÇ VE DEĞERLENDİRME 
13. KAYNAKÇA 

---

## 1. PROBLEM TANIMI VE PROJENİN BAŞLATILMA GEREKÇESİ

### 1.1 Problem Tanımı
Günümüz sağlık sistemlerinde, yatan hastaların yaşamsal bulgularının (nabız, oksijen satürasyonu, vücut ısısı vb.) takibi büyük oranda sağlık personelinin belirli periyotlarla gerçekleştirdiği manuel ölçümlere dayanmaktadır. Ancak bu geleneksel yöntem, kritik durumdaki hastaların anlık değişimlerinin gözden kaçmasına veya müdahale sürelerinin uzamasına neden olabilmektedir. İnsan faktörüne bağlı veri giriş hataları ve sürekli izleme eksikliği, hastanelerdeki merkezi takip mekanizmalarının dijitalleşmesini zorunlu kılmaktadır **[1]**.

### 1.2 Projenin Başlatılma Gerekçesi
Bu proje, sağlık personeli üzerindeki iş yükünü optimize etmek ve hasta güvenliğini en üst seviyeye çıkarmak amacıyla başlatılmıştır. Projenin temel gerekçeleri şu başlıklar altında toplanmıştır:

* **Anlık İzleme İhtiyacı:** Kritik eşik değerleri aşıldığında sistemin otomatik uyarı vermesi sağlanarak hızlı müdahale imkanı oluşturulacaktır **[2]**.
* **Hata Payının Azaltılması:** Manuel ölçüm ve kayıt süreçlerindeki hataların, otomatize edilmiş sensör verileriyle minimize edilmesi hedeflenmektedir.
* **Veri Sürekliliği:** Hastanın geçmişe dönük sağlık verilerinin grafiksel olarak analiz edilebilmesi, tanı ve tedavi süreçlerine veri temelli destek sunacaktır.
* **"Alarm Yorgunluğu"nun (Alarm Fatigue) Önlenmesi:** Mevcut tıbbi cihazlar genellikle statik alt ve üst limit (eşik değer) mantığıyla çalışmaktadır. *The Joint Commission* verilerine göre, hastanelerdeki tıbbi cihaz alarmlarının yaklaşık %85'i klinik bir müdahale gerektirmemektedir **[3]**. Bu durum sağlık personelinde bilişsel duyarsızlaşmaya yol açarak gerçek kriz anlarının gözden kaçmasına neden olabilmektedir. Projemiz, gereksiz alarmları eleyerek bu hayati riski ortadan kaldırmayı hedefler.

### 1.3 Gereksinim Belirleme Süreçleri ve Literatür Taraması
Projenin hazırlık aşamasında, sistemin kapsamını ve kullanıcı ihtiyaçlarını belirlemek amacıyla akademik literatür taranmış ve aşağıdaki yöntemler kullanılmıştır:

* **Görüşmeler ve Anketler:** Mevcut sistemdeki aksaklıkları ve sahadaki pratik zorlukları çok boyutlu analiz edebilmek amacıyla; hastane personelinin yanı sıra tıp eğitimi alan ve klinik staj tecrübesine sahip öğrencilerle de görüşmeler gerçekleştirilmiştir. Yapılan bu anket ve mülakatlar sayesinde, manuel hasta takibinin yarattığı iş yükü, asılsız alarmların personel üzerindeki etkileri ve akıllı bir merkezi sistemden beklentiler birinci ağızdan doğrulanmıştır.
* **Beyin Fırtınası ve Çalıştaylar:** Proje ekibi ile düzenlenen oturumlarda sistemin mimarisi ve sensör entegrasyonu üzerine teknik gereksinimler netleştirilmiştir. Ayrıca bu süreçte projenin yaşam döngüsü tartışılmış; sağlık alanı gibi sıfır hata toleransı gerektiren ve proje gereksinimlerinin en baştan kesin hatlarla belirlenmesini zorunlu kılan bu sistem için en uygun yazılım geliştirme metodolojisinin Ardışıl Yaklaşım (Sequential Approach) temelindeki Şelale (Waterfall) Modeli olduğuna karar verilmiştir.
* **Kullanım Senaryoları ve Prototipleme:** Sistemin işleyişini somutlaştırmak adına örnek kullanım senaryoları oluşturulmuş ve Python tabanlı simülasyonlar ile düşük sadakatli (low-fidelity) prototipler geliştirilmiştir **[4]**.

---

## 2. YAZILIM GELİŞTİRME METODOLOJİSİ

Projemizin tipi "mission-critical systems" ve "life-critical systems" olarak ele alındığından, projenin yönetiminde ve geliştirilmesinde, yazılım dünyasında kabul görmüş klasik yaklaşımlardan biri olan Waterfall (Şelale) modeli benimsenmiştir. Bu modelin seçilme nedeni, projenin kapsamının ve gereksinimlerinin başlangıç aşamasında net bir şekilde tanımlanmış olması ve sürecin disiplinli bir hiyerarşiyle yönetilmek istenmesidir.

### 2.1 Ardışıl Yapı ve Süreç Akışı
Projemiz, Şelale modelinin yapısı gereği ardışıl (sequential) bir yapıda ilerleyecektir. Bu sebeple, her bir aşama tamamlanmadan ve gerekli çıktılar üretilmeden bir sonraki aşamaya geçilmeyecektir. Sürecin temel adımları şunlardır:

1. **Gereksinim Analizi:** Projenin tüm fonksiyonel ve fonksiyonel olmayan gereksinimleri bu raporda belirtilip temel alınacaktır.
2. **Sistem Tasarımı:** Analiz aşamasında belirlenen ihtiyaçlara göre veritabanı mimarisi, UML diyagramları ve arayüz tasarımları oluşturulacaktır.
3. **Kodlama:** Tasarım belgelerine sadık kalınarak yazılımın geliştirme süreci yürütülecektir.
4. **Test ve Entegrasyon:** Geliştirilen modüller birleştirilecek ve başlangıçta belirlenen hedef gereksinimleri karşılayıp karşılamadığı test edilecektir.
5. **Teslimat ve Bakım:** Yazılım son kullanıcıya sunulacak ve hata giderme çalışmaları üzerinde çalışılacaktır.

### 2.2 Neden Waterfall Modeli?
* **Netlik:** Gereksinimlerin projenin başında netleştirilmesi, geliştirme ekibinin yol haritasını kesinleştirir.
* **Disiplin:** Her aşamanın sonunda bir çıktı üretilmesi, projenin takibini kolaylaştırır.
* **Hata Yönetimi:** Analiz aşamasında yapılan titiz çalışma, ilerleyen süreçte oluşabilecek köklü yapısal değişiklik riskini en aza indirir.

---

## 3. PAYDAŞ ANALİZİ

Projenin başarısından etkilenen veya projeyi etkileyebilecek tüm kişi ve gruplar aşağıda belirtilmiştir.

### 3.1 İç Paydaşlar
Doğrudan proje ekibi içerisinde yer alan ve geliştirme sürecine katkıda bulunan paydaşlar.

* **Proje Geliştirme Ekibi:** Yazılımın tasarımı, kodlanması ve test edilmesinden sorumlu olan ekip üyelerimiz.
  * Rıdvan Temel, Ceren Yılmaz, Umut Soysal, Züleyha Gültekin.
* **Proje Yöneticisi:** Kaynakların yönetimi ve zaman çizelgesine uyumdan sorumlu kişi.
  * Umut Soysal
* **Akademik Danışman/Müşteri:** Projenin teknik yeterliliğini onaylayan kişi/kurum.
  * Sedat Görmüş – Dersin Sorumlusu

### 3.2 Dış Paydaşlar
Sistemi kullanacak veya sistemden dolaylı olarak etkilenecek paydaşlar.

* **Son Kullanıcılar / Hedef Kitle:** Sistemin arayüzü ile doğrudan etkileşime girecek olan en kritik grup.
  * Hastanelerdeki doktorlar ve hemşireler.
  * *- Hastanelerdeki hastalar sistemi doğrudan kullanmayacak olsalar bile sistemden dolaylı olarak en çok etkilenecek olan paydaşlardır.*
* **Sistem Yöneticileri:** Yazılımın bakımını yapacak ve veritabanı yönetimini sağlayacak kişi/kişiler. (İlk aşamada buradaki paydaşlar yine bizim ekibimizin üyeleri olacaktır. Ancak olur da projemiz kabul görüp demodan gerçek hayata uyarlanırsa bu kısım için gerekli personel ayarlanacaktır.)

---

## 4. GEREKSİNİM ANALİZİ

### 4.1 Fonksiyonel Gereksinimler

* **Veri Toplama:** Sistem, gelen ham fizyolojik veriyi (EKG, Nabız) kayıp olmadan tampon belleğe almalıdır.
* **Dinamik Parametre Hesaplama:** Sistem, her hasta için son 300 saniyelik (5 dakika) veri kümesini kapsayan bir "Kayar Pencere" (Sliding Window) mekanizması kullanılmalıdır. Bu pencere üzerinden anlık Ortalama (μ) ve Standart Sapma (σ) değerleri her saniye güncellenmelidir.
* **İstatistiksel Normalizasyon:** Gelen her x veri noktası için hareketli bir pencere (sliding window) üzerinden anlık μ (ortalama) ve σ (standart sapma) değerleri kullanılarak, Z = (x - μ) / σ formülü aracılığıyla Z-puanı hesaplanmalıdır. (Sistemde kullanılan Z = (x - μ) / σ modeli, verinin normal dağılıma sahip olduğu varsayımıyla çalışır. Gürültülü veriler (hareket artefaktları gibi) genellikle bu dağılımın çok dışında (outlier) kaldığından, Z puanının aşırı yüksek çıkması sayesinde bu veriler sistem tarafından 'geçersiz' sayılarak alarm kirliliğinin önüne geçilmesi hedeflenmektedir.)
* **Veri Sınıflandırma ve Karar Mekanizması:** Hesaplanan Z-puanı sonucuna göre sistem şu aksiyonları almalıdır:
  * **Normal Durum:** Eğer |Z| ≤ 2 ise, veri normal kabul edilmeli ve sadece izleme ekranı güncellenmelidir.
  * **Uyarı Durumu:** Eğer 2 < |Z| ≤ 3 ise ekrandaki hasta kutucuğu sarı renge dönmeli, sesli uyarı verilmemelidir. Personelin hastaya "göz atması" gerektiği bildirilmelidir.
  * **Gerçek Alarm:** Eğer 3 < |Z| ≤ 5 ise ve bu sapma ardışık 3 saniye boyunca devam ediyorsa, sistem "Kritik Durum" alarmı vermelidir.
  * **Gürültü/Hata:** Eğer |Z| ≥ 5 ise (biyolojik limitlerin ötesinde ani bir sıçrama), sistem bunu sensör yerinden oynaması veya hasta hareketi kaynaklı "gürültü" olarak sınıflandırmalı, sesli alarmı tetiklenmemelidir ve ekranda "Sinyal Kalitesi Düşük" uyarısı gösterilmelidir.
* **Hasta Bazlı Kalibrasyon:** Sistem, her hastanın son 5 dakikalık verisini kullanarak o hastaya özel başlangıç μ ve σ parametrelerini otomatik oluşturmalıdır.
* **Merkezi İzleme Paneli:** İzleme panelinde aynı anda en az 10 hastanın verisi, Z-puanı bazlı risk seviyelerine göre (Yeşil, Sarı, Kırmızı) listelenmelidir.
* **Olay Günlüğü/Logging:** Her alarm durumu; alarmın nedeni, o andaki Z-puanı ve müdahale ile birlikte veri tabanına kalıcı olarak işlenmelidir.

### 4.2 Fonksiyonel Olmayan Gereksinimler (NFR)

* **Gerçek Zamanlılık - Latency:** Bir aritmi veya kriz anı gerçekleştikten sonra, alarmın ekrana düşme süresi toplamda 500 ms'yi aşmamalıdır.
* **Doğruluk - Accuracy:** Gürültü ve gerçek alarmı ayırt etme algoritmasının "Duyarlılık" (Sensitivity) oranı en az %95 olmalıdır.
* **Güvenilirlik - Availability:** Sistem, kesintisiz çalışabilmeli; olası bir çökmede (fail-over) en geç 10 saniye içinde kendini yeniden başlatabilmelidir.
* **Kullanılabilirlik:** Arayüz tasarımı, tıbbi personelin stres altındayken bile yanlış okuma yapmayacağı şekilde yüksek kontrastlı ve büyük fontlu ve sade bir yapıda tasarlanmalıdır.

### 4.3 Donanımsal Gereksinimler

* **İşlemci Birimi:** Veri işleme hızı için minimum 4 çekirdekli bir işlemci kullanılmalıdır.
* **Bellek:** İstatistiksel hesaplamaların ve "sliding window" verilerinin hızlı işlenmesi için en az 16 GB RAM tercih edilmelidir.
* **Depolama:** Yüksek hızlı okuma/yazma (IOPS) gereksinimi için Yüksek hızlı SSD birimi seçilmelidir (Veri tabanı logları için).
* **Ekran:** İzleme paneli için çözünürlüğü ve boyutu yeterli seviyede monitör kullanılmalıdır.

---

## 5. GEREKSİNİMLERİN SINIFLANDIRILMASI

Projenin hayati fonksiyonlarını (hasta güvenliği), operasyonel verimliliğini, sistem performansını ve kullanıcı önceliğini göz önüne alarak gereksinimleri önem sırasına göre şu şekilde sınıflandırabiliriz:

### 1. Must Have (Olmazsa Olmazlar):
Bu kategorideki maddeler, sistemin temel işleyişi ve tıbbi güvenilirlik için kritik olan, eksikliği durumunda projenin başarısız sayılacağı gereksinimlerdir.
* Veri Toplama ve İşleme: Ham fizyolojik verilerin (EKG, Nabız) kayıpsız toplanması ve son 5 dakikalık veriye dayalı hasta bazlı otomatik kalibrasyon.
* Dinamik Hesaplama Mekanizması: 5 dakikalık kayar pencere (Sliding Window) kullanımı ve her saniye güncellenen Z-puanı hesaplaması.
* Kritik Alarm Yönetimi: 3 < |Z| ≤ 5 aralığında ve 3 saniye süren sapmalarda "Kritik Durum" alarmı verilmesi.
* Gürültü Ayıklama: |Z| ≥ 5 durumunda bunun gürültü olarak sınıflandırılıp yanlış alarmın engellenmesi. (Alarm kirliliğinin önlenmesi için hayati)
* Gerçek Zamanlılık (NFR): Gecikme süresinin (Latency) 500 ms altında tutulması.
* Güvenilirlik: Sistemin olası bir çökmede 10 saniye içinde yeniden başlaması.

### 2. Should Have (Olmalı):
Sistemin için çok önemli olan ancak yokluğu durumunda geçici manuel çözümlerle veya kısıtlı kapasiteyle çalışmanın sürdürülebileceği gereksinimlerdir.
* Uyarı Mekanizması: 2 < |Z| ≤ 3 aralığında görsel (sarı renk) uyarı verilmesi ve personelin bilgilendirilmesi.
* Merkezi İzleme Paneli: En az 10 hastanın risk seviyelerine göre listelenmesi.
* Olay Günlüğü (Logging): Alarmların ve müdahalelerin veritabanına kalıcı olarak işlenmesi.
* Donanımsal Performans: Kesintisiz veri işleme için 4 çekirdekli işlemci, 16 GB RAM ve yüksek hızlı SSD kullanımı.
* Doğruluk Oranı (NFR): Algoritmanın duyarlılık (Sensitivity) oranının en az %95 olması.

### 3. Could Have (Olsa İyi Olur):
Sistem performansını veya kullanıcı deneyimini arttıran ancak projenin ana hedefini doğrudan etkilemeyen "ekstra" özelliklerdir.
* Gelişmiş Kullanılabilirlik: Stres altında yanlış okumayı önleyecek yüksek kontrastlı ve büyük fontlu özel arayüz tasarımı.
* Ekran Donanımı: İzleme paneli için yüksek çözünürlüklü ve geniş boyutlu monitör tercihi.

---

## 6. KULLANIM SENARYOLARI (USE CASES)

Kullanıcının adım adım sistemle nasıl etkileşime girdiği diyagramda belirtilmiştir.

<img width="2267" height="1587" alt="image" src="https://github.com/user-attachments/assets/c9c60e30-ab39-4e0b-a4ce-120e685d1cfb" />

---

## 7. SİSTEMSEL BAKIŞ VE VERİ AKIŞI

Bu bölüm, gerçek zamanlı hasta takip sisteminin en üst seviye mimarisini, sistemin hiyerarşik yapısını ve verinin kaynaktan kullanıcıya ulaşana kadar geçtiği modüler yolları tanımlar.

### 7.1 Sistem Tanımı
Sistemin temel amacı, tıbbi cihazlardan gelen verilerdeki gürültüleri ayırt ederek alarm yorgunluğunu azaltmak ve klinik sağlık çalışanlarına yüksek doğruluklu karar destek mekanizması sunmaktır.

Sistem hiyerarşisi üç ana katmandan oluşur:
1. **Uç Birim Katmanı:** Verinin üretildiği sensör veya simülasyon ortamı.
2. **Mantıksal İşlem Katmanı (Backend):** Karar destek algoritmalarının, hibrit kontrol mekanizmalarının ve veri doğrulama süreçlerinin yürütüldüğü FastAPI tabanlı merkez birim.
3. **Sunum Katmanı (Frontend):** Analiz sonuçlarının sağlık çalışanlarına interaktif dashboard'lar üzerinden sunulduğu kullanıcı arayüzü.

### 7.2 Alt Sistemler
Sistemin kararlı ve ölçeklenebilir çalışması için mimari şu alt modüllere bölünmüştür:
* **Veri Toplama (Ingestion):** Sensörlerden veya SensorSimulator modülünden gelen ham verileri kabul eder. Bu birim, gelen verileri sistem içerisinde standart bir paket yapısı olarak dolaşacak olan VitalSign nesnelerine dönüştürür.
* **İşleme (Processing):** Bu modül, hibrit bir mantıkla çalışır. RiskAnalyzer sınıfı aracılığıyla verileri hem kısa vadeli istatistiksel filtrelerden (Z-Skoru) hem de uzun vadeli klinik eşiklerden geçirir. Ayrıca MAP ve Şok İndeksi gibi hayati metrikleri hesaplar.
* **Alarm ve Bildirim (Alerting):** İşleme katmanından gelen analiz sonuçlarını değerlendirerek hastanın sağlık durumunu günceller. Kritik bir sapma tespit edildiğinde, sunum katmanına anlık "Klinik Alarm" iletisi gönderir ve görsel vurgulamalar yapar.
* **Veri Depolama ve Loglama:** Hasta kayıtları, tıbbi geçmiş ve analiz edilen trend verileri veri tabanında kalıcı hale getirilir.

### 7.3 Veri Akış Şeması
Verinin hasta başı monitöründen başlayıp doktorun ekranına ulaşana kadar izlediği süreç şu adımlardan oluşur:
1. **Ham Veri Üretimi:** Sensör veya simülasyon birimi tarafından zaman damgalı fizyolojik veriler üretilir.
2. **Paketleme:** Veri, VitalSign modeliyle standartlaştırılır ve Backend birimine iletilir.
3. **Ön İşleme (Z-Skoru Kontrolü):** Gelen her veri, SlidingWindow içerisindeki 5 dakikalık hareketli ortalamaya göre Z-Skoru testine tabi tutulur. Eğer Z değeri eşik değerini aşarsa, veri "artefakt" olarak işaretlenerek analiz dışı bırakılır.
4. **Hibrit Analiz:** Filtreden geçen temiz veri, HourlyBaseline içerisindeki uzun vadeli ortalamalarla ve klinik algoritmalarla (MAP, SI) karşılaştırılır.
5. **Durum Güncelleme:** Analiz sonuçlarına göre hastanın sağlık durumu (Normal, Artefakt veya Klinik Alarm) belirlenir.
6. **Sunum:** Sonuçlar PatientDashboardUI ve VitalHistoryChart modellerine dönüştürülerek HTTP REST API üzerinden Next.js arayüzüne aktarılır. Sağlık çalışanı, güncel veriyi ve alarmları dashboard üzerinden anlık olarak gözlemler.

---

## 8. KLİNİK MANTIK, ALGORİTMALAR VE ARAYÜZLER

<img width="1024" height="768" alt="Akış_Şeması" src="https://github.com/user-attachments/assets/21e6ebf0-ecca-43d5-8b5d-16c038bd934f" />
<div align="center"> Şekil 1:Akış Şeması </div> 

Bu bölüm, sistemin ham veriyi nasıl anlamlandırdığını, klinik riskleri hangi matematiksel modellerle saptadığını ve alt sistemlerin birbiriyle hangi protokoller üzerinden haberleştiğini tanımlar.

### 8.1 Z-Skoru ve Artefakt Tespiti (Gürültü Filtreleme)

Tıbbi sensörlerden gelen veriler hastanın hareket etmesi veya elektrotların oynaması gibi nedenlerle artefakt adı verilen gürültüler içerebilir. Sistemin hatalı alarm üretmesini önlemek için veriler analiz edilmeden önce dinamik bir istatistiksel süzgeçten geçirilir.

**Matematiksel Model:** Her bir veri noktası SlidingWindow sınıfı tarafından sağlanan son 5 dakikalık hareketli ortalama (μ) ve standart sapma (σ) değerleri kullanılarak standartlaştırılır **[5]**:

Z = (x - μ) / σ

* **Dinamik Koruma Mantığı:** Hesaplanan Z değeri, belirlenen z_score_threshold (eşik değer) sınırını aştığında veri noktası dışsal bir gürültü olarak yorumlanır.
* **Aksiyon:** Artefakt olarak işaretlenen bu veriler data_buffer yapısına dahil edilmez ve klinik hesaplamalara katılmaz. Böylece analitik sonuçların kirlenmesi önlenir.

### 8.2 Klinik Algoritmalar ve Hibrit Karar Mantığı

Sistem, sadece ham verilere bakmak yerine, bu verilerin birleşiminden türetilen ve klinik açıdan daha anlamlı olan metrikleri hibrit bir kontrol mekanizmasıyla takip eder.

| Algoritma / Metrik | Formül | Klinik Amacı |
| :--- | :--- | :--- |
| **Ortalama Arter Basıncı (MAP)[6]** | MAP = [SBP + (2 × DBP)] / 3 | MAP ≤ 65 mmHg durumu kritik sınır olarak kabul edilir. |
| **Şok İndeksi (SI)[7]** | SI = HR / SBP | Gizli kanama veya kalp yetmezliğini saptar. SI > 0.9 risklidir. |

**Hibrit Kontrol Mekanizması:**

1.  **Dinamik Koruma (Kısa Vadeli):** Z-Skoru ile anlık sinyal sıçramaları engellenir.
2.  **Statik Koruma (Uzun Vadeli):** Kısa vadeli analizlerin kaçırabileceği kademeli bozulmaları (drift) tespit etmek için anlık veriler HourlyBaseline içerisindeki static_mean ile sürekli karşılaştırılır. Belirlenen sapma sınırı aşıldığında doğrudan "Klinik Alarm" tetiklenir.

### 8.3 Sistem Arayüzleri ve Veri İletişimi

Sistem bileşenleri arasındaki veri trafiği, 10. bölümde seçilen Python-FastAPI ve Next.js mimarisine en uygun ve sürdürülebilir yöntem olan HTTP REST API üzerinden kurgulanmıştır.

#### 8.3.1 Modüller Arası Veri Aktarım Arayüzü

* **HTTP REST API (Short Polling):** Next.js arayüzü, FastAPI backend birimine belirli aralıklarla (örn: her 1-2 saniyede bir) istek göndererek güncel PatientDashboardUI verilerini çeker.
* **Veri Transfer Modelleri (DTO):** Sistem içerisinde işlenen analiz sonuçları, sunum katmanına aktarılırken patientId, fullName, currentHealthStatus ve isAlarmActive gibi alanları içeren JSON paketlerine dönüştürülür.

#### 8.3.2 Kullanıcı Arayüzü (Doctor Dashboard) Tanımları

Arayüz, sağlık çalışanlarının bilişsel yükünü azaltacak ve hızlı karar vermesini sağlayacak şekilde tasarlanmıştır:

* **Kritik İzleme Paneli:** Klinik alarm durumundaki hastalar görsel olarak vurgulanır ve listenin üst sıralarına taşınır.
* **Görselleştirme:** VitalHistoryChart modeli kullanılarak ölçüm zamanı ve değer bazlı grafikler sunulur.
* **Hata ve Durum Bildirimleri:** Z-skoru filtresi nedeniyle veri reddedildiğinde veya sensör bağlantısı koptuğunda, kullanıcıya "Sinyal Kalitesi Düşük" veya "Sensör Bağlantısı Kesildi" gibi yönlendirici mesajlar anlık olarak iletilir.

---

## 9. NESNE YÖNELİMLİ TASARIM VE SINIFLAR

Bu bölüm, hasta takip sisteminin nesne yönelimli mimarisini, veri yapılarının teknik hiyerarşisini ve sınıfların birbirleriyle olan etkileşimini tanımlar. Sistem, verinin simülasyonundan başlayarak klinik karar destek aşamasına kadar olan süreci kapsülleme (encapsulation) ve tek sorumluluk (single responsibility) ilkelerine bağlı kalarak yönetir.

### 9.1 Çekirdek Sınıf Tanımlamaları ve Veri Yapıları

Sistemin veri toplama, işleme ve analiz süreçleri aşağıdaki temel sınıflar üzerinden yürütülmektedir:

* **Patient:**
    * **Kimlik Verileri:** patient_id, full_name, age, room_number.
    * **Klinik Durum:** current_health_status (normal, artifact, clinical_alarm), is_monitoring_active, last_update_timestamp.
    * **Sistem Referansları:** short_term_window, long_term_baseline.
    * **Görevi:** Hastaya ait statik kimlik bilgileri ile dinamik sensör verilerini tek bir çatı altında birleştirir. Alt sistemlerin veri erişimini yetkilendirilmiş metotlar üzerinden koordine eder.
* **SensorSimulator:**
    * **Değişkenler:** vital_frequency, target_vital_sign, simulated_noise_level.
    * **Görevi:** Sistem testleri için zaman damgalı fizyolojik veriler üretir. Rutin okumaların yanı sıra çevresel gürültüleri (artefakt) ve yavaş seyreden klinik bozulmaları (drift) simüle eder.
* **VitalSign:**
    * **Değişkenler:** measured_value, vital_type, time_stamp.
    * **Görevi:** Ölçülen ham sensör verisini, sistem içerisinde kimlik kaybı yaşamadan dolaşabilecek standart bir veri paketine dönüştürür.
* **SlidingWindow:**
    * **Değişkenler:** data_buffer, max_window_size, running_sum, running_sum_sq.
    * **Görevi:** Kısa vadeli analizler için 5 dakikalık veri geçmişini tutar. Doğrusal tarama yerine, giren ve çıkan veriyi işleyerek sabit zamanlı O(1) karmaşıklıkla hareketli ortalama (μ) ve standart sapma (σ) hesaplar.
* **HourlyBaseline:**
    * **Değişkenler:** static_mean, last_update_time.
    * **Görevi:** Her saat başı hastanın genel ortalamasını dondurarak sistemin uzun vadeli referans noktasını oluşturur.
* **RiskAnalyzer:**
    * **Değişkenler:** z_score_threshold, static_deviation_limit.
    * **Görevi:** Dinamik Z-Skoru ve statik referans eşiklerini kullanarak gelen verinin doğruluk ve risk analizini gerçekleştirir.

### 9.2 Veri Transfer Modelleri (DTO)

Çekirdek sistemde işlenen analiz sonuçları, sunum katmanına (Dashboard) aktarılırken sistem mimarisine uygun Data Transfer Object modellerine dönüştürülür:

* **PatientDashboardUI:** patientId, fullName, currentHealthStatus, roomNumber, isAlarmActive.
* **VitalHistoryChart:** vitalType, measurementTime, measuredValue.

### 9.3 Hibrit Kontrol Mantığı ve Sistem İşleyişi

Sistemin karar destek mekanizması, birbirini doğrulayan iki aşamalı bir mimari üzerine kuruludur:

1.  **Isınma (Cold Start) Evresi:** Sistem başlatıldığında data_buffer hedef boyuta ulaşana kadar istatistiksel filtreleme askıya alınır ve ortalama değer mevcut veri sayısına bölünerek hesaplanır.
2.  **Gürültü İzolasyonu (Dinamik Koruma):** Gelen VitalSign paketinin anlık Z-Skoru, z_score_threshold değerini aştığında sistem bunu dışsal bir gürültü (artefakt) olarak yorumlar. Bu veriler data_buffer yapısına dahil edilmez, böylece analitik hesaplamaların kirlenmesi önlenir.
3.  **Klinik Sapma Tespiti (Statik Koruma):** Kısa vadeli hareketli ortalamalar, kademeli bozulmaları (drift) kaçırma eğilimindedir. Bunu engellemek için anlık veriler, HourlyBaseline içerisindeki static_mean ile sürekli karşılaştırılır. Belirlenen static_deviation_limit aşıldığında sistem doğrudan "Klinik Alarm" durumunu tetikler.

---

## 10. TEKNOLOJİ SEÇİMİ VE KODLAMA STANDARTLARI

Bu bölümde projede hangi araçların kullanılacağı, neden bu araçların seçildiği ve kod yazarken dikkat edilecek hususlar açıklanmıştır.

### 10.1 Kullanılacak Teknolojiler

Proje, birbirini tamamlayan 3 ana parçadan oluşmaktadır:

* **Frontend (Next.js):** Kullanıcının (sağlık çalışanı) etkileşime gireceği web arayüzünün tasarımı için Next.js tercih edilmiştir. Modern ve gelişmiş arayüz bileşenleri ile hızlı sayfa yükleme süreleri kullanıcı deneyimini üst seviyeye çıkaracaktır.**[8]**
* **Backend (Python - FastAPI):** Hasta verileri üzerinde mantıksal ve matematiksel işlemleri yürütmek için tercih edilmiştir. Python'ın güçlü kütüphaneleri sayesinde Z-Skoru ve diğer sağlık verisi analizlerinin hızlı ve hatasız gerçekleştirilmesi hedeflenmektedir.**[9]**
* **Veritabanı (PostgreSQL):** Hasta kayıtlarının, tıbbi geçmişin ve sistem loglarının güvenli, düzenli ve kalıcı bir şekilde saklanması için tercih edilmiştir. İlişkisel yapısı sayesinde veriler kolayca yönetilecektir.**[10]**

### 10.2 Kodlama Standartları ve Kurallar

Yazılımın kolay okunabilir ve geliştirilebilir olması için şu standartlar uygulanacaktır:

* **İsimlendirme:** Frontend kısmında camelCase, Backend kısmında ise snake_case standartları zorunlu tutulmuştur.
* **Hata Yönetimi:** Sistemin kararlı bir şekilde çalışmasını sağlamak ve beklenmedik durumlarda (bağlantı hatası, veri kaybı vb.) sistemin tamamen çökmesini önlemek amacıyla şu adımlar izlenecektir.
    * **Merkezi Hata Yakalama (Global Exception Handling):** Python/FastAPI tarafında tüm API uç noktalarını kapsayan merkezi bir hata yakalayıcı (Middleware) kullanılacaktır. Bu yapı, herhangi bir işlem sırasında hata oluştuğunda sistemin kapanmasını engelleyerek kullanıcıya standart bir hata mesajı ve uygun bir HTTP durum kodu (400 Bad Request, 500 Internal Server Error vb.) dönecektir.
    * **Sensör ve Veri Kaybı Protokolü:** Veri akışında kopma yaşandığında (Time-out), sistem otomatik olarak son başarılı veriyi baz alacak ve arayüze "Sensör Bağlantısı Kesildi" uyarısını iletecektir. Hatalı veya eksik girilen hasta verileri (negatif kalp atımı, mantıksız ölçüm değerleri) daha veritabanına kaydedilmeden Validation (Doğrulama) katmanında engellenecektir.
    * **Hata Günlüğü (Logging):** Oluşan tüm teknik hatalar, ileride analiz edilmek üzere zaman damgası (timestamp) ve hata tipi ile birlikte bir log dosyasına kaydedilecektir. Bu, bakım aşamasında hataların kaynağını bulmamızı hızlandıracaktır.
    * **Arayüz Geri Bildirimleri:** Kullanıcıya "Sistem hatası" gibi genel ifadeler yerine, sorunun ne olduğunu açıklayan ("Veritabanına ulaşılamıyor, lütfen internetinizi kontrol edin" gibi) yönlendirici mesajlar Next.js arayüzü üzerinden anlık olarak sunulacaktır.
* **Dökümantasyon:** Her fonksiyonun görevi ve aldığı parametreler kod içerisinde açıklama satırlarıyla belirtilecektir.

---

## 11. TEST YÖNTEMLERİ VE KALİTE KONTROL

Waterfall modeline uygun olarak, yazılımın doğruluğu 3 aşamalı test süreciyle kontrol edilecektir:

* **Birim Testleri:** Yazılan her bir fonksiyonun (özellikle Z-Skoru hesaplama algoritmalarının) tek başına doğru sonuç verip vermediği kontrol edilecektir.
* **Entegrasyon Testleri:** Next.js ön yüzü ile Python arka yüzünün birbiriyle uyumlu çalışıp çalışmadığı ve veri alışverişinin (API) sorunsuz olduğu denetlenecektir.
* **Stres Testleri:** Sistemin yoğun veri girişi altında (mesela aynı anda çok sayıda hastadan veri gelmesi) performansını koruyup korumadığı ölçülecektir.
## 12. SONUÇ VE DEĞERLENDİRME

Gereksinim analizi raporunda tanımlanan hedefler doğrultusunda yürütülen bu çalışma, istatistiksel anomali tespiti yöntemi kullanılarak sonuçlandırılmıştır. Proje süreci boyunca elde edilen veriler ve tasarımın pratikteki uygulanabilirliği, aşağıda sunulan sonuçlar ve değerlendirmeler ışığında analiz edilmiştir.

### 12.1 Elde Edilen Bulgular

Proje kapsamında geliştirdiğimiz sistemin performansını ve belirlediğimiz gereksinimleri ne ölçüde karşıladığını ölçmek için simülatör üzerinden çeşitli senaryolarla testler gerçekleştirdik. Yapılan testler sonucunda elde ettiğimiz başlıca bulgular şunlardır:

* **Eşzamanlı Veri İşleme ve Düşük Gecikme:** Python ve FastAPI ile kurduğumuz asenkron backend mimarisi, testlerimizde 10'dan fazla hastanın simüle edilmiş anlık sensör verisini (EKG, SpO2, Tansiyon) donanım darboğazı yaratmadan işleyebildi. WebSockets üzerinden ön yüze (Next.js) yapılan aktarımlarda gecikmeler hedeflenen milisaniye seviyelerinde kaldı ve sayfa yenilenmesine gerek kalmadan gerçek zamanlı (real-time) izleme sağlandı.
* **Gürültü Filtreleme ve Yanlış Alarmların Önlenmesi:** Geleneksel sabit eşikli sistemler yerine kurguladığımız 5 dakikalık kayan pencere (sliding window) ve Z-Skoru algoritmasının, hastanın "kendi normalini" belirlemede oldukça tutarlı sonuçlar verdiği gözlemlendi. Özellikle sadece nabzın aniden yükselip SpO2'nin stabil kaldığı test senaryolarında, sistem (Sensor Fusion mantığıyla) bunu bir kriz olarak değil "hareket artefaktı" olarak etiketledi ve gereksiz alarm oluşumunu engelledi.
* **Sensör Kopması ile Kritik Durum Ayrımı:** Sahada en çok sahte alarm üreten durumlardan birini test etmek amacıyla simülatör üzerinden hastanın kalp atışını 5'in altına düşürdük. Sistem doğrudan kalp durması (asistol) alarmı vermek yerine, çapraz doğrulama yaparak Ortalama Arter Basıncı (MAP ≥ 65) ve SpO2 (≥ 90) değerlerini kontrol etti. Diğer değerler normal olduğu için durumu doğru bir şekilde "Sensör Bağlantısı Kesildi" şeklinde sınıflandırarak personeli teknik arızaya yönlendirdi.
* **Zaman Sayacı (Hysteresis) Performansı:** Verilerde meydana gelen 1-2 saniyelik anlık bozulmaların sistemi tetiklemesini engellemek için eklediğimiz esneme payı (persistence limit) fonksiyonu başarıyla çalıştı. Sistemin anlık sıçramalarda alarm vermek yerine verinin tehlikeli bölgede belirli bir süre kalmasını beklemesi, baştaki temel problemimiz olan "alarm yorgunluğunu" azaltma hedefine doğrudan katkı sağladı.
* **Akıllı Triyaj ve Arayüz İşlevselliği:** Ön yüz testlerinde hastaların klinik durumlarına göre (Kritik/Kırmızı, Teknik Arıza/Sarı, Stabil/Yeşil) otomatik olarak sıralandığı doğrulandı. Kritik duruma (3 < |Z| ≤ 5) geçen hastanın arayüzde anında listenin en üstüne taşınması hedeflenen operasyonel hızı ve kullanılabilirliği karşıladı.

---

<img width="1600" height="803" alt="image" src="https://github.com/user-attachments/assets/e0f810a9-d851-48c6-bd80-e16d8df71499" />
  
<p align="center">
  <em>Şekil 2: Arayüzden bir görüntü</em>
</p>

<img width="1600" height="813" alt="image" src="https://github.com/user-attachments/assets/895125b6-abdd-41b7-8208-7ad112cf7c31" />

<p align="center">
<em>Şekil 3: Hasta detay sayfasından kritik hasta görünümü</em>
</p>
<img width="1600" height="802" alt="image" src="https://github.com/user-attachments/assets/a0124439-fa35-432a-bf2c-04c85490b479" />

<p align="center">
<em>Şekil 4: Hasta detay sayfasından stabil hasta görünümü</em>
</p>

### 12.2 Karşılaşılan Zorluklar ve Çözüm Yolları

Bu bölümde, projenin geliştirme sürecinde karşılaşılan engeller ve bu engellerin aşılmasında uygulanan yöntemler aşağıda ayrıntılı bir şekilde açıklanmıştır.

#### 12.2.1. Veri Temini ve Veri Modelleme Zorlukları

* **Uygun Veri Setine Erişim ve Sentetik Veri Üretimi:** Projenin temelini oluşturan EKG ve nabız gibi yaşamsal bulgular için dış kaynaklardan gerçek zamanlı, işlenebilir ve açık erişimli veri seti temini noktasında kısıtlarla karşılaşılmıştır. Bu engeli aşmak amacıyla akademik literatürdeki fizyolojik parametreler ve klinik referanslar temel alınarak sisteme uygun, tıbbi gerçekliğe sahip veri setleri ekibimiz tarafından manuel olarak modellenmiş ve üretilmiştir.
* **Veri Doğruluğu ve Klinik Uyumluluk:** Üretilen verilerin gürültü seviyelerini ve sinyal karakteristiklerini tıbbi standartlara yaklaştırmak teknik bir hassasiyet gerektirmiştir. Bu süreçte verilerin sağlıklı ve analiz edilebilir bir yapıya sahip olması için kaynaklardaki klinik veriler titizlikle incelenmiş; anomali ve gürültü (artefakt) senaryoları bu veriler ışığında yapılandırılmıştır.
* **Özel Gözlem Arayüzü ve Veri Doğrulama:** Üretilen verilerin sistemin analiz katmanına iletilmeden önce doğruluğunu görsel olarak teyit etmek amacıyla ekibimiz tarafından özel bir izleme arayüzü kurulmuştur. Bu arayüz aracılığıyla veriler, kalıcı bir veri tabanı kaydı oluşturulmadan önce anlık olarak görselleştirilip düzenlenmiş ve VitalSign standartlarına uygun paketlere dönüştürülerek doğrudan sistemin işleme birimine aktarılmıştır.

#### 12.2.2. Sistem Entegrasyonu (Full-Stack) Zorlukları

* **Backend ve Frontend Haberleşmesi:** Python-FastAPI tabanlı backend birimi ile Next.js tabanlı frontend biriminin kesintisiz entegrasyonu aşamasında veri tipi uyumsuzlukları ve senkronizasyon sorunları yaşanmıştır.
* **Veri Transfer Modelleri (DTO):** Backend'den gelen analiz sonuçlarının frontend'e kayıpsız iletilmesi için karmaşık JSON paket yapıları (DTO) tasarlanmış ve veri aktarım protokolleri standardize edilmiştir.

#### 12.2.3. Backend ve Algoritmik Zorluklar

* **Gerçek Zamanlılık Baskısı:** Anomali tespit algoritmasının (Z-Skoru) her saniye güncellenen veri akışı içinde 500 ms gecikme sınırını aşmadan çalışmasını sağlamak ciddi bir performans optimizasyonu gerektirmiştir.
* **Kalıcı Veri Yönetimi:** Binlerce veri noktasının SlidingWindow (Kayar Pencere) mantığıyla hafızada tutulurken aynı zamanda sistem loglarının veri tabanına hatasız kaydedilmesi sürecinde veri tabanı kilitlenmelerine karşı hata yakalama (Global Exception Handling) mekanizmaları kurgulanmıştır.

#### 12.2.4. Frontend ve Kullanıcı Deneyimi (UI/UX) Zorlukları

* **Bilişsel Yükün Azaltılması:** Sağlık personelinin stres altındaki çalışma koşulları göz önüne alınarak, karmaşık verilerin kafa karıştırmayacak şekilde sadeleştirilmesi zorlayıcı bir tasarım süreci olmuştur.
* **Dinamik Panel Güncellemeleri:** Merkezi izleme panelinde en az 10 hastanın verisinin saniyeler içinde gecikme olmadan yenilenmesi ve risk seviyelerine göre dinamik olarak renk değiştirmesi (Yeşil, Sarı, Kırmızı) Next.js tarafında performans odaklı bir arayüz yönetimi ile çözülmüştür.

## 12.3 Gelecek Çalışmalar

Projenin mevcut kapsamı, istatistiksel yöntemlerle alarm yorgunluğunu azaltmaya odaklanmış olsa da sistemin sürdürülebilirliği, ölçeklenebilirliği ve klinik etkinliğini artırmak amacıyla gelecekte şu geliştirmelerin yapılması planlanmaktadır:

### 12.3.1 Makine Öğrenmesi ve Yapay Zeka Entegrasyonu

Mevcut sistemde gürültü ayıklama ve anomali tespiti, statik $Z = \frac{x - \mu}{\sigma}$ formülüne dayanan istatistiksel bir modelle yürütülmektedir. Gelecek çalışmalarda Derin Öğrenme Modelleri ile sadece eşik değer aşımı değil, EKG sinyallerindeki morfolojik bozulmaları (aritmi, taşikardi vb.) önceden tespit edebilen RNN (Recurrent Neural Networks) veya LSTM modelleri sisteme entegre edilebilir.

### 12.3.2 Mobil Ekosistem ve Giyilebilir Teknoloji Desteği

Şu anki mimari, sağlık personelinin merkezi bir web arayüzü (Next.js) üzerinden takibine dayanmaktadır. Sistemin mobilite yeteneklerini artırmak için: 

*   **Mobil Bildirim Sistemi:** Kritik alarmların sadece merkezi panelde değil, ilgili personelin akıllı telefonuna veya tabletine Push Notification olarak düşmesi sağlanabilir.
*   **Giyilebilir Sensör Entegrasyonu:** Sistemde veri üretimi için kullanılan simülasyon modülü yerine; takibi yapılan hastaların doğrudan vücutlarına takacakları (bileklik veya göğüs bandı gibi) tıbbi sınıf giyilebilir cihazlarla (IoT) tam entegrasyon sağlanabilir. Bu donanımsal geçiş, hastaların günlük hareketlerinden kaynaklanan gerçek sinyal bozulmalarını (artefakt) ayıklama yeteneğimizi gerçek saha koşullarında test etmemize olanak tanıyacaktır.

### 12.3.3 Birlikte Çalışabilirlik ve Bulut Mimari

Sistemin hastane ekosistemine tam uyumu için:

*   **HL7 ve FHIR Standartları:** Diğer Hastane Bilgi Yönetim Sistemleri (HBYS) ile veri alışverişi yapabilmek için uluslararası tıbbi bilişim standartları olan HL7 veya FHIR protokollerinin desteklenmesi.
*   **Bulut Mimari:** Projenin prototip ve sunum aşamasında performans gözlemi için eş zamanlı 10 hasta üzerinden kurgulanan takip kapasitesi, gerçek klinik kullanımda yoğun bakım ünitelerindeki tam yatak kapasitesine uyarlanacaktır. Sistemin hastane genelindeki binlerce hastayı aynı anda izleyebilecek seviyeye ulaştırılması için bulut bilişim (AWS, Azure vb.) altyapısı kullanılarak esnek bir mikroservis mimarisine geçilmesi planlanmaktadır. Bu dönüşüm, sistemin yerel sunucu kısıtlarından bağımsızlaşarak yüksek erişilebilirlik ve düşük gecikme süresiyle ölçeklenmesine olanak tanıyacaktır.

### 12.3.4 Gelişmiş Karar Destek Mekanizmaları

Sistemde halihazırda hesaplanan Ortalama Arter Basıncı (MAP) ve Şok İndeksi (SI) gibi hayati metriklere ek olarak; gelecekte oksijen satürasyonu, vücut ısısı ve tansiyon verilerinin birbiriyle olan klinik korelasyonunu inceleyen "hibrit risk skorlama" algoritmalarının geliştirilmesi hedeflenmektedir. Bu çok boyutlu analiz yaklaşımı sayesinde, farklı yaşamsal bulguların eş zamanlı değişimleri bütünsel olarak değerlendirilerek sağlık personeline daha kapsamlı ve güvenilir bir klinik karar destek mekanizması sunulacaktır.
