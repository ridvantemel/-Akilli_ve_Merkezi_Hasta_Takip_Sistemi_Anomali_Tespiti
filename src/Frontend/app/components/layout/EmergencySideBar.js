"use client";
import { useState, useEffect } from "react";

export default function EmergencySideBar({ allPatients = [] }) {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    let isMounted = true;
    const socket = new WebSocket("ws://127.0.0.1:8000/ws/monitor");

    socket.onopen = () => console.log("🔴 Sidebar Acil Durum Hattı Bağlandı!");

    socket.onmessage = (event) => {
      if (!isMounted) return;
      const incomingData = JSON.parse(event.data);

      setPatients((prevPatients) => {
        // Gelen id'ye sahip hastayı bul ve sadece onu güncelle
        const index = prevPatients.findIndex(p => String(p.id) === String(incomingData.id));
        if (index !== -1) {
          const updatedPatients = [...prevPatients];
          updatedPatients[index] = incomingData;
          return updatedPatients;
        }
        // Eğer yeni bir hastaysa listeye ekle
        return [...prevPatients, incomingData];
      });
    };

    socket.onerror = (error) => {
      if (isMounted && socket.readyState !== WebSocket.CLOSING && socket.readyState !== WebSocket.CLOSED) {
        console.error("🔴 Sidebar WebSocket Hatası:", error);
      }
    };

    // Temizlik: Dashboard'daki mantığın aynısı
    return () => {
      isMounted = false;
      if (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING) {
        socket.close();
      }
    };
  }, []);
  
  // Sadece kritik olanları ayırıyoruz
  const criticalPatients = patients.filter(p => p.status === "kritik") || [];
  const hasEmergency = criticalPatients.length > 0;

  return (
    <div className={`w-80 h-screen flex flex-col p-6 shadow-2xl transition-all duration-700 ${
      hasEmergency ? "bg-red-950" : "bg-slate-900"
    }`}>
      {/* Başlık Alanı */}
      <div className="flex items-center gap-3 mb-8">
        <div className={`w-2.5 h-2.5 rounded-full ${
          hasEmergency ? "bg-white animate-ping" : "bg-emerald-500"
        }`}></div>
        <h2 className="text-white font-black tracking-widest uppercase text-[10px]">
          {hasEmergency ? `${criticalPatients.length} Aktif Anomaliler` : "Sistem Güvende"}
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar">
        {hasEmergency ? (
          // Kritik Hastaların Listesi
          criticalPatients.map((patient) => (
            <div 
              key={patient.id} 
              className="bg-white/10 border border-white/10 p-4 rounded-2xl backdrop-blur-md animate-in slide-in-from-right duration-500"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-white font-bold text-sm">{patient.name}</span>
                <span className="text-red-400 text-[10px] font-black italic">#{patient.id}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-white/60 text-[10px] font-medium uppercase tracking-tighter">Kritik Nabız:</span>
                <span className="text-white font-black text-lg">{patient.heartRate}</span>
                <span className="text-white/40 text-[8px] font-bold">BPM</span>
              </div>
              <div className="mt-3 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-red-500 w-full animate-pulse"></div>
              </div>
            </div>
          ))
        ) : (
          // Boş Durum (Anomali Yokken)
          <div className="flex-1 flex flex-col items-center justify-center text-center opacity-40 border-2 border-dashed border-slate-700 rounded-4xl p-6">
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest leading-relaxed">
              Şu an aktif bir anomali bulunmuyor.
            </p>
          </div>
        )}
      </div>

      {/* Alt Bilgi */}
      <div className="mt-auto pt-6 border-t border-white/5">
        <p className="text-white/20 text-[9px] font-bold uppercase tracking-[0.3em] text-center">
          Algoritmik Denetim Aktif
        </p>
      </div>
    </div>
  );
}