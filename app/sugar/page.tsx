"use client";

import { useEffect, useState } from "react";
import { USER } from "@/lib/config";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from "recharts";
import QuickLogModal from "@/components/dashboard/QuickLogModal";
import { getSugarStatus } from "@/lib/sugar-utils";
import Link from "next/link";

export default function SugarDashboard() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchSugar = async () => {
    try {
      const res = await fetch("/api/sugar?days=14");
      const json = await res.json();
      setData(json.reverse() || []); // Order chronologically for chart
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSugar();
  }, []);

  const latest = data.length > 0 ? data[data.length - 1] : null;
  const status = latest ? getSugarStatus(latest.value, latest.type) : null;

  const avg = data.length > 0 ? Math.round(data.reduce((s, c) => s + Number(c.value), 0) / data.length) : 0;

  const handleExport = () => {
    if (!data.length) return;
    const headers = "Date,Time,Value,Type\n";
    const csv = data.map(item => `${item.date},${item.time},${item.value},${item.type}`).join("\n");
    const blob = new Blob([headers + csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.setAttribute("href", url);
    a.setAttribute("download", `sugar_report_${new Date().toISOString().split('T')[0]}.csv`);
    a.click();
  };

  return (
    <div className="p-4 space-y-6 pb-24 text-right" dir="rtl">
      <header className="flex justify-between items-center bg-[#161b22] p-4 rounded-2xl border border-[#30363d]">
        <div>
          <h1 className="text-xl font-bold flex items-center gap-2">
             🩸 تحليل السكر
          </h1>
          <p className="text-gray-400 text-[10px]">مراقبة مستويات الغلوكوز</p>
        </div>
        <button 
          onClick={handleExport}
          className="bg-blue-600/20 text-blue-400 border border-blue-500/30 px-3 py-1.5 rounded-xl text-[10px] font-bold hover:bg-blue-600 hover:text-white transition-all shadow-lg active:scale-90"
        >
           تحميل تقرير (CSV) 📥
        </button>
      </header>

      {/* HbA1c Shortcut Card */}
      <Link href="/hba1c" className="block bg-[#161b22] border border-[#30363d] p-4 rounded-2xl flex items-center justify-between group active:scale-95 transition-all shadow-lg hover:border-[#238636]/50">
        <div className="flex items-center gap-4">
           <div className="h-12 w-12 bg-green-900/20 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">🧬</div>
           <div>
              <h3 className="font-bold text-sm">السكر التراكمي (HbA1c)</h3>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">تتبع نتائج المختبر (3 أشهر) ←</p>
           </div>
        </div>
      </Link>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 gap-4">
         <div className="bg-[#161b22] p-4 rounded-2xl border border-[#30363d] flex flex-col items-center justify-center">
            <span className="text-[10px] uppercase font-bold text-gray-500 mb-1">المتوسط (14 يوم)</span>
            <span className="text-2xl font-bold text-blue-400 font-mono">{avg}</span>
         </div>
         <div className="bg-[#161b22] p-4 rounded-2xl border border-[#30363d] flex flex-col items-center justify-center">
            <span className="text-[10px] uppercase font-bold text-gray-500 mb-1">آخر قراءة</span>
            <span className={`text-2xl font-bold font-mono ${status?.color.split(' ')[0] || 'text-white'}`}>
               {latest?.value || "--"}
            </span>
         </div>
      </div>

      {/* Main Chart */}
      <section className="bg-[#161b22] p-5 rounded-2xl shadow-xl border border-[#30363d] h-80 relative overflow-hidden">
        <h2 className="font-bold mb-6 text-xs text-gray-400 uppercase tracking-widest flex items-center gap-2">
           مخطط القياسات <span className="h-1.5 w-1.5 bg-red-500 rounded-full animate-pulse"></span>
        </h2>
        
        {loading ? (
             <div className="h-4/5 flex items-center justify-center text-gray-600 animate-pulse">مراجعة السجل...</div>
        ) : data.length > 0 ? (
          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#21262d" vertical={false} />
              <ReferenceLine y={140} label={{ position: 'right', value: 'حد الأمان', fill: '#238636', fontSize: 10 }} stroke="#238636" strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                stroke="#30363d" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false} 
                tickFormatter={(str) => str.slice(5)} 
              />
              <YAxis domain={['auto', 'auto']} stroke="#30363d" fontSize={10} tickLine={false} axisLine={false} hide />
              <Tooltip 
                contentStyle={{ backgroundColor: "#0d1117", borderColor: "#30363d", borderRadius: "12px", fontSize: "11px" }}
                itemStyle={{ color: "#f85149", fontWeight: "bold" }}
                labelStyle={{ marginBottom: "4px", color: "#8b949e" }}
                labelFormatter={(v) => `التاريخ: ${v}`}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#f85149" 
                strokeWidth={3} 
                dot={{ stroke: '#f85149', strokeWidth: 2, r: 4, fill: "#161b22" }} 
                activeDot={{ r: 6, fill: "#f85149" }} 
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-4/5 flex flex-col items-center justify-center text-gray-500 text-sm italic">لا توجد قراءات كافية للرسم البياني</div>
        )}
      </section>

      {/* Recent History Table-like list */}
      <section className="space-y-4">
         <h2 className="font-bold text-gray-300 text-sm">السجل الأخير</h2>
         <div className="space-y-2">
            {data.slice().reverse().slice(0, 5).map((log) => {
               const st = getSugarStatus(log.value, log.type);
               return (
                  <div key={log.id} className="bg-[#161b22] border border-[#30363d] p-3 rounded-xl flex items-center justify-between">
                     <div className="flex items-center gap-3">
                        <div className={`h-2 w-2 rounded-full ${st.color.split(' ')[0]}`}></div>
                        <div>
                           <p className="font-bold text-sm">{log.value} mg/dL</p>
                           <p className="text-[10px] text-gray-500 uppercase">{log.type === 'fasting' ? 'صائم' : 'بعد الأكل'} • {log.date}</p>
                        </div>
                     </div>
                     <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${st.color}`}>
                        {st.message.split('—')[0]}
                     </span>
                  </div>
               );
            })}
         </div>
      </section>

      <section>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-red-900/10 active:scale-95 transition-all text-lg"
        >
           + إضافة قراءة سكر 🩸
        </button>
      </section>

      <QuickLogModal 
        type="sugar" 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchSugar} 
      />
    </div>
  );
}
