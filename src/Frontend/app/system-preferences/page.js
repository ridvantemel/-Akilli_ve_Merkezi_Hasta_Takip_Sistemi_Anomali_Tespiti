"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SystemPreferences() {
  const router = useRouter();
  const [prefs, setPrefs] = useState({
    notifications: true,
    autoAnalyze: true,
    refreshRate: "1s"
  });

  return (
    <div className="max-w-4xl mx-auto p-8 space-y-8 animate-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black text-white">Sistem Tercihleri</h1>
        <button onClick={() => router.back()} className="text-sm font-bold text-slate-400 hover:text-slate-900">
          ← Geri Dön
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Bildirim Ayarı */}
        <div className="bg-white p-8 rounded-4xl border border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900">Kritik Anomali Bildirimleri</h3>
            <p className="text-xs text-slate-400 font-medium">Anomali tespit edildiğinde Sidebar üzerinden görsel uyarı ver.</p>
          </div>
          <button 
            onClick={() => setPrefs({...prefs, notifications: !prefs.notifications})}
            className={`w-14 h-8 rounded-full transition-all flex items-center p-1 ${prefs.notifications ? 'bg-emerald-500' : 'bg-slate-200'}`}
          >
            <div className={`w-6 h-6 bg-white rounded-full shadow-sm transition-all ${prefs.notifications ? 'translate-x-6' : 'translate-x-0'}`}></div>
          </button>
        </div>

        {/* Veri Yenileme Hızı */}
        <div className="bg-white p-8 rounded-4xl border border-slate-100">
          <h3 className="font-bold text-slate-900 mb-4">Veri Akış Hızı</h3>
          <div className="flex gap-4">
            {["500ms", "1s", "2s", "5s"].map((rate) => (
              <button 
                key={rate}
                onClick={() => setPrefs({...prefs, refreshRate: rate})}
                className={`px-6 py-3 rounded-xl text-xs font-bold transition-all ${
                  prefs.refreshRate === rate ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                }`}
              >
                {rate}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}