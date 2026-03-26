# 📋 Gereksinim Analizi Raporu - Sorumlu: Züleyha Gültekin
# 0. GİRİŞ

**Gereksinim Analizi Raporu Sorumlusu:** Züleyha Gültekin  
**PROJE KONUSU:** İstatistiksel anomali tespiti kullanarak gereksiz alarmları eleyen, akıllı ve merkezi bir hasta takip sistemi.

---

## 📋 Rapor İçeriği

Aşağıda bu raporun içeriğine ve ilgili bölümlere sırasıyla ulaşabilirsiniz:

1.  **[Problem Tanımı ve Projenin Başlatılma Gerekçesi](#1-problem-tanimi-ve-projenin-baslatilma-gerekcesi)**
2.  **[Yazılım Geliştirme Metodolojisi](#2-yazilim-gelistirme-metodolojisi)**
3.  **[Paydaş Analizi](#3-paydas-analizi)**
4.  **[Gereksinim Analizi](#4-gereksinim-analizi)**
5.  **[Gereksinimlerin Önceliklendirilmesi](#5-gereksinimlerin-onceliklendirilmesi)**
6.  **[Kullanım Senaryoları (Use Cases)](#6-kullanim-senaryolari-use-cases)**
7.  **[Kaynakça](#7-kaynakca)**

---
# 1. PROBLEM TANIMI VE PROJENİN BAŞLATILMA GEREKÇESİ

## 1.1 Problem Tanımı
Günümüz sağlık sistemlerinde, yatan hastaların yaşamsal bulgularının (nabız, oksijen satürasyonu, vücut ısısı vb.) takibi büyük oranda sağlık personelinin belirli periyotlarla gerçekleştirdiği manuel ölçümlere dayanmaktadır. Ancak bu geleneksel yöntem, kritik durumdaki hastaların anlık değişimlerinin gözden kaçmasına veya müdahale sürelerinin uzamasına neden olabilmektedir. İnsan faktörüne bağlı veri giriş hataları ve sürekli izleme eksikliği, hastanelerdeki merkezi takip mekanizmalarının dijitalleşmesini zorunlu kılmaktadır [1].

## 1.2 Projenin Başlatılma Gerekçesi
Bu proje, sağlık personeli üzerindeki iş yükünü optimize etmek ve hasta güvenliğini en üst seviyeye çıkarmak amacıyla başlatılmıştır. Projenin temel gerekçeleri şu başlıklar altında toplanmıştır:

*   **Anlık İzleme İhtiyacı:** Kritik eşik değerleri aşıldığında sistemin otomatik uyarı vermesi sağlanarak hızlı müdahale imkanı oluşturulacaktır [2].
*   **Hata Payının Azaltılması:** Manuel ölçüm ve kayıt süreçlerindeki hataların, otomatize edilmiş sensör verileriyle minimize edilmesi hedeflenmektedir.
*   **Veri Sürekliliği:** Hastanın geçmişe dönük sağlık verilerinin grafiksel olarak analiz edilebilmesi, tanı ve tedavi süreçlerine veri temelli destek sunacaktır.
*   **"Alarm Yorgunluğu"nun (Alarm Fatigue) Önlenmesi:** Mevcut tıbbi cihazlar genellikle statik alt ve üst limit (eşik değer) mantığıyla çalışmaktadır. *The Joint Commission* verilerine göre, hastanelerdeki tıbbi cihaz alarmlarının yaklaşık %85'i klinik bir müdahale gerektirmemektedir [3]. Bu durum sağlık personelinde bilişsel duyarsızlaşmaya yol açarak gerçek kriz anlarının gözden kaçmasına neden olabilmektedir. Projemiz, gereksiz alarmları eleyerek bu hayati riski ortadan kaldırmayı hedefler.

## 1.3 Gereksinim Belirleme Süreçleri ve Literatür Taraması
Projenin hazırlık aşamasında, sistemin kapsamını ve kullanıcı ihtiyaçlarını belirlemek amacıyla akademik literatür taranmış ve aşağıdaki yöntemler kullanılmıştır:

*   **Görüşmeler ve Anketler:** Mevcut sistemdeki aksaklıkları ve sahadaki pratik zorlukları çok boyutlu analiz edebilmek amacıyla; hastane personelinin yanı sıra tıp eğitimi alan ve klinik staj tecrübesine sahip öğrencilerle de görüşmeler gerçekleştirilmiştir. Yapılan bu anket ve mülakatlar sayesinde, manuel hasta takibinin yarattığı iş yükü, asılsız alarmların personel üzerindeki etkileri ve akıllı bir merkezi sistemden beklentiler birinci ağızdan doğrulanmıştır.
*   **Beyin Fırtınası ve Çalıştaylar:** Proje ekibi ile düzenlenen oturumlarda sistemin mimarisi ve sensör entegrasyonu üzerine teknik gereksinimler netleştirilmiştir. Ayrıca bu süreçte projenin yaşam döngüsü tartışılmış; sağlık alanı gibi sıfır hata toleransı gerektiren bu sistem için en uygun yazılım geliştirme metodolojisinin **Ardışıl Yaklaşım (Sequential Approach)** temelindeki **Şelale (Waterfall) Modeli** olduğuna karar verilmiştir.
*   **Kullanım Senaryoları ve Prototipleme:** Sistemin işleyişini somutlaştırmak adına örnek kullanım senaryoları oluşturulmuş ve Python tabanlı simülasyonlar ile düşük sadakatli (low-fidelity) prototipler geliştirilmiştir [4].

---
## 2. YAZILIM GELİŞTİRME METODOLOJİSİ

Projemizin tipi **“mission-critical systems”** ve **“life-critical systems”** olarak ele alındığından; projenin yönetiminde ve geliştirilmesinde, yazılım dünyasında kabul görmüş klasik yaklaşımlardan biri olan **Waterfall (Şelale)** modeli benimsenmiştir. Bu modelin seçilme nedeni, projenin kapsamının ve gereksinimlerinin başlangıç aşamasında net bir şekilde tanımlanmış olması ve sürecin disiplinli bir hiyerarşiyle yönetilmek istenmesidir.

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
Doğrudan proje ekibi içerisinde yer alan ve geliştirme sürecine katkıda bulunan paydaşlar:

* **Proje Geliştirme Ekibi:** Yazılımın tasarımı, kodlanması ve test edilmesinden sorumlu olan ekip üyelerimiz.
    * *Rıdvan Temel, Ceren Yılmaz, Umut Soysal, Züleyha Gültekin*
* **Proje Yöneticisi:** Kaynakların yönetimi ve zaman çizelgesine uyumdan sorumlu kişi.
    * *Umut Soysal*
* **Akademik Danışman/Müşteri:** Projenin teknik yeterliliğini onaylayan kişi/kurum.
    * *Sedat Görmüş – Dersin Sorumlusu*

### 3.2 Dış Paydaşlar
Sistemi kullanacak veya sistemden dolaylı olarak etkilenecek paydaşlar:

* **Son Kullanıcılar / Hedef Kitle:** Sistemin arayüzü ile doğrudan etkileşime girecek olan en kritik grup.
    * *Hastanelerdeki doktorlar ve hemşireler.*
    * *Hastanelerdeki hastalar sistemi doğrudan kullanmayacak olsalar bile sistemden dolaylı olarak en çok etkilenecek olan paydaşlardır.*
* **Sistem Yöneticileri:** Yazılımın bakımını yapacak ve veritabanı yönetimini sağlayacak kişi/kişiler.
    * *İlk aşamada buradaki paydaşlar yine bizim ekibimizin üyeleri olacaktır. Ancak olur da projemiz kabul görüp demodan gerçek hayata uyarlanırsa bu kısım için gerekli personel ayarlanacaktır.*
 
## 4. GEREKSİNİM ANALİZİ

### 4.1 Fonksiyonel Gereksinimler

*   **Veri Toplama:** Sistem, gelen ham fizyolojik veriyi (EKG, Nabız) kayıp olmadan tampon belleğe almalıdır.
*   **Dinamik Parametre Hesaplama:** Sistem, her hasta için son 300 saniyelik (5 dakika) veri kümesini kapsayan bir **"Kayar Pencere" (Sliding Window)** mekanizması kullanmalıdır. Bu pencere üzerinden anlık Ortalama ($\mu$) ve Standart Sapma ($\sigma$) değerleri her saniye güncellenmelidir.
*   **İstatistiksel Normalizasyon:** Gelen her $x$ veri noktası için hareketli bir pencere üzerinden anlık $\mu$ ve $\sigma$ değerleri kullanılarak, $Z = (x - \mu) / \sigma$ formülü aracılığıyla $Z$-puanı hesaplanmalıdır.
    > *Not: Sistemde kullanılan bu model, verinin normal dağılıma sahip olduğu varsayımıyla çalışır. Gürültülü veriler (hareket artefaktları gibi) genellikle outlier kaldığından, Z puanının aşırı yüksek çıkması sayesinde bu veriler sistem tarafından 'geçersiz' sayılarak alarm kirliliğinin önüne geçilmesi hedeflenmektedir.*
*   **Veri Sınıflandırma ve Karar Mekanizması:** Hesaplanan $Z$-puanı sonucuna göre sistem şu aksiyonları almalıdır:
    *   **Normal Durum:** Eğer $|Z| \leq 2$ ise, veri normal kabul edilmeli ve sadece izleme ekranı güncellenmelidir.
    *   **Uyarı Durumu:** Eğer $2 < |Z| \leq 3$ ise ekrandaki hasta kutucuğu sarı renge dönmeli, sesli uyarı verilmemelidir. Personelin hastaya "göz atması" gerektiği bildirilmelidir.
    *   **Gerçek Alarm:** Eğer $3 < |Z| < 5$ ise ve bu sapma ardışık 3 saniye boyunca devam ediyorsa, sistem "Kritik Durum" alarmı vermelidir.
    *   **Gürültü/Hata:** Eğer $|Z| \geq 5$ ise (biyolojik limitlerin ötesinde ani bir sıçrama), sistem bunu sensör yerinden oynaması veya hasta hareketi kaynaklı "gürültü" olarak sınıflandırmalı, sesli alarmı tetiklememelidir. Ekranda "Sinyal Kalitesi Düşük" uyarısı gösterilmelidir.
*   **Hasta Bazlı Kalibrasyon:** Sistem, her hastanın ilk 5 dakikalık verisini kullanarak o hastaya özel başlangıç $\mu$ ve $\sigma$ parametrelerini otomatik oluşturmalıdır.
*   **Merkezi İzleme Paneli:** İzleme panelinde aynı anda en az 10 hastanın verisi, $Z$-puanı bazlı risk seviyelerine göre (Yeşil, Sarı, Kırmızı) listelenmelidir.
*   **Olay Günlüğü (Logging):** Her alarm durumu; alarmın nedeni, o andaki $Z$-puanı ve müdahale ile birlikte veri tabanına kalıcı olarak işlenmelidir.

### 4.2 Fonksiyonel Olmayan Gereksinimler (NFR)

*   **Gerçek Zamanlılık - Latency:** Bir aritmi veya kriz anı gerçekleştikten sonra, alarmın ekrana düşme süresi toplamda 500 ms aşmamalıdır.
*   **Doğruluk - Accuracy:** Gürültü ve gerçek alarmı ayırt etme algoritmasının "Duyarlılık" (Sensitivity) oranı en az %95 olmalıdır.
*   **Güvenilirlik - Availability:** Sistem, kesintisiz çalışabilmeli; olası bir çökmede (fail-over) en geç 10 saniye içinde kendini yeniden başlatabilmelidir.
*   **Kullanılabilirlik:** Arayüz tasarımı, tıbbi personelin stres altındayken bile yanlış okuma yapmayacağı şekilde yüksek kontrastlı, büyük fontlu ve sade bir yapıda tasarlanmalıdır.

### 4.3 Donanımsal Gereksinimler

*   **İşlemci Birimi:** Veri işleme hızı için minimum 4 çekirdekli bir işlemci kullanılmalıdır.
*   **Bellek:** İstatistiksel hesaplamaların ve "sliding window" verilerinin hızlı işlenmesi için en az 16 GB RAM tercih edilmelidir.
*   **Depolama:** Yüksek hızlı okuma/yazma (IOPS) gereksinimi için Yüksek hızlı SSD birimi seçilmelidir (Veri tabanı logları için).
*   **Ekran:** İzleme paneli için çözünürlüğü ve boyutu yeterli seviyede monitör kullanılmalıdır.

## 5. GEREKSİNİMLERİN ÖNCELİKLENDİRİLMESİ

Projenin hayati fonksiyonlarını (hasta güvenliği), operasyonel verimliliğini, sistem performansını ve kullanıcı önceliğini göz önüne alarak gereksinimleri **MoSCoW** yöntemiyle şu şekilde sınıflandırabiliriz:

### 5.1 Must Have (Olmazsa Olmazlar)
Bu kategorideki maddeler, sistemin temel işleyişi ve tıbbi güvenilirlik için kritik olan, eksikliği durumunda projenin başarısız sayılacağı gereksinimlerdir.

*   **Veri Toplama ve İşleme:** Ham fizyolojik verilerin (EKG, Nabız) kayıpsız toplanması ve ilk 5 dakikalık veriye dayalı hasta bazlı otomatik kalibrasyon.
*   **Dinamik Hesaplama Mekanizması:** 5 dakikalık kayar pencere (Sliding Window) kullanımı ve her saniye güncellenen $Z$-puanı hesaplaması.
*   **Kritik Alarm Yönetimi:** $3 < |Z| < 5$ aralığında ve 3 saniye süren sapmalarda “Kritik Durum” alarmı verilmesi.
*   **Gürültü Ayıklama:** $|Z| \geq 5$ durumunda bunun gürültü olarak sınıflandırılıp yanlış alarmın engellenmesi (Alarm kirliliğinin önlenmesi için hayati).
*   **Gerçek Zamanlılık (NFR):** Gecikme süresinin (Latency) 500 ms altında tutulması.
*   **Güvenilirlik:** Sistemin olası bir çökmede 10 saniye içinde yeniden başlaması.

### 5.2 Should Have (Olmalı)
Sistemin için çok önemli olan ancak yokluğu durumunda geçici manuel çözümlerle veya kısıtlı kapasiteyle çalışmanın sürdürülebileceği gereksinimlerdir.

*   **Uyarı Mekanizması:** $2 < |Z| \leq 3$ aralığında görsel (sarı renk) uyarı verilmesi ve personelin bilgilendirilmesi.
*   **Merkezi İzleme Paneli:** En az 10 hastanın risk seviyelerine göre listelenmesi.
*   **Olay Günlüğü (Logging):** Alarımların ve müdahalelerin veritabanına kalıcı olarak işlenmesi.
*   **Donanımsal Performans:** Kesintisiz veri işleme için 4 çekirdekli işlemci, 16 GB RAM ve yüksek hızlı SSD kullanımı.
*   **Doğruluk Oranı (NFR):** Algoritmanın duyarlılık (Sensitivity) oranının en az %95 olması.

### 5.3 Could Have (Olsa İyi Olur)
Sistem performansını veya kullanıcı deneyimini arttıran ancak projenin ana hedefini doğrudan etkilemeyen “ekstra” özelliklerdir.

*   **Gelişmiş Kullanılabilirlik:** Stres altında yanlış okumayı önleyecek yüksek kontrastlı ve büyük fontlu özel arayüz tasarımı.
*   **Ekran Donanımı:** İzleme paneli için yüksek çözünürlüklü ve geniş boyutlu monitör tercihi.
## 6. KULLANIM SENARYOLARI (USE CASE)

*   Kullanıcının adım adım sistemde nasıl etkileşime girdiği diagramda belirtilmiştir. 

<img width="2267" height="1587" alt="image" src="https://github.com/user-attachments/assets/c9c60e30-ab39-4e0b-a4ce-120e685d1cfb" />


## 7. KAYNAKÇA
*   **[1]** ECRI Institute, "Top 10 Health Technology Hazards Reports," 2023-2025.
*   **[2]** AAMI (Association for the Advancement of Medical Instrumentation), "Clinical Alarm Management Dashboard Guidelines," 2016.
*   **[3]** The Joint Commission (TJC), "Sentinel Event Alert, Issue 50: Medical device alarm safety in hospitals," 2013.
*   **[4]** IEEE Xplore / PubMed, "Real-time Anomaly Detection for Medical IoT Data and Z-score Analysis for Physiological Signal Monitoring."
