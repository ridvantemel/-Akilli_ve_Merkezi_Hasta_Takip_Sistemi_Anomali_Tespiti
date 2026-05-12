import UserProfile from "../components/layout/UserProfile";
import EmergencySideBar from "../components/layout/EmergencySideBar";
import { allPatients } from "../constants/data";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-blue-200"> {/* Daha temiz bir arka plan */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Daha İnce ve Şık Header */}
        <header className="h-20 flex items-center justify-between px-8 bg-white border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-slate-900 rounded-full"></div>
            <h1 className="text-xl font-bold text-slate-800">KTÜ Farabi Hastanesi</h1>
            <h1 className="text-xl font-bold text-slate-800">Kardiyoloji Yoğum Bakım Takip Paneli</h1>
          </div>
          <UserProfile />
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