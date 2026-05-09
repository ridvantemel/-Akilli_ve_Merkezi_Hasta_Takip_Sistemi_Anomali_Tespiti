export default function EmergencySideBar() {
  return (
    <div className="w-80 h-screen bg-blue-950 flex flex-col p-6 shadow-2xl">
      <div className="flex items-center gap-2 mb-8">
        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
        <h2 className="text-white font-bold tracking-tight uppercase text-sm">Canlı Acil Durum Takip Çubuğu</h2>
      </div>

      {/* Burası ilerde EmergencyAlert bileşenleriyle dolacak */}
      <div className="flex-1 flex flex-col items-center justify-center text-center opacity-30 border-2 border-dashed border-slate-400 rounded-3xl">
        <p className="text-slate-100 text-xs px-4">Şu an aktif bir anomali bulunmuyor.</p>
      </div>
    </div>
  );
}