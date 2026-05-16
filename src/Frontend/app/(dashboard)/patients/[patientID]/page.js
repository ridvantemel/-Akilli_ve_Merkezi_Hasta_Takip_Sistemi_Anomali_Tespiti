"use client";
import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { useParams } from "next/navigation";

const PatientChart = dynamic(() => import('@/app/components/PatientChart'), { ssr: false });

export default function PatientDetailPage() {
  const params = useParams();
  const { patientID } = params;

  // 1. STATELER (Hafızalar)
  const [patientDetail, setPatientDetail] = useState(null); // Hastanın anlık nabzı, durumu vs.
  const [chartData, setChartData] = useState([]); // Grafiğe çizilecek veri dizisi
  const [chartMode, setChartMode] = useState("5m"); // Seçili olan grafik modu: 5m, 1h, 24h
  
  // WebSocket içinde State'in her zaman en güncel halini okuyabilmek için useRef kullanıyoruz
  const chartModeRef = useRef(chartMode);
  useEffect(() => { chartModeRef.current = chartMode; }, [chartMode]);

  // 2. VERİTABANINDAN GEÇMİŞİ ÇEKEN FONKSİYON
  const fetchHistory = async (range) => {
    try {
      // Backend'de yazdığımız o akıllı API'ye istek atıyoruz
      const res = await fetch(`http://127.0.0.1:8000/api/patients/${patientID}/analytics?range_type=${range}`);
      const json = await res.json();
      setChartData(json.data || []); // Gelen geçmiş veriyi grafiğe basıyoruz
      setChartMode(range); // Hangi butona basıldığını kaydediyoruz
    } catch (error) {
      console.error("Geçmiş veri çekilemedi:", error);
    }
  };

  useEffect(() => {
    let isMounted = true;

    // Sayfa açılır açılmaz boş kalmasın diye veritabanından son 5 dakikayı yükle!
    fetchHistory("5m");

    // Canlı WebSocket Bağlantısını Başlat
    const socket = new WebSocket("ws://127.0.0.1:8000/ws/monitor");

    socket.onopen = () => {
      console.log(`🟢 Hasta ${patientID} için canlı veri dinleniyor...`);
    };

    socket.onmessage = (event) => {
      if (!isMounted) return;
      try {
        const incomingData = JSON.parse(event.data);
        
        // Sadece bu sayfanın hastasına ait verileri kabul et
        if (String(incomingData.id) === String(patientID)) {
          
          // A) Hastanın anlık bilgilerini (BPM, Durum) her şartta güncelle
          setPatientDetail(incomingData);

          // B) EĞER "Canlı (5m)" modundaysak grafiği canlı olarak akıt!
          // (Doktor 1 Saatlik geçmişe bakıyorsa grafiği oynatıp onu rahatsız etmiyoruz)
          if (chartModeRef.current === "5m" && incomingData.newTick) {
            setChartData((prev) => {
              const updatedList = [...prev, incomingData.newTick];
              // Liste 300'ü (5 dakikayı) aşarsa en eskiyi sil
              if (updatedList.length > 300) {
                updatedList.shift();
              }
              return updatedList;
            });
          }
        }
      } catch (e) {
        console.error("Veri parse hatası:", e);
      }
    };

    return () => {
      isMounted = false;
      if (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING) {
        socket.close();
      }
    };
  }, [patientID]);

  // Veri gelene kadar yükleniyor ekranı
  if (!patientDetail) {
    return (
      <div className="p-10 flex flex-col items-center justify-center min-h-[50vh] bg-white rounded-3xl border border-dashed border-slate-200">
        <div className="w-10 h-10 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mb-4"></div>
        <h2 className="text-xl font-bold text-slate-800 tracking-tight">Canlı Veri Bekleniyor...</h2>
        <p className="text-slate-500 mt-2">#{patientID} no'lu hastanın verileri sunucudan alınıyor.</p>
      </div>
    );
  }

  const isKritik = patientDetail.status === "kritik";
  const isTeknik = patientDetail.status === "teknik arıza";

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Üst Bilgi Kartı */}
      <div className="bg-white p-8 rounded-4xl border border-slate-100 shadow-sm flex justify-between items-center">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center text-white text-3xl font-bold">
            {patientDetail.name?.charAt(0) || "?"}
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-slate-900">{patientDetail.name}</h2>
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                isKritik ? "bg-red-100 text-red-600" : isTeknik ? "bg-amber-100 text-amber-600" : "bg-emerald-100 text-emerald-600"
              }`}>
                {patientDetail.status}
              </span>
            </div>
            <p className="text-slate-400 font-medium mt-1">
              Hasta No: #{patientID} • {patientDetail.age} Yaş • Kan: {patientDetail.blood}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Anlık Nabız Kutusu */}
        <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm inline-block self-start">
          <p className="text-[10px] font-bold text-slate-400 tracking-widest mb-2 uppercase">Anlık Nabız</p>
          <div className="flex items-baseline gap-2">
            <span className={`text-7xl font-black leading-none ${isKritik ? "text-red-600 animate-pulse" : "text-slate-900"}`}>
              {Math.round(patientDetail.heartRate || 0)}
            </span>
            <span className="text-slate-400 font-bold text-xl uppercase tracking-tighter">BPM</span>
          </div>
        </div>

        {/* Algoritma Denetim Paneli */}
        <div className={`p-8 rounded-[40px] text-white flex flex-col justify-center min-h-35 transition-all duration-500 ${
          isKritik ? "bg-red-900 shadow-lg shadow-red-100" :
          isTeknik ? "bg-amber-600 shadow-amber-100" : "bg-slate-900"
        }`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-3 h-3 rounded-full ${isKritik ? "bg-white animate-pulse" : isTeknik ? "bg-amber-300" : "bg-emerald-400"}`}></div>
            <h4 className="font-bold text-xs tracking-tight uppercase">Algoritmik Karar Denetimi</h4>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed font-mono italic">
            {patientDetail.analysisNote}
          </p>
        </div>
      </div>

      {/* YENİ EKLENEN: GRAFİK FİLTRELEME BUTONLARI */}
      <div className="flex items-center justify-between w-full mt-8 mb-2 px-2">
        <h3 className="font-bold text-slate-700">Tıbbi Eğilim Grafikleri</h3>
        <div className="flex gap-2">
          <button 
            onClick={() => fetchHistory("5m")} 
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${chartMode === "5m" ? "bg-slate-900 text-white shadow-md" : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-50"}`}
          >
            Canlı (5 Dk)
          </button>
          <button 
            onClick={() => fetchHistory("1h")} 
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${chartMode === "1h" ? "bg-slate-900 text-white shadow-md" : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-50"}`}
          >
            Son 1 Saat
          </button>
          <button 
            onClick={() => fetchHistory("24h")} 
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${chartMode === "24h" ? "bg-slate-900 text-white shadow-md" : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-50"}`}
          >
            Son 24 Saat
          </button>
        </div>
      </div>

      {/* Grafikler */}
      <div className="w-full min-h-75">
        {chartData && chartData.length > 0 ? (
          <PatientChart data={chartData} isKritik={isKritik} />
        ) : (
          <div className="flex justify-center items-center h-64 bg-white rounded-4xl border border-slate-100">
            <span className="text-slate-400">Veriler Yükleniyor...</span>
          </div>
        )}
      </div>
    </div>
  );
}