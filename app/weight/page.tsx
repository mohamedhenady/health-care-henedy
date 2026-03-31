"use client";

import { useEffect, useState } from "react";
import { USER } from "@/lib/config";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import QuickLogModal from "@/components/dashboard/QuickLogModal";

export default function WeightPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchWeight = async () => {
    try {
      const res = await fetch("/api/weight");
      const json = await res.json();
      setData(json || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeight();
  }, []);

  const currentWeight = data.length > 0 ? data[data.length - 1].weight : USER.weightStart;

  const handleExport = () => {
    if (!data.length) return;
    const headers = "Date,Time,Weight,Waist\n";
    const csv = data.map(item => `${item.date},${item.time},${item.weight},${item.waist || ''}`).join("\n");
    const blob = new Blob([headers + csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.setAttribute("href", url);
    a.setAttribute("download", `weight_report_${new Date().toISOString().split('T')[0]}.csv`);
    a.click();
  };

  return (
    <div className="p-4 space-y-6 pb-24 text-right" dir="rtl">
      <header className="flex justify-between items-center bg-[#161b22] p-4 rounded-2xl border border-[#30363d]">
        <div>
          <h1 className="font-bold flex items-center gap-2">
             ⚖️ ميزان الجسم
          </h1>
          <p className="text-gray-400 text-[10px]">تتبع الوزن والقياسات</p>
        </div>
        <button 
          onClick={handleExport}
          className="bg-blue-600/20 text-blue-400 border border-blue-500/30 px-3 py-1.5 rounded-xl text-[10px] font-bold hover:bg-blue-600 hover:text-white transition-all shadow-lg active:scale-90"
        >
           تحميل تقرير (CSV) 📥
        </button>
      </header>

      {/* Goal Summary */}
      <section className="bg-[#161b22] p-5 rounded-2xl shadow-xl border border-[#30363d] flex justify-between items-center relative overflow-hidden">
         <div className="absolute top-0 right-0 w-24 h-24 bg-[#238636] opacity-5 blur-3xl"></div>
         <div className="text-center z-10">
            <span className="block text-gray-400 text-[10px] uppercase font-bold mb-1">البداية</span>
            <span className="font-mono text-xl">{USER.weightStart}</span>
         </div>
         <div className="text-center z-10 scale-110">
             <span className="block text-[#238636] text-[10px] uppercase font-bold mb-1">الحالي</span>
             <span className="font-mono text-4xl font-bold text-[#238636] drop-shadow-[0_0_15px_rgba(35,134,54,0.3)]">{currentWeight}</span>
         </div>
         <div className="text-center z-10">
            <span className="block text-gray-400 text-[10px] uppercase font-bold mb-1">الهدف</span>
            <span className="font-mono text-xl">{USER.weightGoal}</span>
         </div>
      </section>

      {/* Chart */}
      <section className="bg-[#161b22] p-5 rounded-2xl shadow-xl border border-[#30363d] h-72">
        <h2 className="font-bold mb-6 text-xs text-gray-400 uppercase tracking-widest">منحنى النزول</h2>
        {loading ? (
          <div className="h-4/5 flex items-center justify-center text-gray-600 italic">مراجعة الميزان...</div>
        ) : data.length > 1 ? (
          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={data}>
              <XAxis dataKey="date" stroke="#30363d" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(str) => str.slice(5)} />
              <YAxis domain={['auto', 'auto']} stroke="#30363d" fontSize={10} tickLine={false} axisLine={false} hide />
              <Tooltip 
                contentStyle={{ backgroundColor: "#0d1117", borderColor: "#30363d", borderRadius: "12px", fontSize: "12px" }}
                itemStyle={{ color: "#238636", fontWeight: "bold" }}
              />
              <Line type="monotone" dataKey="weight" stroke="#238636" strokeWidth={4} dot={{ stroke: '#238636', strokeWidth: 2, r: 4, fill: "#161b22" }} activeDot={{ r: 6, fill: "#238636" }} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-4/5 flex flex-col items-center justify-center text-gray-500 text-sm space-y-2">
             <span className="text-3xl opacity-20">📊</span>
             <p>سجل وزنك لعدة أيام لبدء التحليل</p>
          </div>
        )}
      </section>

      <section>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="w-full bg-[#238636] hover:bg-green-600 text-white font-bold py-4 rounded-2xl mb-4 text-lg shadow-xl shadow-green-900/10 active:scale-95 transition-all"
        >
           + تسجيل وزن اليوم
        </button>
      </section>

      <QuickLogModal 
        type="weight" 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchWeight} 
      />
    </div>
  );
}

