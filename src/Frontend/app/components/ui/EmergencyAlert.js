"use client";
import { useEffect, useState } from "react";

export default function EmergencyAlert({ criticalPatients = [] }) {
  const [mutedIds, setMutedIds] = useState([]);

  // Sidebar'daki butonlara basıldığında buranın anında haberi olur
  useEffect(() => {
    const syncMuteState = () => {
      const stored = localStorage.getItem("mutedPatientIds");
      if (stored) {
        setMutedIds(JSON.parse(stored));
      } else {
        setMutedIds([]);
      }
    };

    syncMuteState(); // İlk açılışta oku
    window.addEventListener("muteStateChanged", syncMuteState); // Değişiklikleri dinle
    return () => window.removeEventListener("muteStateChanged", syncMuteState);
  }, []);

  // Sadece susturulmamış olan gerçek tehlikeleri filtrele
  const activeAlerts = criticalPatients.filter(p => !mutedIds.includes(String(p.id)));

  // Eğer aktif (susturulmamış) hiçbir kritik hasta yoksa şeridi tamamen gizle
  if (activeAlerts.length === 0) return null;

  const latestPatient = activeAlerts[activeAlerts.length - 1];

  return (
    <div className="w-full max-w-3xl bg-red-600 text-white p-5 rounded-3xl shadow-xl flex items-center justify-between gap-4 animate-in slide-in-from-top duration-300 z-40 relative border-2 border-red-500">
      <div className="flex items-center gap-4">
        <div className="bg-slate-950 text-red-500 p-4 rounded-2xl animate-bounce shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
          </svg>
        </div>
        <div>
          <h3 className="font-black text-sm uppercase tracking-widest text-white flex items-center gap-2">
            ACİL DURUM: {activeAlerts.length} AKTİF KRİTİK VAKA 
          </h3>
          <p className="text-xs font-bold text-red-100 mt-1">
            Müdahale Bekleyen Son Hasta: <span className="underline font-black text-white">{latestPatient?.name}</span> (#{latestPatient?.id})
          </p>
        </div>
      </div>
      
      <div className="text-[10px] bg-slate-950/40 text-white border border-white/20 px-3 py-1.5 rounded-xl font-mono uppercase tracking-wider">
        Yan Çubuktan Susturulabilir
      </div>
    </div>
  );
}