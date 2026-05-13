"use client";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

export default function PatientChart({ data, isKritik }) {
    if (!data || data.length === 0) return null;

    const metrics = [
    { 
      key: "heartRate", 
      label: "Nabız (BPM)", 
      color: isKritik ? "#ef4444" : "#0f172a", 
      domain: [40, 160], 
      threshold: 100 
    },
    { 
      key: "temp", 
      label: "Vücut Isısı (°C)", 
      color: "#f59e0b", 
      domain: [34, 42], 
      threshold: 38 
    },
    { 
      key: "spo2", 
      label: "Oksijen Satürasyonu (%SpO2)", 
      color: "#3b82f6", 
      domain: [80, 100], 
      threshold: 92 
    },
    {
      key:"respRate",
      label: "Solunum Hızı",
      color: "#10b981",
      domain: [12,24],
      threshold: 20
    },
    {
      key: "nibpSys",
      label: "Büyük Tansiyon (mmHg)",
      color: "#10b981",
      domain: [90,129],
      threshold: 140
    },
    {
      key: "nibpDia",
      label: "Küçük Tansiyon (mmHg)",
      color: "#10b981",
      domain: [60,89],
      threshold: 90
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      {metrics.map((metric) => (
        <div key={metric.key} className="bg-white p-6 rounded-4xl border border-slate-100 shadow-sm">
          
          {/* Grafik Başlığı */}
          <div className="flex items-center gap-2 mb-4 ml-2">
            <div className="w-1.5 h-4 rounded-full" style={{ backgroundColor: metric.color }}></div>
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              {metric.label}
            </h3>
          </div>

          {/* ÖNEMLİ DÜZELTME: Flex kaldırıldı, div'e ve ResponsiveContainer'a sabit height verildi */}
          <div className="w-full" style={{ height: "250px" }}>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={data} margin={{ top: 5, right: 30, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="time" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 10}}
                  dy={10}
                />
                <YAxis 
                  domain={metric.domain} 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 10}}
                />
                <Tooltip 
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
                  dot={{ r: 3, fill: metric.color }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                  isAnimationActive={false} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      ))}
    </div>
  );
}