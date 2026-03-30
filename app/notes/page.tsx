"use client";

import { useEffect, useState } from "react";

export default function NotesPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [data, setData] = useState({
    mood: 3,
    energy: 3,
    water_cups: 0,
    symptoms: "",
    notes: ""
  });

  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    async function fetchNotes() {
      try {
        const res = await fetch(`/api/notes?date=${today}`);
        const json = await res.json();
        if (json.id) setData({
          mood: json.mood,
          energy: json.energy,
          water_cups: json.water_cups,
          symptoms: json.symptoms,
          notes: json.notes
        });
      } catch (err) {
        console.error("Fetch failed", err);
      } finally {
        setLoading(false);
      }
    }
    fetchNotes();
  }, []);

  const save = async (newData = data) => {
    setSaving(true);
    try {
      await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...newData, date: today })
      });
    } catch (err) {
      console.error("Save failed", err);
    } finally {
      setSaving(false);
    }
  };

  const update = (field: string, value: any) => {
    const next = { ...data, [field]: value };
    setData(next);
    // Debounce or save manually
  };

  if (loading) return <div className="p-10 text-center animate-pulse">جاري التحميل...</div>;

  return (
    <div className="p-6 space-y-8 pb-32">
      <header className="flex justify-between items-center">
         <div>
            <h1 className="text-2xl font-bold">يومية الملاحظات 📝</h1>
            <p className="text-gray-400 text-sm">كيف تشعر اليوم؟</p>
         </div>
         {saving && <span className="text-[#238636] text-xs font-bold animate-fade-in whitespace-nowrap bg-green-900/20 px-2 py-1 rounded-full border border-[#238636]/30">تحفظ...</span>}
      </header>

      {/* Mood Section */}
      <section className="bg-[#161b22] p-5 rounded-2xl border border-[#30363d] space-y-4">
         <h3 className="text-sm font-bold text-gray-300">الحالة المزاجية 🎭</h3>
         <div className="flex justify-around text-4xl">
            {["😞", "😕", "😐", "🙂", "🤩"].map((emoji, i) => (
               <button 
                 key={emoji} 
                 onClick={() => { update("mood", i + 1); save({ ...data, mood: i + 1 }); }}
                 className={`transition-transform active:scale-95 p-2 rounded-xl border ${data.mood === i + 1 ? "bg-green-600/20 border-green-500 shadow-lg scale-110" : "border-transparent opacity-50 grayscale hover:grayscale-0"}`}
               >
                 {emoji}
               </button>
            ))}
         </div>
      </section>

      {/* Energy Section */}
      <section className="bg-[#161b22] p-5 rounded-2xl border border-[#30363d] space-y-4">
         <h3 className="text-sm font-bold text-gray-300">مستوى الطاقة ⚡</h3>
         <input 
           type="range" min="1" max="5" 
           value={data.energy} 
           onChange={(e) => { update("energy", Number(e.target.value)); save({ ...data, energy: Number(e.target.value) }); }}
           className="w-full h-2 bg-[#0d1117] rounded-lg appearance-none cursor-pointer accent-[#238636]"
         />
         <div className="flex justify-between text-xs text-gray-500 font-bold px-1">
            <span>منخفض</span>
            <span>طبيعي</span>
            <span>نشيط جداً</span>
         </div>
      </section>

      {/* Water & Text */}
      <section className="space-y-4">
         <div className="bg-[#161b22] p-5 rounded-2xl border border-[#30363d] flex justify-between items-center group">
            <div>
               <h3 className="font-bold mb-1 group-hover:text-cyan-400 transition-colors">شرب الماء 💧</h3>
               <p className="text-xs text-gray-500">{data.water_cups} من 8 أكواب</p>
            </div>
            <button 
              onClick={() => { update("water_cups", data.water_cups + 1); save({ ...data, water_cups: data.water_cups + 1 }); }}
              className="h-12 w-12 bg-cyan-900/30 border border-cyan-500/50 rounded-xl flex items-center justify-center text-2xl font-bold hover:bg-cyan-600 hover:text-white transition-all shadow-cyan-900/20 shadow-lg active:scale-90"
            >
               +
            </button>
         </div>

         <div className="space-y-2">
            <label className="text-gray-400 text-sm font-bold pr-1">هل توجد أي أعراض؟ 🩸</label>
            <input 
              value={data.symptoms} 
              onChange={(e) => update("symptoms", e.target.value)} 
              onBlur={() => save()}
              placeholder="مثلاً: دوار، تعب..." 
              className="w-full bg-[#161b22] border border-[#30363d] p-4 rounded-xl focus:ring-2 focus:ring-[#238636] outline-none" 
            />
         </div>

         <div className="space-y-2">
            <label className="text-gray-400 text-sm font-bold pr-1">ملاحظات عامة ✍️</label>
            <textarea 
              value={data.notes} 
              onChange={(e) => update("notes", e.target.value)} 
              onBlur={() => save()}
              rows={4} 
              placeholder="اكتب ما يدور في ذهنك..." 
              className="w-full bg-[#161b22] border border-[#30363d] p-4 rounded-xl focus:ring-2 focus:ring-[#238636] outline-none resize-none"
            />
         </div>
      </section>

      <button onClick={() => save()} className="w-full bg-[#238636] hover:bg-green-600 font-bold py-4 rounded-2xl shadow-xl transition-all active:scale-95 text-lg">
         حفظ التعديلات ✓
      </button>

    </div>
  );
}
