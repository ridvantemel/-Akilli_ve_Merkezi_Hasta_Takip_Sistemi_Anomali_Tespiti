import Link from "next/link";

export default function PatientCard({ patient }) {
  const isKritik = patient.status === "kritik";
  const isTeknik = patient.status === "teknik arıza";

  return (
    <Link href={`/patients/${patient.id}`}>
        <div className="group relative bg-white p-5 rounded-2xl border ...">
         <div className="group relative bg-white p-5 rounded-2xl border border-slate-100 hover:border-slate-200 transition-all duration-300">
      {/* Kritik Durum Çizgisi */}
      {isKritik && <div className="absolute top-0 left-6 right-6 h-1 bg-red-500 rounded-b-full"></div>}

      <div className="flex justify-between items-start mb-6">
        <div className="space-y-1">
          <h3 className="font-semibold text-slate-800 group-hover:text-slate-900 transition-colors">
            {patient.name}
          </h3>
          <p className="text-xs text-slate-400 font-medium">• Hasta No: #{patient.id}</p>
          <p className="text-xs text-slate-400 font-medium">• Yaş: {patient.age}</p>
        </div>
        <div className={`w-2.5 h-2.5 rounded-full ${
            isKritik ? "bg-red-500 animate-ping" : 
            isTeknik ? "bg-amber-500" : "bg-emerald-500"}`}>
        </div>
      </div>

      <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">
              {isTeknik ? "DURUM" : "Nabız"}
            </p>
            <div className="flex items-baseline gap-1">
              <span className={`text-2xl font-bold ${
                isKritik ? "text-red-600" : 
                isTeknik ? "text-amber-600 text-sm" : "text-slate-700"
              }`}>
                {isTeknik ? "CİHAZ HATASI" : patient.heartRate}
              </span>
              {!isTeknik && <span className="text-[10px] font-medium text-slate-400 uppercase">bpm</span>}
            </div>
          </div>
        
        <button className="text-xs font-bold text-slate-900 bg-slate-50 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors">
          İncele
        </button>
      </div>
    </div>
       </div>
    </Link>
  )
}