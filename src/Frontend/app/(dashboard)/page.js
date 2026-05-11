"use client";
import PatientCard from "../components/PatientCard.js";
import PatientGrid from "../components/PatientGrid.js";

export default function DashboardPage() {
  // Bu veriler ilerde Backend (Python/PostgreSQL) tarafındaki 
  // 'Patient' class'ından JSON olarak gelecek.
  const patients = [
    { id: 1, name: "Ahmet Yılmaz", age: 65, status: "kritik", heartRate: 110 },
    { id: 2, name: "Ayşe Demir", age: 72, status: "stabil", heartRate: 75 },
    { id: 3, name: "Mehmet Kaya", age: 58, status: "kritik", heartRate: 125 },
    { id: 4, name: "Fatma Çelik", age: 80, status: "stabil", heartRate: 68 },
    { id: 5, name: "Veli Can", age: 45, status: "teknik arıza", heartRate: 0 },
    { id: 6, name: "Zeynep Bak", age: 69, status: "kritik", heartRate: 115 },
    { id: 7, name: "Ali Rıza", age: 84, status: "stabil", heartRate: 62 },
    { id: 8, name: "Selin Gök", age: 55, status: "stabil", heartRate: 80 },
    { id: 9, name: "Murat Son", age: 62, status: "kritik", heartRate: 130 },
    { id: 10, name: "Ece Mert", age: 77, status: "stabil", heartRate: 74 },
  ];

  const sortedPatients = [...patients].sort((a, b) => {
  const priority = { "kritik": 1, "teknik arıza": 2, "stabil": 3 };
  return priority[a.status] - priority[b.status];
});

  return (
    <div className="space-y-8">
      {/* İstatistik Özetleri (Opsiyonel ama profesyonel gösterir) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <p className="text-slate-900 text-xs font-bold uppercase tracking-wider">Toplam Hasta</p>
          <p className="text-3xl font-black text-slate-900 mt-2">{patients.length}</p>
        </div>
        <div className="bg-red-50 p-6 rounded-3xl border border-red-100 shadow-sm">
          <p className="text-red-500 text-xs font-bold uppercase tracking-wider">Kritik Durum</p>
          <p className="text-3xl font-black text-red-600 mt-2">
            {patients.filter(p => p.status === "kritik").length}
          </p>
        </div>
        <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 shadow-sm">
          <p className="text-amber-600 text-xs font-bold uppercase tracking-wider">Teknik Arıza</p>
          <p className="text-3xl font-black text-amber-600 mt-2">
            {patients.filter(p => p.status === "teknik arıza").length}
          </p>
        </div>
        <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100 shadow-sm">
          <p className="text-emerald-500 text-xs font-bold uppercase tracking-wider">Stabil</p>
          <p className="text-3xl font-black text-emerald-600 mt-2">
            {patients.filter(p => p.status === "stabil").length}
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