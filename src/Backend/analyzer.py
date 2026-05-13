import numpy as np

class SlidingWindow:
    """
    Dinamik bellek yönetimi (Z-Skoru) için Kayan Pencere sınıfı.
    Son 5 dakikalık (7500 örnek) veriyi tutarak hastanın 'kişisel normalini' öğrenir
    ve anlık anomalileri standart sapma üzerinden tespit eder.
    """
    def __init__(self, max_size: int = 7500): 
        self.data_buffer = []
        self.max_size = max_size
        self.last_mean = 0.0

    def peek_z_score(self, value: float) -> float:
        """
        Veriyi belleğe yazmadan (hafıza zehirlenmesini önlemek için) önce 
        mevcut standart sapmaya göre ne kadar saptığını (Z-Skor) hesaplar.
        """
        if value is None: 
            return 0.0
        
        # Kalibrasyon Süreci (Grace Period): İlk 10 veride alarm üretilmez
        if len(self.data_buffer) < 10: 
            return 0.0 

        mean = np.mean(self.data_buffer)
        std_dev = np.std(self.data_buffer)
        self.last_mean = mean

        # Biyolojik Tolerans (Epsilon): Matematiksel 'Sıfıra Bölünme' hatalarını
        # ve mikro-değişimlerin devasa Z-skorları üretmesini engeller.
        if std_dev < 1.0:
            std_dev = 1.0

        return round(abs(value - mean) / std_dev, 2)

    def add_value(self, value: float, is_artifact: bool = False):
        """
        Gelen veriyi belleğe ekler. Eğer çapraz doğrulama mekanizması verinin 
        'gürültü/artefakt' olduğuna karar verdiyse, belleği korumak için (Memory Freeze)
        anormal veri yerine son temiz ortalama kaydedilir.
        """
        if value is None: 
            return
        
        if not self.data_buffer:
            self.data_buffer.append(value)
            return

        if is_artifact:
            self.data_buffer.append(self.last_mean)
        else:
            self.data_buffer.append(value)

        # Bellek sınırını aşarsa en eski veriyi sil (FIFO)
        if len(self.data_buffer) > self.max_size:
            self.data_buffer.pop(0)


class RiskAnalyzer:
    """
    Hayati bulguları analiz eden Karar Destek Motoru.
    Alarm Yorgunluğunu (Alarm Fatigue) önlemek için; Hysteresis (Esneme payı), 
    Sensor Fusion (Çapraz doğrulama) ve Persistence (Zaman sayacı) mekanizmalarını kullanır.
    """
    def __init__(self):
        self.z_score_threshold = 3.0 
        self.hr_window = SlidingWindow()
        self.spo2_window = SlidingWindow()
        self.sys_window = SlidingWindow()
        self.temp_window = SlidingWindow()
        self.rr_window = SlidingWindow()

        # Alarm Hysteresis (Durum) Hafızası
        self.active_alarms = {
            "tasikardi": False, "bradikardi": False,
            "dusuk_solunum": False, "yuksek_solunum": False,
            "dusuk_map": False, "yuksek_si": False,
            "dusuk_spo2": False, "anormal_ates": False
        }
        
        # Alarm Persistence (Süreklilik) Sayaçları
        # Saniyede ~25 veri işlenir. Limit 25 = 1 saniyelik mikro-gecikme filtresi
        self.counters = {k: 0 for k in self.active_alarms.keys()}
        self.persistence_limit = 25 

    def calculate_map(self, sbp: float, dbp: float) -> float:
        """Ortalama Arter Basıncı (MAP) Hesaplaması"""
        if sbp is not None and dbp is not None: 
            return round((sbp + 2 * dbp) / 3, 2)
        return None

    def calculate_shock_index(self, hr: float, sbp: float) -> float:
        """Şok İndeksi (SI): İç kanama ve sepsisin erken teşhisi için kullanılır."""
        if hr is not None and sbp is not None and sbp > 0: 
            return round(hr / sbp, 2)
        return None

    def analyze_vitals(self, vitals) -> dict:
        """
        Sensörden gelen tek bir zaman damgasına ait veriyi analiz eder.
        Dönüş: Hastanın anlık durumu, alarm tetikleyicileri ve indeksleri içeren sözlük.
        """
        # 1. Z-Skorlarını Kopya Çekerek (Peek) İncele
        hr_z = self.hr_window.peek_z_score(vitals.heart_rate)
        spo2_z = self.spo2_window.peek_z_score(vitals.sao2)
        sys_z = self.sys_window.peek_z_score(vitals.systolic_bp)
        temp_z = self.temp_window.peek_z_score(vitals.temperature)
        rr_z = self.rr_window.peek_z_score(vitals.respiration)

        z_skorlari = {"hr": hr_z, "spo2": spo2_z, "sys": sys_z, "temp": temp_z, "rr": rr_z}
        map_val = self.calculate_map(vitals.systolic_bp, vitals.diastolic_bp)
        si_val = self.calculate_shock_index(vitals.heart_rate, vitals.systolic_bp)

        # 2. Sensor Fusion: Çapraz Gürültü Kontrolü (Motion Artifact Rejection)
        # Nabız ve Oksijen aynı anda Z>3 sınırını aşıyorsa bu yüksek ihtimalle harekettir.
        is_hareket = (hr_z > self.z_score_threshold and spo2_z > self.z_score_threshold)

        # Kritik Hayati İstisnalar (Override): Kriz anında hareket filtresini zorla kapat.
        if vitals.respiration is not None and (vitals.respiration < 8.0 or vitals.respiration > 25.0):
            is_hareket = False  
        if map_val is not None and map_val < 65.0:
            is_hareket = False  

        # 3. Öğren veya Dondur: Verileri belleğe kaydet
        self.hr_window.add_value(vitals.heart_rate, is_artifact=is_hareket)
        self.spo2_window.add_value(vitals.sao2, is_artifact=is_hareket)
        self.sys_window.add_value(vitals.systolic_bp, is_artifact=False)
        self.temp_window.add_value(vitals.temperature, is_artifact=False)
        self.rr_window.add_value(vitals.respiration, is_artifact=False)

        # 4. Donanım ve Sinyal Filtreleri (Erken Çıkış)
        if is_hareket:
            return {"status": "Artifact: Hareket/Titreme Tespit Edildi!", "alarm": False, "map": map_val, "si": si_val, "z_scores": z_skorlari}

        # Asistol ve EKG Kopması Ayrımı
        if vitals.heart_rate is not None and vitals.heart_rate <= 5:
            if map_val is not None and map_val >= 65 and vitals.sao2 is not None and vitals.sao2 >= 90.0:
                return {"status": "Teknik Hata: EKG Kablosu Çıkmış!", "alarm": False, "map": map_val, "si": si_val, "z_scores": z_skorlari}
            else:
                return {"status": "KRİTİK ALARM: ASİSTOL (Kalp Durması)!", "alarm": True, "map": map_val, "si": si_val, "z_scores": z_skorlari}

        # 5. Klinik Alarm Motoru (Hysteresis ve Persistence ile)
        def update_alarm(alarm_key: str, trigger_condition: bool, safe_condition: bool):
            """Anlık değişimleri filtreleyen Debounce (Sayaç) motoru"""
            if trigger_condition:
                self.counters[alarm_key] += 1
                if self.counters[alarm_key] >= self.persistence_limit:
                    self.active_alarms[alarm_key] = True
            elif safe_condition:
                self.counters[alarm_key] = 0
                self.active_alarms[alarm_key] = False

        if map_val is not None:
            update_alarm("dusuk_map", map_val < 65, map_val >= 68)

        if si_val is not None:
            update_alarm("yuksek_si", si_val > 0.9, si_val <= 0.85)

        if vitals.sao2 is not None:
            update_alarm("dusuk_spo2", vitals.sao2 < 90.0, vitals.sao2 >= 92.0)

        if vitals.temperature is not None:
            update_alarm("anormal_ates", 
                         vitals.temperature > 38.0 or vitals.temperature < 35.0, 
                         35.5 <= vitals.temperature <= 37.5)

        if vitals.heart_rate is not None:
            update_alarm("tasikardi", vitals.heart_rate > 120, vitals.heart_rate < 115)
            update_alarm("bradikardi", vitals.heart_rate < 50, vitals.heart_rate > 55)

        if vitals.respiration is not None:
            update_alarm("yuksek_solunum", vitals.respiration > 25, vitals.respiration < 23)
            update_alarm("dusuk_solunum", vitals.respiration < 8, vitals.respiration > 10)

        # Aktif alarmları derle
        tespit_edilen_alarmlar = []
        if self.active_alarms["dusuk_map"]: tespit_edilen_alarmlar.append("Düşük MAP")
        if self.active_alarms["yuksek_si"]: tespit_edilen_alarmlar.append("Yüksek Şok İndeksi")
        if self.active_alarms["dusuk_spo2"]: tespit_edilen_alarmlar.append("Düşük SPO2")
        if self.active_alarms["anormal_ates"]: tespit_edilen_alarmlar.append("Anormal Ateş")
        if self.active_alarms["tasikardi"] or self.active_alarms["bradikardi"]: tespit_edilen_alarmlar.append("Anormal Nabız")
        if self.active_alarms["dusuk_solunum"] or self.active_alarms["yuksek_solunum"]: tespit_edilen_alarmlar.append("Anormal Solunum")

        # 6. Karar ve Raporlama
        if tespit_edilen_alarmlar:
            return {
                "status": " | ".join(tespit_edilen_alarmlar),
                "alarm": True,
                "map": map_val,
                "si": si_val,
                "z_scores": z_skorlari
            }

        # Hiçbir eşik aşılmadıysa ama sinyaller çok dalgalıysa (Erken Uyarı Fazı)
        if any(z > self.z_score_threshold for z in z_skorlari.values()):
            return {"status": "Artifact: Sinyal Kalitesi Düşük", "alarm": False, "map": map_val, "si": si_val, "z_scores": z_skorlari}

        return {"status": "Normal", "alarm": False, "map": map_val, "si": si_val, "z_scores": z_skorlari}