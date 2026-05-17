"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";

export default function EmergencySideBar() {
  const [patients, setPatients] = useState([]);
  const [mutedPatientIds, setMutedPatientIds] = useState([]);
  const audioRef = useRef(null);

  // 🧠 YENİ GÜVENLİ ETKİ ALANI (EFFECT): 
  useEffect(() => {
    localStorage.setItem("mutedPatientIds", JSON.stringify(mutedPatientIds));
    window.dispatchEvent(new Event("muteStateChanged"));
  }, [mutedPatientIds]);

  useEffect(() => {
    let isMounted = true;
    const socket = new WebSocket("ws://127.0.0.1:8000/ws/monitor");

    socket.onmessage = (event) => {
      if (!isMounted) return;
      const incomingData = JSON.parse(event.data);

      if (incomingData.status !== "kritik") {
        setMutedPatientIds((prev) => prev.filter((id) => id !== String(incomingData.id)));
      }

      setPatients((prevPatients) => {
        const index = prevPatients.findIndex((p) => String(p.id) === String(incomingData.id));
        if (index !== -1) {
          const updated = [...prevPatients];
          updated[index] = incomingData;
          return updated;
        }
        return [...prevPatients, incomingData];
      });
    };

    return () => {
      isMounted = false;
      if (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING) {
        socket.close();
      }
    };
  }, []);

  const criticalPatients = patients.filter((p) => p.status === "kritik");
  const unmutedCriticalPatients = criticalPatients.filter(
    (p) => !mutedPatientIds.includes(String(p.id))
  );

  // 🚀 ZOMBİ AVCISI (SES ÇALMA YÖNETİMİ) 🚀
  useEffect(() => {
    // 1. Yeni Alarm Varsa Çal
    if (unmutedCriticalPatients.length > 0) {
      if (!audioRef.current) {
        audioRef.current = new Audio("/sounds/alarm.mp3");
        audioRef.current.loop = true;
      }
      audioRef.current.play().catch((err) => console.log("Ses engeli:", err));
    } 
    // 2. Alarm Yoksa Sustur
    else {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0; // Başa sar
        audioRef.current = null;
      }
    }

    // 3. EN ÖNEMLİ KISIM (CLEANUP): Bileşen ölürse/çıkış yapılırsa sesi ZORLA KES!
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current = null;
        console.log("🛑 Bileşen kapandı, zombi alarm zorla susturuldu.");
      }
    };
  }, [unmutedCriticalPatients.length]);

  const toggleMutePatient = (id) => {
    const stringId = String(id);
    if (mutedPatientIds.includes(stringId)) {
      setMutedPatientIds((prev) => prev.filter((i) => i !== stringId));
    } else {
      setMutedPatientIds((prev) => [...prev, stringId]);
    }
  };

  const hasEmergency = criticalPatients.length > 0;

  return (
    <div className={`w-80 h-screen flex flex-col p-6 shadow-2xl transition-all duration-700 ${
      hasEmergency ? "bg-red-950" : "bg-slate-900"
    }`}>
      <div className="flex items-center gap-3 mb-8">
        <div className={`w-2.5 h-2.5 rounded-full ${hasEmergency ? "bg-white animate-ping" : "bg-emerald-500"}`}></div>
        <h2 className="text-white font-black tracking-widest uppercase text-[10px]">
          {hasEmergency ? `${criticalPatients.length} AKTİF ANOMALİ` : "SİSTEM GÜVENDE"}
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar pr-1">
        {hasEmergency ? (
          criticalPatients.map((patient) => {
            const isThisMuted = mutedPatientIds.includes(String(patient.id));
            return (
              <div 
                key={patient.id} 
                className={`border p-4 rounded-2xl backdrop-blur-md transition-all duration-500 flex flex-col justify-between ${
                  isThisMuted ? "bg-white/5 border-white/5 opacity-40 shadow-none" : "bg-white/10 border-white/20 shadow-lg border-l-4 border-l-red-500"
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <Link 
                      href={`/patients/${patient.id}`}
                      className="text-white font-bold text-sm hover:underline hover:text-red-400 transition-colors cursor-pointer block dynamic-link"
                    >
                      {patient.name}
                    </Link>
                    <span className="text-red-400 text-[10px] font-black italic">#{patient.id}</span>
                  </div>
                  {(patient.heartRate > 115 || patient.heartRate < 50) && (
                    <div className="flex items-center gap-2">
                      <span className="text-white/60 text-[10px] font-medium uppercase">Kritik Nabız:</span>
                      <span className={`font-black text-lg ${isThisMuted ? "text-white/80" : "text-red-400 animate-pulse"}`}>
                        {patient.heartRate}
                      </span>
                      <span className="text-white/40 text-[8px] font-bold">BPM</span>
                    </div>
                  )}
                  {(patient?.newTick?.temp > 38 || patient?.newTick?.temp < 35) && (
                    <div className="flex items-center gap-2">
                      <span className="text-white/60 text-[10px] font-medium uppercase">Kritik Ateş:</span>
                      <span className={`font-black text-lg ${isThisMuted ? "text-white/80" : "text-red-400 animate-pulse"}`}>
                        {patient?.newTick?.temp?.toFixed(1)}
                      </span>
                      <span className="text-white/40 text-[8px] font-bold">°C</span>
                    </div>
                  )}
                  {(patient?.newTick?.respRate > 25 || patient?.newTick?.respRate < 8) && (
                    <div className="flex items-center gap-2">
                      <span className="text-white/60 text-[10px] font-medium uppercase">Kritik Solunum:</span>
                      <span className={`font-black text-lg ${isThisMuted ? "text-white/80" : "text-red-400 animate-pulse"}`}>
                        {patient?.newTick?.respRate}
                      </span>
                      <span className="text-white/40 text-[8px] font-bold">rpm</span>
                    </div>
                  )}
                  {/* 🚨 DÜZELTME: SpO2 kontrolü solunum kontrolünden düzeltildi */}
                  {(patient?.newTick?.spo2 < 90) && (
                    <div className="flex items-center gap-2">
                      <span className="text-white/60 text-[10px] font-medium uppercase">Kritik Oksijen:</span>
                      <span className={`font-black text-lg ${isThisMuted ? "text-white/80" : "text-red-400 animate-pulse"}`}>
                        {patient?.newTick?.spo2}
                      </span>
                      <span className="text-white/40 text-[8px] font-bold">%</span>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => toggleMutePatient(patient.id)}
                  className={`mt-4 w-full py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                    isThisMuted ? "bg-white/10 text-white/60 hover:bg-white/20" : "bg-red-600 text-white hover:bg-red-700"
                  }`}
                >
                  {isThisMuted ? "🔈 Alarmı Aç" : "🔇 Sustur"}
                </button>
              </div>
            );
          })
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center opacity-30 border-2 border-dashed border-slate-700 rounded-4xl p-6 h-48">
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">ŞUAN AKTİF BİR ANOMALİ BULUNMUYOR</p>
          </div>
        )}
      </div>
      <div className="pt-4 border-t border-white/10 mt-4 flex items-center justify-center bg-slate-950/40 -mx-6 -mb-6 p-4 rounded-b-[40px]">
        <span className="text-slate-400 text-[9px] font-black tracking-widest uppercase">
          ALGORİTMİK DENETİM AKTİF
        </span>
      </div>
    </div>
  );
}