"use client";
import { useEffect, useRef } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

// Her grafik kartını kendi otomatik kaydırma mekanizması için alt bileşene ayırıyoruz
function MetricChartCard({ metric, data }) {
  const scrollContainerRef = useRef(null);
  const prevDataLength = useRef(data.length); 
  const isInitial = useRef(true); 
  const WINDOW_SIZE = 120; // 2 dakika = 120 saniye

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      // tam hesaplayabilmesi için tarayıcıya 150ms güvenli bir çizim avansı veriyoruz.
      const timer = setTimeout(() => {
        const currentLength = data.length;
        const prevLength = prevDataLength.current;
        prevDataLength.current = currentLength;

        // SENARYO 1: Veri ekrana tam sığıyorsa kaydırma yapma
        if (currentLength <= WINDOW_SIZE) {
          container.scrollLeft = 0;
          isInitial.current = false;
          return;
        }

        // SENARYO 2: Ana sayfadan İLK KEZ detay sayfasına girildiğinde (Mount anı)
        // Grafik çizimi tamamen bittiği için artık güvenle EN SAĞA (En güncel veriye) fırlatabiliyoruz
        if (isInitial.current) {
          container.scrollLeft = container.scrollWidth;
          isInitial.current = false;
          return;
        }

        // SENARYO 3: Butonlar arası (1 Saat / Canlı) büyük veri geçişlerinde en sağa çek
        const dataJumped = Math.abs(currentLength - prevLength) > 2;
        if (dataJumped) {
          container.scrollLeft = container.scrollWidth;
          return;
        }

        // SENARYO 4: Canlı Akış (Saniye Saniye akan yeni veriler)
        const isAtLiveEdge = container.scrollWidth - container.clientWidth - container.scrollLeft < 50;
        if (isAtLiveEdge) {
          container.scrollLeft = container.scrollWidth;
        }
      }, 150); // Sayfa geçişi için en güvenli milisaniye havuzu

      // Bellek sızıntısını önlemek için bileşen kapanırken sayacı temizle
      return () => clearTimeout(timer);
    }
  }, [data.length]);

  // Dinamik genişlik hesabı
  const dynamicWidth = data.length > WINDOW_SIZE 
    ? `${(data.length / WINDOW_SIZE) * 100}%` 
    : '100%';

  // Hayalet scrollbar'ı engelleyen dinamik sınıf
  const overflowClass = data.length > WINDOW_SIZE 
    ? "overflow-x-auto" 
    : "overflow-x-hidden";

  return (
    <div className="bg-white p-6 rounded-4xl border border-slate-100 shadow-sm flex flex-col">
      
      {/* Grafik Başlığı */}
      <div className="flex items-center gap-2 mb-4 ml-2">
        <div className="w-1.5 h-4 rounded-full" style={{ backgroundColor: metric.color }}></div>
        <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">
          {metric.label}
        </h3>
      </div>

      {/* Kapsayıcı Alan */}
      <div 
        ref={scrollContainerRef} 
        className={`w-full ${overflowClass} overflow-y-hidden custom-scrollbar pb-2`}
      >
        <div style={{ width: dynamicWidth, height: "240px" }} className="min-w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            {/* Sağ marjı istediğin gibi orjinal haliyle (30) bıraktık */}
            <LineChart data={data} margin={{ top: 5, right: 30, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="time" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                dy={10}
              />
              <YAxis 
                domain={metric.domain} 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 10 }}
              />
              
              {/* Tooltip kutucuğu anlık titreme yapmasın diye animasyonsuz kalıyor */}
              <Tooltip 
                isAnimationActive={false}
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              
              <ReferenceLine 
                y={metric.threshold} 
                label={{ value: 'Eşik', position: 'right', fill: metric.color, fontSize: 8, fontWeight: 'bold' }} 
                stroke={metric.color} 
                strokeDasharray="3 3" 
                opacity={0.5}
              />

              <Line 
                type="monotone" 
                dataKey={metric.key} 
                stroke={metric.color} 
                strokeWidth={3} 
                dot={false}
                activeDot={{ r: 5, strokeWidth: 0 }}
                isAnimationActive={false} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

// Ana Grafik Listesi Bileşeni
export default function PatientChart({ data, isKritik }) {
  if (!data || data.length === 0) return null;

  const metrics = [
    { key: "heartRate", label: "Nabız (BPM)", color: isKritik ? "#ef4444" : "#0f172a", domain: [40, 160], threshold: 100 },
    { key: "temp", label: "Vücut Isısı (°C)", color: "#f59e0b", domain: [34, 42], threshold: 38 },
    { key: "spo2", label: "Oksijen Satürasyonu (%SpO2)", color: "#3b82f6", domain: [80, 100], threshold: 92 },
    { key: "respRate", label: "Solunum Hızı", color: "#10b981", domain: [12, 24], threshold: 20 },
    { key: "nibpSys", label: "Büyük Tansiyon (mmHg)", color: "#10b981", domain: [90, 129], threshold: 140 },
    { key: "nibpDia", label: "Küçük Tansiyon (mmHg)", color: "#10b981", domain: [60, 89], threshold: 90 }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      {metrics.map((metric) => (
        <MetricChartCard key={metric.key} metric={metric} data={data} />
      ))}
    </div>
  );
}