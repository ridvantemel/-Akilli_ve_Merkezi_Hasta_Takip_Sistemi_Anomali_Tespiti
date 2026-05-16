"use client";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { useParams } from "next/navigation";
import EmergencyAlert from "@/app/components/ui/EmergencyAlert";

const PatientChart = dynamic(() => import('@/app/components/PatientChart'), { ssr: false });

export default function PatientDetailPage() {
  const params = useParams();
  const { patientID } = params;

  // Sayfa ilk yüklendiğinde boş ekranda patlamaması için başlangıç değeri
  
  const [patientDetail, setPatientDetail] = useState(null);

  useEffect(() => {
    // 1. WebSocket Bağlantısını Başlat
    let isMounted = true;
    const socket = new WebSocket("ws://127.0.0.1:8000/ws/monitor");

    socket.onopen = () => {
      console.log(`🟢 Hasta ${patientID} için canlı veri dinleniyor...`);
    };

    socket.onmessage = (event) => {
      if (!isMounted) return;
      try {
        const incomingData = JSON.parse(event.data);
        // 2. Sadece bu sayfanın hastasına ait verileri kabul et
        if (String(incomingData.id) === String(patientID)) {
          setPatientDetail(incomingData);
        }
      } catch (e) {
        console.error("Veri parse hatası:", e);
      }
    };

    socket.onerror = (error) => {
      if (isMounted && socket.readyState !== WebSocket.CLOSING && socket.readyState !== WebSocket.CLOSED) {
        console.error("🔴 Gerçek WebSocket Hatası:", error);
      }
    };

    // 3. Sayfa kapanırken bağlantıyı temizle
    return () => {
      isMounted = false;
      if (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING) {
        socket.close();
      }
    };
  }, [patientID]);

  // Eğer hasta hiç bulunamadıysa uyarı göster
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
      <EmergencyAlert patientStatus={patientDetail.status} patientName={patientDetail.name}></EmergencyAlert>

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

      {/* Çoklu Grafikler (Recharts hatasını önlemek için w-full ve min-h eklendi) */}
      <div className="w-full min-h-75">
        {patientDetail.chartData && patientDetail.chartData.length > 0 ? (
          <PatientChart data={patientDetail.chartData} isKritik={isKritik} />
        ) : (
          <div className="flex justify-center items-center h-64 bg-white rounded-4xl border border-slate-100">
            <span className="text-slate-400">Canlı grafik verisi bekleniyor...</span>
          </div>
        )}
      </div>
    </div>
  );
}