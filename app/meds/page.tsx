"use client";

import { useEffect, useState } from "react";
import { USER } from "@/lib/config";

export default function MedicationsPage() {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMeds = async () => {
    const res = await fetch("/api/medications?days=7");
    const json = await res.json();
    setHistory(json || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchMeds();
  }, []);

  const today = new Date().toISOString().split("T")[0];
  const medsToday = history.filter(h => h.date === today);

  const morningTaken = medsToday.find(m => m.dose === "morning")?.taken;
  const eveningTaken = medsToday.find(m => m.dose === "evening")?.taken;

  const toggleMed = async (dose: string, currentStatus: boolean) => {
    const res = await fetch("/api/medications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        dose,
        taken: !currentStatus,
        date: today,
        taken_at: !currentStatus ? new Date().toISOString() : null
      })
    });
    if (res.ok) fetchMeds();
  };

  return (
    <div className="p-4 space-y-8 pb-32">
      <header>
         <h1 className="text-2xl font-bold flex items-center gap-2">
            💊 خزانة الأدوية
         </h1>
         <p className="text-gray-400 text-sm">متابعة مواعيد ومخزون الأدوية</p>
      </header>

      {/* Daily Pillbox */}
      <section className="space-y-4">
         <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">جرعات اليوم</h2>
         
         <div className="grid gap-4">
            {USER.medications.map((med) => {
               const isTaken = med.dose === "morning" ? morningTaken : eveningTaken;
               return (
                  <div 
                    key={med.dose} 
                    className={`p-5 rounded-2xl border transition-all ${isTaken ? "bg-green-900/10 border-green-500/50" : "bg-[#161b22] border-[#30363d]"}`}
                  >
                     <div className="flex justify-between items-start mb-4">
                        <div className="flex gap-3">
                           <span className="text-3xl">{med.dose === "morning" ? "🌅" : "🌙"}</span>
                           <div>
                              <h3 className="font-bold">{med.dose === "morning" ? "الجرعة الصباحية" : "الجرعة المسائية"}</h3>
                              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{med.name}</p>
                           </div>
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${isTaken ? "bg-green-500 text-white" : "bg-gray-800 text-gray-400"}`}>
                           {isTaken ? "تم الأخذ ✓" : "بانتظارك"}
                        </span>
                     </div>
                     <button 
                       onClick={() => toggleMed(med.dose, !!isTaken)}
                       className={`w-full py-3 rounded-xl font-bold transition-all active:scale-95 ${isTaken ? "bg-[#30363d] text-gray-400" : "bg-[#238636] text-white shadow-lg shadow-green-900/20"}`}
                     >
                        {isTaken ? "إلغاء التحديد" : "تحديد كمأخوذ الآن"}
                     </button>
                  </div>
               );
            })}
         </div>
      </section>

      {/* History */}
      <section className="space-y-4">
         <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">السجل الأسبوعي</h2>
         <div className="bg-[#161b22] rounded-2xl border border-[#30363d] divide-y divide-[#30363d] overflow-hidden">
            {loading ? (
               <div className="p-8 text-center text-gray-600 animate-pulse italic">مراجعة السجل...</div>
            ) : history.length === 0 ? (
               <div className="p-8 text-center text-gray-500 text-xs">لا يوجد سجل أدوية بعد</div>
            ) : (
               history.slice(0, 10).map((log, i) => (
                  <div key={i} className="p-4 flex justify-between items-center bg-[#0d1117]/30">
                     <div className="flex items-center gap-3">
                        <span className="text-xl">{log.dose === "morning" ? "🌅" : "🌙"}</span>
                        <span className="text-sm font-bold">{log.date}</span>
                     </div>
                     <span className={`text-xs font-bold ${log.taken ? "text-green-500" : "text-red-500"}`}>
                        {log.taken ? "تم الأخذ" : "لم يتم"}
                     </span>
                  </div>
               ))
            )}
         </div>
      </section>

      {/* Doctor's Note */}
      <div className="bg-blue-900/10 border border-blue-500/30 p-4 rounded-xl flex gap-3 items-start">
         <span className="text-xl">ℹ️</span>
         <p className="text-xs text-blue-200 leading-relaxed">
            يُنصح بأخذ دواء <b>Vildagliptin/Metformin</b> أثناء أو بعد الأكل مباشرة لتقليل الآثار الجانبية على المعدة.
         </p>
      </div>

    </div>
  );
}
