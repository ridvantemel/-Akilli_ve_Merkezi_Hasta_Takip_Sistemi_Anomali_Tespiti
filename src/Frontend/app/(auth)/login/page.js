"use client";

export default function LoginPage() {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Giriş denemesi yapıldı");
  };

  return (
    <div className="p-10">
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-slate-100 rounded-2xl mx-auto mb-4 flex items-center justify-center text-blue-700 text-2xl font-bold">
          KTU
        </div>
        <h1 className="text-2xl font-bold text-slate-800">Hoş Geldiniz</h1>
        <p className="text-slate-500 text-sm mt-2 italic">Akıllı ve Merkezi Hasta Takip Sistemi</p>
        <p className="text-slate-500 text-sm mt-2 italic">"NO TIME TO DIE"</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-2 ml-1">Personel Numarası</label>
          <input 
            type="text" 
            placeholder="Örn: 123456" 
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none transition-all text-sm text-slate-900"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-2 ml-1">Şifre</label>
          <input 
            type="password" 
            placeholder="••••••••" 
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 outline-none transition-all text-sm text-slate-900"
            required
          />
        </div>

        <button 
          type="submit" 
          className="w-full bg-slate-900 text-white p-4 rounded-xl font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200"
        >
          Sisteme Giriş Yap
        </button>
      </form>

      <div className="mt-8 text-center text-[10px] text-slate-400 leading-relaxed">
        &copy; 2026 Akıllı ve Merkezi Hasta Takip Sistemi <br/>
        Karadeniz Teknik Üniversitesi - Mühendislik Fakültesi
      </div>
    </div>
  );
}