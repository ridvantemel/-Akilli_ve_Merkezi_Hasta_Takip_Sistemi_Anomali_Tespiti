"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function UserProfile() {
  const [isOpen, setIsOpen] = useState(false);

  // Bu veriler ilerde Backend'den (Python Class) gelecek
  const userData = {
    name: "Dr. Züleyha Gültekin",
    role: "Kardiyoloji", // Veya "Hemşire"
    hospital: "NO TIME TO DIE"
  };

  const router=useRouter();

  const handleLogout = () => {
    console.log("Oturum kapatılıyor...");
    // Kullanıcıyı Login sayfasına yönlendir
    router.push("/login");
  };

  return (
    <div className="relative">
      {/* Profil Kartı - Tıklanabilir Alan */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 p-2 pr-4 bg-white border border-slate-200 rounded-2xl cursor-pointer hover:shadow-md transition-all active:scale-95 select-none"
      >
        <div className="w-10 h-10 bg-blue-950 rounded-xl flex items-center justify-center text-white font-bold">
          {userData.name.charAt(4)} {/* İsmin baş harfi */}
        </div>
        <div className="text-center">
          <p className="text-xs font-bold text-blue-950 leading-none">{userData.name}</p>
          <p className="text-[10px] text-slate-500 mt-1 font-medium">{userData.role}</p>
          <p className="text-[10px] text-slate-500 mt-1 font-medium">{userData.hospital}</p>
        </div>
      </div>

      {/* Dropdown Menü (Açılır Panel) */}
      {isOpen && (
        <div className="absolute right-0 mt-3 w-48 bg-white border border-slate-100 rounded-2xl shadow-2xl py-2 z-50 animate-in fade-in zoom-in duration-200">
          <div className="px-4 py-2 border-b border-slate-50 mb-1">
            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Menü</p>
          </div>
          
          <div className="space-y-1 px-2">
        <Link 
          href="/profile-settings" 
          className="flex items-center px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-2xl transition-colors"
        >
          Profil Ayarları
        </Link>
        
        <Link 
          href="/system-preferences" 
          className="flex items-center px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-2xl transition-colors"
        >
          Sistem Tercihleri
        </Link>
      </div>  
          
          <div className="h-px bg-slate-100 my-1"></div>
          
          <button 
            onClick={handleLogout}
            className="w-full text-left px-4 py-2 text-sm text-red-600 font-bold hover:bg-red-50 transition-colors"
          >
            Güvenli Çıkış
          </button>
        </div>
      )}
    </div>
  );
}