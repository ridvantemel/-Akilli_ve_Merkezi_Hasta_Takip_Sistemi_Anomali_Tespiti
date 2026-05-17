"use client";
import { useState, useEffect } from "react";

export default function PatientNotes({ patientID, currentTime }) {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchNotes = async () => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/patients/${patientID}/notes`);
      const data = await res.json();
      if (data.success) {
        setNotes(data.notes);
      }
    } catch (error) {
      console.error("Notlar çekilemedi:", error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [patientID]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    setIsSubmitting(true);

    const storedUser = sessionStorage.getItem("healthguard_user");
    const doctorName = storedUser ? JSON.parse(storedUser).name : "Bilinmeyen Personel";

    try {
      const res = await fetch(`http://127.0.0.1:8000/api/patients/${patientID}/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          doctor_name: doctorName, 
          note_text: newNote,
          simulation_time: currentTime // Prop'tan gelen anlık grafik saati backend'e gidiyor
        }),
      });

      const data = await res.json();
      if (data.success) {
        setNewNote("");
        fetchNotes();
      }
    } catch (error) {
      console.error("Not gönderilemedi:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-[40px] border border-slate-100 shadow-sm flex flex-col h-55">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
        <h3 className="font-bold text-slate-800 text-xs tracking-tight uppercase">Klinik Notlar</h3>
      </div>

      {/* Not Listesi */}
      <div className="flex-1 overflow-y-auto custom-scrollbar pr-1 space-y-2 mb-3">
        {notes.length === 0 ? (
          <p className="text-slate-400 text-[10px] text-center mt-6 italic">Henüz not eklenmedi.</p>
        ) : (
          notes.map((note) => (
            <div key={note.id} className="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-extrabold text-slate-900">{note.doctor_name}</span>
                <span className="text-[8px] font-bold text-slate-400">{note.time}</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">{note.note_text}</p>
            </div>
          ))
        )}
      </div>

      {/* Giriş Formu */}
      <form onSubmit={handleSubmit} className="flex gap-2 pt-2 border-t border-slate-100">
        <input
          type="text"
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="İşlem notu..."
          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-[11px] focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-700"
          disabled={isSubmitting}
        />
        <button
          type="submit"
          disabled={isSubmitting || !newNote.trim()}
          className="bg-slate-900 text-white px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider hover:bg-slate-800 disabled:opacity-50 transition-all active:scale-95"
        >
          {isSubmitting ? "..." : "Ekle"}
        </button>
      </form>
    </div>
  );
}