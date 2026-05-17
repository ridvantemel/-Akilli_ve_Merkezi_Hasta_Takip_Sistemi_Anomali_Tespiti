"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  // State tanımlamaları: Input verilerini hafızada tutar
  const [personelNo, setPersonelNo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Önceki hataları temizle

    try {
      const res = await fetch("http://127.0.0.1:8000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ personel_no: personelNo, password: password })
      });
      
      const data = await res.json();

      if (data.success) {
        console.log("Giriş başarılı, yönlendiriliyor...");
        // 🚀 BÜYÜK DETAY: Backend'den gelen doktor ismini tarayıcı hafızasına kaydediyoruz
        // Böylece not yazarken veya sağ üstteki profilde bu ismi kullanabileceğiz.
        sessionStorage.setItem("healthguard_user", JSON.stringify(data.user));
        router.push("/"); // Dashboard ana sayfasına yönlendir
      } else {
        setError(data.mesaj);
      }
    } catch (err) {
      setError("Sunucuya bağlanılamadı. Lütfen arka plan servislerinin çalıştığından emin olun.");
    }
  };

  return (
      <div className="bg-blue-200 backdrop-blur-md p-10 rounded-[40px] shadow-2xl w-full max-w-md border border-white/50">
        
        <div className="text-center mb-10">
          <div className="w-24 h-24 bg-white rounded-[22px] mx-auto mb-4 flex items-center justify-center shadow-md overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-lg cursor-pointer">
            <img 
              src="/logo1.jpeg" 
              alt="NO TIME TO DIE"
              className="w-full h-full object-contain p-1 transition-transform duration-500"
            />
          </div>
          {/* 🚨 YENİ LOGO ALANI BİTİŞİ */}
          
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Hoş Geldiniz</h1>
          <p className="text-slate-500  mt-2 font-medium italic">Akıllı ve Merkezi Hasta Takip Sistemi</p>
          <p className="text-slate-500 mt-1 font-bold tracking-widest uppercase">"NO TIME TO DIE"</p>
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