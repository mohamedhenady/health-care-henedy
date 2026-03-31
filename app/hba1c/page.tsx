"use client";

import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export default function HbA1cPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [value, setValue] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const fetchHbA1c = async () => {
    const res = await fetch("/api/hba1c");
    const json = await res.json();
    setData(json || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchHbA1c();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!value) return;
    const res = await fetch("/api/hba1c", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ value: Number(value), date })
    });
    if (res.ok) {
      setValue("");
      fetchHbA1c();
    }
  };

  return (
    <div className="p-4 space-y-8 pb-32">
      <header>
         <h1 className="text-2xl font-bold flex items-center gap-2">
            🧬 السكر التراكمي (HbA1c)
         </h1>
         <p className="text-gray-400 text-sm">معدل السكر في الدم لآخر 3 أشهر</p>
      </header>

      {/* Entry Form */}
      <section className="bg-[#161b22] p-6 rounded-2xl border border-[#30363d] shadow-xl">
         <h2 className="text-sm font-bold text-gray-400 mb-4 uppercase tracking-widest">إضافة نتيجة مختبر</h2>
         <form onSubmit={handleSubmit} className="flex gap-2">
            <input 
              type="number" step="0.1" placeholder="مثلاً: 6.5" 
              value={value} onChange={e => setValue(e.target.value)}
              className="flex-1 bg-[#0d1117] border border-[#30363d] p-3 rounded-xl focus:ring-2 focus:ring-[#238636] outline-none font-mono text-lg"
            />
            <input 
              type="date" value={date} onChange={e => setDate(e.target.value)}
              className="bg-[#0d1117] border border-[#30363d] p-3 rounded-xl focus:ring-2 focus:ring-[#238636] outline-none text-xs"
            />
            <button type="submit" className="bg-[#238636] px-6 rounded-xl font-bold active:scale-95 transition-all shadow-lg hover:bg-green-600">
               حفظ
            </button>
         </form>
      </section>

      {/* Chart */}
      <section className="bg-[#161b22] p-5 rounded-2xl border border-[#30363d] h-80 shadow-xl overflow-hidden relative">
         <div className="absolute top-0 right-0 w-32 h-32 bg-[#238636] opacity-5 blur-[80px]"></div>
         <h2 className="font-bold mb-6 text-xs text-gray-400 uppercase tracking-widest z-10 relative">منحنى التغير</h2>
         {loading ? (
             <div className="h-4/5 flex items-center justify-center animate-pulse text-gray-600 italic">مراجعة السجل الطبي...</div>
         ) : data.length > 0 ? (
           <ResponsiveContainer width="100%" height="85%">
             <LineChart data={data}>
               <CartesianGrid strokeDasharray="3 3" stroke="#21262d" vertical={false} />
               <XAxis dataKey="date" stroke="#484f58" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => v.slice(0, 7)} />
               <YAxis domain={[4, 12]} stroke="#484f58" fontSize={10} tickLine={false} axisLine={false} hide />
               <Tooltip 
                 contentStyle={{ backgroundColor: "#0d1117", borderColor: "#30363d", borderRadius: "12px", fontSize: "12px" }}
                 itemStyle={{ color: "#238636", fontWeight: "bold" }}
               />
               <Line 
                 type="monotone" 
                 dataKey="value" 
                 stroke="#238636" 
                 strokeWidth={4} 
                 dot={{ stroke: '#238636', strokeWidth: 2, r: 5, fill: "#161b22" }} 
                 activeDot={{ r: 8 }} 
               />
             </LineChart>
           </ResponsiveContainer>
         ) : (
            <div className="h-4/5 flex flex-col items-center justify-center text-gray-500 text-sm gap-4 opacity-50">
               <span className="text-5xl">📊</span>
               <p>لم يتم تسجيل نتائج تراكمي بعد..</p>
            </div>
         )}
      </section>

      {/* Guidance Table */}
      <section className="space-y-4">
         <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">مستويات الهدف</h2>
         <div className="grid gap-3">
            {[
               { level: "أقل من 5.7%", label: "طبيعي", color: "text-green-500 bg-green-900/10" },
               { level: "5.7% - 6.4%", label: "ما قبل السكري", color: "text-yellow-500 bg-yellow-900/10" },
               { level: "6.5% أو أكثر", label: "سكري", color: "text-red-500 bg-red-900/10" },
            ].map(row => (
               <div key={row.level} className={`p-4 rounded-xl border border-[#30363d] flex justify-between items-center ${row.color}`}>
                  <span className="font-bold">{row.level}</span>
                  <span className="text-xs font-bold uppercase">{row.label}</span>
               </div>
            ))}
         </div>
      </section>

    </div>
  );
}
