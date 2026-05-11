"use client";
import PatientCard from "../components/PatientCard.js";
import PatientGrid from "../components/PatientGrid.js";
import { allPatients } from "../constants/data.js";

export default function DashboardPage() {
  // Bu veriler ilerde Backend (Python/PostgreSQL) tarafındaki 
  // 'Patient' class'ından JSON olarak gelecek.

  const sortedPatients = [...allPatients].sort((a, b) => {
  const priority = { "kritik": 1, "teknik arıza": 2, "stabil": 3 };
  return priority[a.status] - priority[b.status];
});

  return (
    <div className="space-y-8">
      {/* İstatistik Özetleri (Opsiyonel ama profesyonel gösterir) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <p className="text-slate-900 text-xs font-bold uppercase tracking-wider">Toplam Hasta</p>
          <p className="text-3xl font-black text-slate-900 mt-2">{allPatients.length}</p>
        </div>
        <div className="bg-red-50 p-6 rounded-3xl border border-red-100 shadow-sm">
          <p className="text-red-500 text-xs font-bold uppercase tracking-wider">Kritik Durum</p>
          <p className="text-3xl font-black text-red-600 mt-2">
            {allPatients.filter(p => p.status === "kritik").length}
          </p>
        </div>
        <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 shadow-sm">
          <p className="text-amber-600 text-xs font-bold uppercase tracking-wider">Teknik Arıza</p>
          <p className="text-3xl font-black text-amber-600 mt-2">
            {allPatients.filter(p => p.status === "teknik arıza").length}
          </p>
        </div>
        <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100 shadow-sm">
          <p className="text-emerald-500 text-xs font-bold uppercase tracking-wider">Stabil</p>
          <p className="text-3xl font-black text-emerald-600 mt-2">
            {allPatients.filter(p => p.status === "stabil").length}
          </p>
        </div>
      </div>

      {/* Hasta Kartları Izgarası */}
      <PatientGrid>
        {sortedPatients.map((patient) => (
          <PatientCard key={patient.id} patient={patient} />
        ))}
      </PatientGrid>
    </div>
  );
}