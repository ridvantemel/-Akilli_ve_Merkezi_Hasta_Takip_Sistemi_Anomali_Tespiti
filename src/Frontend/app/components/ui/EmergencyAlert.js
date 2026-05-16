"use client";
import { useEffect, useState, useRef } from "react";

export default function EmergencyAlert({ patientStatus, patientName, sensorType = "Sensör Modülü" }) {
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  // Teknik arıza kontrolü (Garantili eşleşme)
  const statusLower = patientStatus?.toLowerCase() || "";
  const isTechnicalError = statusLower.includes("arıza") || statusLower.includes("ariza") || statusLower.includes("teknik");

  useEffect(() => {
    if (isTechnicalError && !isMuted) {
      // 1. Ses dosyasını tanımlıyoruz (public/sounds/alarm.mp3 konumunda olmalı)
      audioRef.current = new Audio("/sounds/alarm.mp3");
      audioRef.current.loop = true; // Sesin sürekli tekrarlaması için
      
      // 2. Sesi çalmayı dene
      audioRef.current.play().catch((err) => {
        console.log("Tarayıcı engeli: Ses çalmak için önce ekranda bir yere tıklamalısınız.", err);
      });
    } else {
      // Durum düzeldiğinde veya kullanıcı susturduğunda sesi kapat
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    }

    // Bileşen kapandığında sesi temizle (Memory leak önlemi)
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [isTechnicalError, isMuted]);

  // Eğer arıza yoksa ekrana hiçbir şey basma
  if (!isTechnicalError) return null;

  return (
    <>
      {/* 2. DİKKAT ÇEKİCİ ÜST ALARM ŞERİDİ */}
      <div className="w-full bg-amber-500 text-slate-950 p-6 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 animate-in slide-in-from-top duration-300 z-50 relative border-2 border-amber-400">
        
        {/* Sol Taraf: İkon ve Metin */}
        <div className="flex items-center gap-4">
          <div className="bg-slate-950 text-amber-500 p-4 rounded-2xl animate-bounce shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
            </svg>
          </div>
          
          <div>
            <h3 className="font-black text-sm uppercase tracking-widest text-slate-950 flex items-center gap-2">
              ⚠️ SARI ALARM: SENSÖR BAĞLANTI HATASI
            </h3>
            <p className="text-xs font-bold text-slate-900 mt-1">
              <span className="underline decoration-slate-950 font-black">{patientName}</span> isimli hastanın 
              <span className="bg-slate-950 text-amber-400 px-1.5 py-0.5 rounded mx-1 font-mono text-[10px]">{sensorType}</span> 
              verisi alınamıyor! Donanımı kontrol edin.
            </p>
          </div>
        </div>

        {/* Sağ Taraf: Alarmı Kontrol Etme Butonları */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`px-5 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-md ${
              isMuted 
                ? "bg-emerald-600 text-white hover:bg-emerald-700" 
                : "bg-slate-950 text-white hover:bg-slate-900"
            }`}
          >
            {isMuted ? "🔈 Alarmı Aç" : "🔇 Sesi Sustur"}
          </button>
        </div>

      </div>
    </>
  );
}