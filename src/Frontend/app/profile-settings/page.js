"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfileSettings() {
  const router = useRouter();
  const [profile, setProfile] = useState({
    title: "Dr.",
    name: "Züleyha Gültekin",
    hospital: "NO TIME TO DIE"
  });

  return (
    <div className="max-w-4xl mx-auto p-8 space-y-8 animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black text-slate-500">Profil Ayarları</h1>
        <button 
          onClick={() => router.back()}
          className="text-sm font-bold text-slate-400 hover:text-white transition-colors"
        >
          ← Geri Dön
        </button>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm p-10">
        <div className="flex items-center gap-8 mb-10 pb-10 border-b border-slate-50">
          <div className="w-24 h-24 bg-slate-900 rounded-full flex items-center justify-center text-white text-3xl font-black">
            Z
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">{profile.title}</h2>
            <p className="text-slate-900 font-bold text-xl">{profile.name}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2 md:col-span-2">
            <label className="text-[10px] font-black uppercase text-slate-500 ml-4">Tam İsim</label>
            <input 
              type="text" 
              defaultValue={profile.name}
              className="w-full bg-slate-800 border-none rounded-2xl p-4 text-sm font-semibold focus:ring-2 focus:ring-slate-900"
            />
          </div>
          
          <div className="space-y-2 md:col-span-2">
            <label className="text-[10px] font-black uppercase text-slate-500 ml-4">Bağlı Olduğu Kurum</label>
            <input 
              type="text" 
              defaultValue={profile.hospital}
              className="w-full bg-slate-800 border-none rounded-2xl p-4 text-sm font-semibold focus:ring-2 focus:ring-slate-900"
            />
          </div>
        </div>

        <button className="mt-10 w-full md:w-auto px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold text-sm hover:bg-slate-800 transition-all">
          Değişiklikleri Kaydet
        </button>
      </div>
    </div>
  );
}