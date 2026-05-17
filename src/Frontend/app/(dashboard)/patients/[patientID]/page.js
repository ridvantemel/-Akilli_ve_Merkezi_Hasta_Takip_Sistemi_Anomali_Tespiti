"use client";
import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { useParams } from "next/navigation";
import PatientNotes from "@/app/components/PatientNotes";

const PatientChart = dynamic(() => import('@/app/components/PatientChart'), { ssr: false });

export default function PatientDetailPage() {
  const params = useParams();
  const { patientID } = params;

  // 1. STATELER (Hafızalar)
  const [patientDetail, setPatientDetail] = useState(null); 
  const [chartData, setChartData] = useState([]); 
  const [chartMode, setChartMode] = useState("5m"); 
  
  const chartModeRef = useRef(chartMode);
  useEffect(() => { chartModeRef.current = chartMode; }, [chartMode]);

  // 2. VERİTABANINDAN GEÇMİŞİ ÇEKEN FONKSİYON
  const fetchHistory = async (range) => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/patients/${patientID}/analytics?range_type=${range}`);
      const json = await res.json();
      setChartData(json.data || []); 
      setChartMode(range); 
    } catch (error) {
      console.error("Geçmiş veri çekilemedi:", error);
    }
  };

  useEffect(() => {
    let isMounted = true;
    fetchHistory("5m");

    const socket = new WebSocket("ws://127.0.0.1:8000/ws/monitor");

    socket.onopen = () => {
      console.log(`🟢 Hasta ${patientID} için canlı veri dinleniyor...`);
    };

    socket.onmessage = (event) => {
      if (!isMounted) return;
      try {
        const incomingData = JSON.parse(event.data);
        
        if (String(incomingData.id) === String(patientID)) {
          setPatientDetail(incomingData);

          if (chartModeRef.current === "5m" && incomingData.newTick) {
            setChartData((prev) => {
              const updatedList = [...prev, incomingData.newTick];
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

      {/* 3'lü Yan Yana Kokpit Paneli */}
      <div className="flex flex-col lg:flex-row gap-6 items-start w-full mb-6">
        
        {/* 🚨 GÜNCELLENEN ALAN: 3x2 Ortalı ve Büyük Sayılı Anlık Vitaller */}
        <div className="w-full lg:w-1/3 bg-white p-6 rounded-[40px] border border-slate-100 shadow-sm flex flex-col justify-between h-55">
          
          <div className="flex items-center justify-between mb-1">
            <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Anlık Vitaller</p>
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[8px] font-black text-emerald-500 tracking-widest uppercase">Canlı</span>
            </div>
          </div>

          {/* Sütunlar tam ortalandı (justify-items-center text-center) */}
          <div className="grid grid-cols-3 gap-x-1 gap-y-5 items-center w-full justify-items-center text-center mb-5">
            
            {/* Üst Satır - 1: Nabız */}
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-[9px] font-bold text-slate-400 uppercase mb-0.5">Nabız</span>
              <div className="flex items-baseline justify-center gap-0.5">
                <span className={`text-3xl font-black leading-none tracking-tight ${patientDetail.heartRate >= 115 || patientDetail.heartRate < 50  ? "text-red-600 animate-pulse" : "text-slate-900"}`}>
                  {patientDetail?.newTick?.heartRate ? Math.round(patientDetail.newTick.heartRate) : "--"}
                </span>
                <span className="text-[8px] font-bold text-slate-400 ml-0.5">bpm</span>
              </div>
            </div>

            {/* Üst Satır - 2: SpO2 */}
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-[9px] font-bold text-slate-400 uppercase mb-0.5">SpO2</span>
              <div className="flex items-baseline justify-center gap-0.5">
                <span className={`text-3xl font-black leading-none tracking-tight ${patientDetail?.newTick?.spo2 < 90 ? "text-red-600 animate-pulse" : "text-slate-900"}`}>
                  {patientDetail?.newTick?.spo2 ? Math.round(patientDetail.newTick.spo2) : "--"}
                </span>
                <span className="text-[8px] font-bold text-slate-400 ml-0.5">%</span>
              </div>
            </div>

            {/* Üst Satır - 3: Sistolik Tansiyon */}
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-[9px] font-bold text-slate-400 uppercase mb-0.5">Sistolik</span>
              <div className="flex items-baseline justify-center gap-0.5">
                <span className="text-3xl font-black leading-none tracking-tight text-slate-900">
                  {patientDetail?.newTick?.nibpSys ? Math.round(patientDetail.newTick.nibpSys) : "--"}
                </span>
                <span className="text-[8px] font-bold text-slate-400 ml-0.5">mmHg</span>
              </div>
            </div>

            {/* Alt Satır - 1: Diyastolik Tansiyon */}
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-[9px] font-bold text-slate-400 uppercase mb-0.5">Diyastolik</span>
              <div className="flex items-baseline justify-center gap-0.5">
                <span className="text-3xl font-black leading-none tracking-tight text-slate-900">
                  {patientDetail?.newTick?.nibpDia ? Math.round(patientDetail.newTick.nibpDia) : "--"}
                </span>
                <span className="text-[8px] font-bold text-slate-400 ml-0.5">mmHg</span>
              </div>
            </div>

            {/* Alt Satır - 2: Solunum Hızı */}
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-[9px] font-bold text-slate-400 uppercase mb-0.5">Solunum</span>
              <div className="flex items-baseline justify-center gap-0.5">
                <span className={`text-3xl font-black leading-none tracking-tight ${patientDetail?.newTick?.respRate > 25 || patientDetail?.newTick?.respRate < 8  ? "text-red-600 animate-pulse" : "text-slate-900"}`}>
                  {patientDetail?.newTick?.respRate ? Math.round(patientDetail.newTick.respRate) : "--"}
                </span>
                <span className="text-[8px] font-bold text-slate-400 ml-0.5">rpm</span>
              </div>
            </div>

            {/* Alt Satır - 3: Vücut Sıcaklığı */}
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-[9px] font-bold text-slate-400 uppercase mb-0.5">Vücut Isısı</span>
              <div className="flex items-baseline justify-center gap-0.5">
                <span className={`text-3xl font-black leading-none tracking-tight ${patientDetail?.newTick?.temp > 38 || patientDetail?.newTick?.temp < 35  ? "text-red-600 animate-pulse" : "text-slate-900"}`}>
                  {patientDetail?.newTick?.temp ? patientDetail.newTick.temp.toFixed(1) : "--"}
                </span>
                <span className="text-[8px] font-bold text-slate-400 ml-0.5">°C</span>
              </div>
            </div>

          </div>
        </div>

        {/* 2. Kutu: Algoritma Denetim Paneli */}
        <div className={`w-full lg:w-1/3 p-6 rounded-[40px] text-white flex flex-col justify-center h-55 transition-all duration-500 ${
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
        
        {/* 3. Kutu: Klinik Notlar */}
        <div className="w-full lg:w-1/3 h-55">
          <PatientNotes 
            patientID={patientID} 
            currentTime={chartData.length > 0 ? chartData[chartData.length - 1].time : "00:00"} 
          />
        </div>
        
      </div>
        
      {/* Trend Grafik Filtreleme Butonları */}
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

      {/* Çoklu Grafikler Alanı */}
      <div className="w-full min-h-75">
        {chartData && chartData.length > 0 ? (
          <PatientChart data={chartData} isKritik={isKritik} />
        ) : (
          <div className="flex justify-center items-center h-64 bg-white rounded-4xl border border-slate-100">
            <span className="text-slate-400 animate-pulse">Veriler Yükleniyor...</span>
          </div>
        )}
      </div>
    </div>
  );
}