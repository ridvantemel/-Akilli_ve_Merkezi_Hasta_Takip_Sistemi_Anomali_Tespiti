"use client";
import PatientChart from "@/app/components/PatientChart";
import { useParams } from "next/navigation";

export default function PatientDetailPage(){
    const params = useParams();
    const {patientID}=params;

    const allPatients = [
        { id: "1", name: "Ahmet Yılmaz", age: 65, status: "kritik", heartRate: 110,blood:"A Rh+",
          chartData: [
            { time: "09.00", heartRate: 90},
            { time: "09.03", heartRate: 110},
            { time: "09.17", heartRate: 95},
            { time: "09.30", heartRate: 95}
          ],
          analysisNote: "Kritik seviyede taşikardi ve düzensiz ritim tespit edildi. Acil müdahale öneriliyor."
        },
        { id: "2", name: "Ayşe Demir", age: 72, status: "stabil", heartRate: 75,blood:"AB Rh+",
          chartData: [
            { time: "09.00", heartRate: 90 },
            { time: "09.03", heartRate: 80 },
            { time: "09.17", heartRate: 75 },
            { time: "09.30", heartRate: 80 }
          ],
          analysisNote: "Tüm vital bulgular normal seyrinde. Herhangi bir anomali saptanmadı."
         },
        { id: "3", name: "Mehmet Kaya", age: 58, status: "kritik", heartRate: 125,blood:"B Rh-",
          chartData: [
            {time: "09.00", heartRate: 90},
            {time: "09.03", heartRate: 95},
            {time: "09.17", heartRate: 125},
            {time: "09.30", heartRate: 85}
          ],
          analysisNote: "Kalp atış hızı eşik değerin üzerinde."
         },
        { id: "4", name: "Fatma Çelik", age: 80, status: "stabil", heartRate: 68,blood:"0 Rh+",
          chartData: [
            {time: "09.00", heartRate: 70},
            {time: "09.03", heartRate: 70},
            {time: "09.17", heartRate: 68},
            {time: "09.30", heartRate: 65}  
          ],
          analysisNote: "Tüm vital bulgular normal seyrinde. Herhangi bir anomali saptanmadı."
        },
        { id: "5", name: "Veli Can", age: 45, status: "teknik arıza", heartRate: 72,blood:"0 Rh-",
          chartData: [
            {time: "09.00", heartRate: 70},
            {time: "09.03", heartRate: 70},
            {time: "09.17", heartRate: 70},
            {time: "09.30", heartRate: 72}
          ],
          analysisNote: "Veri akışı kesildi."
         },
        { id: "6", name: "Zeynep Bak", age: 69, status: "kritik", heartRate: 115,blood:"AB Rh+",
          chartData: [
            {time: "09.00", heartRate: 90},
            {time: "09.03", heartRate: 80},
            {time: "09.17", heartRate: 97},
            {time: "09.30", heartRate: 115}
          ],
          analysisNote: "Kalp atış hızı eşik değerin üzerinde."
         },
        { id: "7", name: "Ali Rıza", age: 84, status: "stabil", heartRate: 62,blood:"A Rh-",
          chartData: [
            { time: "09.00", heartRate: 58 },
            { time: "09.03", heartRate: 60 },
            { time: "09.17", heartRate: 62 },
            { time: "09.30", heartRate: 62 }
          ],
          analysisNote: "Tüm vital bulgular normal seyrinde. Herhangi bir anomali saptanmadı."
         },
        { id: "8", name: "Selin Gök", age: 55, status: "stabil", heartRate: 80,blood:"B Rh+",
          chartData: [
            {time: "09.00", heartRate: 79},
            {time: "09.03", heartRate: 83},
            {time: "09.17", heartRate: 80},
            {time: "09.30", heartRate: 78}
          ],
          analysisNote: "Tüm vital bulgular normal seyrinde. Herhangi bir anomali saptanmadı."
         },
        { id: "9", name: "Murat Son", age: 62, status: "kritik", heartRate: 130,blood:"A Rh+",
          chartData: [
            {time: "09.00", heartRate: 90},
            {time: "09.03", heartRate: 110},
            {time: "09.17", heartRate: 130},
            {time: "09.30", heartRate: 95}
          ],
          analysisNote: "Kalp atış hızı eşik değerin üzerinde.Acil müdahale öneriliyor."
         },
        { id: "10", name: "Ece Mert", age: 77, status: "stabil", heartRate: 74,blood:"A Rh-",
          chartData: [
            {time: "09.00", heartRate: 70},
            {time: "09.03", heartRate: 70},
            {time: "09.17", heartRate: 74},
            {time: "09.30", heartRate: 73}
          ],
          analysisNote: "Tüm vital bulgular normal seyrinde. Herhangi bir anomali saptanmadı."
         }
    ];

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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* SOL: Nabız ve Grafik Alanı */}
        <div className="bg-white p-8 rounded-4xl border border-slate-100 min-h-112.5 flex flex-col">
          <p className="text-[10px] font-bold text-slate-400 tracking-widest mb-2 uppercase">Anlık Nabız</p>
          <div className="flex items-baseline gap-2 mb-8">
            <span className={`text-6xl font-black ${isKritik ? "text-red-600" : "text-slate-900"}`}>{patientDetail.heartRate}</span>
            <span className="text-slate-400 font-bold text-xl">BPM</span>
          </div>

          {/* Grafik Alanı - Eğer veri varsa göster, yoksa hata verme */}
          <div className="w-full h-75">
          {patientDetail?.chartData && (
              <PatientChart data={patientDetail.chartData} isKritik={isKritik} />
          )}
          </div>
        </div>
        
        
        {/* ALGORİTMİK DENETİM PANELİ */}
        <div className={`p-8 rounded-4xl text-white flex flex-col justify-center transition-all duration-500 ${
          isKritik ? "bg-red-900 shadow-lg shadow-red-100" :
          isTeknik ?  "bg-amber-600 shadow-amber-100" : "bg-slate-900"
        }`}>
          <div className="flex items-center gap-3 mb-4">
            {/* Yanıp sönen ışık yerine 'Check' ikonu veya sabit bir durum ışığı */}
            <div className={`w-3 h-3 rounded-full ${
              isKritik ? "bg-white animate-pulse" :
              isTeknik ? " bg-amber-300 " : "bg-emerald-400"
              }`}></div>
            <h4 className="font-bold text-xs tracking-tight uppercase">
              {isTeknik ? "Sistem Bağlantı Hatası" : "Algoritmik Karar Denetimi"}
            </h4>
          </div>

          <p className="text-slate-300 text-sm leading-relaxed font-mono">
            {/* Backend'den gelen formül sonucunu buraya basıyoruz */}
            {isTeknik ? "UYARI: Sensör verisi alınamıyor. Lütfen hastadaki donanım bağlantılarını veya güç kaynağını kontrol edin." : patientDetail.analysisNote}
          </p>
          
          {isKritik && (
            <div className="mt-4 py-2 px-4 bg-red-800/50 rounded-xl border border-red-700/50 text-[11px] font-bold text-red-100 uppercase tracking-widest text-center">
              Acil Müdahale Ekibine Bildirildi
            </div>
          )}
          {isTeknik && (
            <div className="mt-6 py-2 px-4 bg-amber-500/20 rounded-xl border border-amber-400/30 text-[10px] font-bold text-amber-100 uppercase tracking-widest text-center">
              Donanım Birimine Bildirildi
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
