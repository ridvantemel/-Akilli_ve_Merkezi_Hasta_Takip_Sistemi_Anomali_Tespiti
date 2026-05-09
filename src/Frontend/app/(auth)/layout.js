export default function AuthLayout({ children }) {
  return (
    <section className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      {/* Formun etrafındaki beyaz kutu */}
      <div className="max-w-md w-full bg-violet-200 rounded-3xl shadow-xl overflow-hidden border border-slate-200">
        {children}
      </div>
    </section>
  );
}