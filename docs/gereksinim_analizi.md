# 📋 Gereksinim Analizi Raporu - Sorumlu: Züleyha Gültekin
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

## 7. KAYNAKÇA
*   **[1]** ECRI Institute, "Top 10 Health Technology Hazards Reports," 2023-2025.
*   **[2]** AAMI (Association for the Advancement of Medical Instrumentation), "Clinical Alarm Management Dashboard Guidelines," 2016.
*   **[3]** The Joint Commission (TJC), "Sentinel Event Alert, Issue 50: Medical device alarm safety in hospitals," 2013.
*   **[4]** IEEE Xplore / PubMed, "Real-time Anomaly Detection for Medical IoT Data and Z-score Analysis for Physiological Signal Monitoring."