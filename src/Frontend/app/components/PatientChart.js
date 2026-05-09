"use client";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

export default function PatientChart({ data, isKritik }) {
    if (!data || data.length === 0) return null;
  return (
    <div className="w-full h-80 flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%" >
        <LineChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis 
            dataKey="time" 
            axisLine={false} 
            tickLine={false} 
            tick={{fill: '#94a3b8', fontSize: 12}}
            dy={10}
          />
          <YAxis 
            domain={[40, 160]} 
            axisLine={false} 
            tickLine={false} 
            tick={{fill: '#94a3b8', fontSize: 12}}
          />
          <Tooltip 
            contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
          />
          
          {/* Senin Algoritmik Eşik Değerin (Örn: 100 BPM) */}
          <ReferenceLine 
            y={100} 
            label={{ value: 'Eşik Değer', position: 'right', fill: '#ef4444', fontSize: 10, fontWeight: 'bold' }} 
            stroke="#ef4444" 
            strokeDasharray="3 3" 
          />

          <Line 
            type="monotone" 
            dataKey="heartRate" 
            stroke={isKritik ? "#ef4444" : "#0f172a"} 
            strokeWidth={3} 
            dot={{ r: 4, fill: isKritik ? "#ef4444" : "#0f172a" }}
            activeDot={{ r: 8, strokeWidth: 0 }}
            animationDuration={1500}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}