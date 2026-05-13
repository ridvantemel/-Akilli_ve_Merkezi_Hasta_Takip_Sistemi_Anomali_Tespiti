"use client";
import PatientChart from "@/app/components/PatientChart";
import { useParams } from "next/navigation";
import { allPatients } from "@/app/constants/data";

export default function PatientDetailPage() {
  const params = useParams();
  const { patientID } = params;

  const patientDetail = allPatients.find(p => String(p.id) === String(patientID));

  if (!patientDetail) {
    return (
      <div className="p-10 text-center bg-white rounded-3xl border border-dashed border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 tracking-tight">Hasta Verisi Bulunamadı</h2>
        <p className="text-slate-500 mt-2">{patientID} no'lu hasta ile eşleşen bir kayıt sistemde kayıtlı değil.</p>
      </div>
    );
  }

  const isKritik = patientDetail.status === "kritik";
  const isTeknik = patientDetail.status === "teknik arıza";

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Üst Bilgi Kartı */}
      <div className="bg-white p-8 rounded-4xl border border-slate-100 shadow-sm flex flex-wrap justify-between items-center">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center text-white text-3xl font-bold">
            {patientDetail.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-slate-900">{patientDetail.name}</h2>
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                isKritik ? "bg-red-100 text-red-600" : "bg-emerald-100 text-emerald-600"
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

      {/* ANA PANEL: Nabız ve Analiz */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        
        {/* SOL: ANLIK NABIZ KUTUSU (Bağımsız ve Küçük) */}
        <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm inline-block self-start">
          <p className="text-[10px] font-bold text-slate-400 tracking-widest mb-2 uppercase">Anlık Nabız</p>
          <div className="flex items-baseline gap-2">
            <span className={`text-7xl font-black leading-none ${isKritik ? "text-red-600" : "text-slate-900"}`}>
              {patientDetail.heartRate}
            </span>
            <span className="text-slate-400 font-bold text-xl uppercase tracking-tighter">BPM</span>
          </div>
        </div>

        {/* SAĞ: ALGORİTMİK DENETİM PANELİ */}
        <div className={`p-8 rounded-[40px] text-white flex flex-col justify-center min-h-35 transition-all duration-500 ${
          isKritik ? "bg-red-900 shadow-lg shadow-red-100" :
          isTeknik ? "bg-amber-600 shadow-amber-100" : "bg-slate-900"
        }`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-3 h-3 rounded-full ${
              isKritik ? "bg-white animate-pulse" :
              isTeknik ? "bg-amber-300" : "bg-emerald-400"
            }`}></div>
            <h4 className="font-bold text-xs tracking-tight uppercase">
              {isTeknik ? "Sistem Bağlantı Hatası" : "Algoritmik Karar Denetimi"}
            </h4>
          </div>

          <p className="text-slate-300 text-sm leading-relaxed font-mono italic">
            {isTeknik ? "UYARI: Sensör verisi alınamıyor." : patientDetail.analysisNote}
          </p>

          {isKritik && (
            <div className="mt-4 py-2 px-4 bg-red-800/50 rounded-xl border border-red-700/50 text-[10px] font-bold text-red-100 uppercase tracking-widest text-center">
              Acil Müdahale Ekibine Bildirildi
            </div>
          )}
        </div>
      </div>

      {/* ALT PANEL: ÇOKLU GRAFİKLER (Tam Genişlik) */}
      <div className="w-full">
        {patientDetail?.chartData && (
          <PatientChart data={patientDetail.chartData} isKritik={isKritik} />
        )}
      </div>
    </div>
  );
}
