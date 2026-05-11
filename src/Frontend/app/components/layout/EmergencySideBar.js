"use client";

export default function EmergencySideBar({ allPatients = [] }) {
  // Sadece kritik olanları ayırıyoruz
  const criticalPatients = allPatients.filter(p => p.status === "kritik") || [];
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
          {hasEmergency ? "Aktif Anomaliler" : "Sistem Güvende"}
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