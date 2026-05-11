"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  // State tanımlamaları: Input verilerini hafızada tutar
  const [personelNo, setPersonelNo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(""); // Önceki hataları temizle

    // ŞİMDİLİK: Backend bağlanana kadar basit bir demo kontrolü
    // Personel No: 272727, Şifre: ceng123
    if (personelNo === "272727" && password === "ceng123") {
      console.log("Giriş başarılı, yönlendiriliyor...");
      router.push("/"); // Dashboard ana sayfasına yönlendir
    } else {
      setError("Personel numarası veya şifre hatalı!");
    }
  };

  return (
      <div className="bg-[#E2E0FF] backdrop-blur-md p-10 rounded-[40px] shadow-2xl w-full max-w-md border border-white/50">
        
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-white rounded-2xl mx-auto mb-4 flex items-center justify-center text-blue-700 text-2xl font-black shadow-sm">
            KTU
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Hoş Geldiniz</h1>
          <p className="text-slate-500 text-xs mt-2 font-medium italic">Akıllı ve Merkezi Hasta Takip Sistemi</p>
          <p className="text-slate-500 text-[10px] mt-1 font-bold tracking-widest uppercase">"NO TIME TO DIE"</p>
        </div>

        {/* Hata Mesajı Alanı */}
        {error && (
          <div className="mb-6 p-3 bg-red-100 border border-red-200 text-red-600 text-xs rounded-xl text-center font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[10px] font-black text-slate-700 uppercase mb-2 ml-1 tracking-widest">Personel Numarası</label>
            <input 
              type="text" 
              placeholder="Örn: 123456" 
              value={personelNo}
              onChange={(e) => setPersonelNo(e.target.value)}
              className="w-full p-4 bg-white/50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm text-slate-900 shadow-sm"
              required
            />
          </div>

          <div>
            <label className="block text-[10px] font-black text-slate-700 uppercase mb-2 ml-1 tracking-widest">Şifre</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 bg-white/50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm text-slate-900 shadow-sm"
              required
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-slate-900 text-white p-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-indigo-200"
          >
            Sisteme Giriş Yap
          </button>
        </form>

        <div className="mt-12 text-center text-[10px] text-slate-400 font-bold leading-relaxed tracking-wider">
          &copy; 2026 Akıllı ve Merkezi Hasta Takip Sistemi <br/>
          <span className="text-slate-400">Karadeniz Teknik Üniversitesi - Mühendislik Fakültesi</span>
        </div>
      </div>
  );
}