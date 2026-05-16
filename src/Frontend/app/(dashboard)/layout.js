import UserProfile from "../components/layout/UserProfile";
import EmergencySideBar from "../components/layout/EmergencySideBar";
import { allPatients } from "../constants/data";
import Link from "next/link";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-blue-200">
      <main className="flex-1 flex flex-col overflow-hidden">
        
        {/* Header Alanı */}
        <header className="relative h-20 flex items-center justify-between px-8 bg-white border-b border-slate-100">
          
          {/* 1. SOL KISIM: Marka Logosu (Artık Sol Başta) */}
          <div className="flex items-center gap-3 z-10">
            <div className="w-1 h-8 bg-slate-900 rounded-full"></div>
            <Link href="/">
              <h1 className="text-slate-950 font-black tracking-widest text-lg hover:text-blue-950 transition-colors cursor-pointer">
                NO TIME TO DIE
              </h1>
            </Link>
          </div>

          {/* 2. ORTA KISIM: Panel Alt Başlığı (Tam Matematiksel Orta Noktada) */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center whitespace-nowrap">
            <span className="text-slate-950 font-black text-base tracking-tight uppercase">
              Yoğun Bakım Takip Paneli
            </span>
          </div>

          {/* 3. SAĞ KISIM: Kullanıcı Profili */}
          <div className="z-20">
            <UserProfile />
          </div>

        </header>

        {/* Kaydırılabilir İçerik Alanı */}
        <section className="flex-1 overflow-y-auto p-8">
          <div className="max-w-400 mx-auto">
            {children}
          </div>
        </section>
      </main>

      {/* Sağ Panel */}
      <aside className="w-80 h-screen sticky top-0 border-l border-slate-100 bg-white overflow-y-auto">
        <EmergencySideBar allPatients={allPatients} />
      </aside>
    </div>
  );
}