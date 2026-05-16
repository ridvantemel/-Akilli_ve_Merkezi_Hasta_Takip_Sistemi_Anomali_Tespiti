# 📋 Sonuç Raporu - Sorumlu: Züleyha Gültekin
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
