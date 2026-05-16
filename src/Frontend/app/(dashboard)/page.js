"use client";
import { useState, useEffect } from "react";
import PatientCard from "../components/PatientCard.js";
import PatientGrid from "../components/PatientGrid.js";
import EmergencyAlert from "../components/ui/EmergencyAlert.js";

export default function DashboardPage() {
  // 1. Statik veriyi başlangıç (loading) değeri olarak atıyoruz
  const [patients, setPatients] = useState([]);

  // 2. Python Backend'inden canlı verileri dinliyoruz
  useEffect(() => {
    let isMounted = true;
    const socket = new WebSocket("ws://127.0.0.1:8000/ws/monitor");

    socket.onopen = () => console.log("🟢 HealthGuard Canlı Yayını Başladı!");

    socket.onmessage = (event) => {
      if (!isMounted) return;
      const incomingData = JSON.parse(event.data);
      
      setPatients((prevPatients) => {
        // Gelen id'ye sahip hastayı bul ve sadece onu güncelle
        const index = prevPatients.findIndex(p => String(p.id) === String(incomingData.id));
        if (index !== -1) {
          const updatedPatients = [...prevPatients];
          updatedPatients[index] = incomingData;
          return updatedPatients;
        }
        // Eğer yeni bir hastaysa listeye ekle
        return [...prevPatients, incomingData];
      });
    };

    socket.onerror = (error) => 
      {
      // Sadece sayfa gerçekten açıksa ve hata gerçekse konsola yaz
      if (isMounted && socket.readyState !== WebSocket.CLOSING && socket.readyState !== WebSocket.CLOSED) {
        console.error("🔴 WebSocket Hatası:", error);
      }
    };

    // Temizlik: Sayfadan çıkılırsa bağlantıyı kapat
    return () => 
      {
      isMounted = false;
      if (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING) {
        socket.close();
      };
    }
  }, []);
    const technicalErrorPatient = patients.find(p => {
    const statusLower = p.status?.toLowerCase() || "";
    return statusLower.includes("arıza") || statusLower.includes("ariza") || statusLower.includes("teknik");
    });

  const sortedPatients = [...patients].sort((a, b) => {
    const priority = { "kritik": 1, "teknik arıza": 2, "stabil": 3 };
    return priority[a.status] - priority[b.status];
    });
  return (
    <div className="space-y-8">
     {technicalErrorPatient && (
        <EmergencyAlert 
          patientStatus={technicalErrorPatient.status} 
          patientName={technicalErrorPatient.name} 
          sensorType="Donanım Modülü"
        />
      )}
      {/* İstatistik Özetleri */}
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