"use client";

import { useEffect, useState } from "react";
import { USER } from "@/lib/config";
import QuickLogModal from "@/components/dashboard/QuickLogModal";

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);
  const [activeLog, setActiveLog] = useState<"sugar" | "meal" | "weight" | "water" | null>(null);

  const fetchSummary = async () => {
    const today = new Date().toISOString().split("T")[0];
    const res = await fetch(`/api/meals?date=${today}`);
    const json = await res.json();
    setData(json.summary || { calories: 0, protein: 0, carbs: 0, fat: 0 });
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  return (
    <div className="p-4 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">مرحباً {USER.name} 👋</h1>
          <p className="text-gray-400 text-sm">كيف حالك اليوم؟</p>
        </div>
        <div className="h-10 w-10 bg-[#238636] rounded-full flex items-center justify-center font-bold shadow-lg text-white">
          {USER.name[0]}
        </div>
      </header>
      
      {/* Target Progress Summary */}
      <section className="bg-[#161b22] px-5 py-6 rounded-3xl shadow-xl border border-[#30363d] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#238636] opacity-5 blur-[80px] -mr-10 -mt-10"></div>
        <h2 className="font-bold mb-5 flex items-center gap-2">
           📊 ملخص النشاط اليومي
        </h2>
        
        {data ? (
          <div className="flex items-center gap-8">
            <div className="relative h-28 w-28 flex-shrink-0">
               <svg className="w-full h-full -rotate-90 drop-shadow-lg">
                  <circle cx="56" cy="56" r="48" stroke="#0d1117" strokeWidth="8" fill="transparent" />
                  <circle 
                    cx="56" cy="56" r="48" 
                    stroke="#238636" strokeWidth="8" fill="transparent" 
                    strokeDasharray={301.5}
                    strokeDashoffset={301.5 * (1 - Math.min((data.calories || 0) / USER.targetCalories, 1))}
                    className="transition-all duration-1000 ease-out"
                    strokeLinecap="round"
                  />
               </svg>
               <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-bold text-2xl leading-none">{data.calories || 0}</span>
                  <span className="text-[10px] text-gray-500 font-bold uppercase">Kcal</span>
               </div>
            </div>

            <div className="flex-1 space-y-3">
              {[
                { label: "بروتين", value: data.protein || 0, target: USER.targetProtein, color: "text-blue-500", bg: "bg-blue-500/10" },
                { label: "كربوهيدرات", value: data.carbs || 0, target: USER.targetCarbs, color: "text-yellow-500", bg: "bg-yellow-500/10" },
                { label: "دهون", value: data.fat || 0, target: USER.targetFat, color: "text-red-500", bg: "bg-red-500/10" },
              ].map(macro => (
                <div key={macro.label} className="space-y-1">
                   <div className="flex justify-between text-[11px] font-bold">
                      <span className="text-gray-400">{macro.label}</span>
                      <span className={macro.color}>{macro.value} / {macro.target}g</span>
                   </div>
                   <div className="h-1.5 w-full bg-[#0d1117] rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${macro.color.replace('text-', 'bg-')} transition-all duration-700`}
                        style={{ width: `${Math.min((macro.value / macro.target) * 100, 100)}%` }}
                      ></div>
                   </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="h-28 flex items-center justify-center w-full animate-pulse text-gray-600">جار مراجعة البيانات...</div>
        )}
      </section>

      {/* Quick Actions Array - Horizontal Scroll */}
      <section>
        <h2 className="font-bold mb-3">تسجيل سريع</h2>
        <div className="flex gap-3 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide snap-x">
          <button onClick={() => setActiveLog("sugar")} className="snap-start flex-shrink-0 bg-blue-900/20 border border-blue-500/30 p-4 rounded-2xl flex gap-2 items-center flex-col min-w-[100px] active:scale-95 transition-transform hover:bg-blue-900/30">
             <span className="text-3xl filter drop-shadow">🩸</span>
             <span className="text-xs font-bold text-blue-400">سكر</span>
          </button>
          <button onClick={() => setActiveLog("meal")} className="snap-start flex-shrink-0 bg-orange-900/20 border border-orange-500/30 p-4 rounded-2xl flex gap-2 items-center flex-col min-w-[100px] active:scale-95 transition-transform hover:bg-orange-900/30">
             <span className="text-3xl filter drop-shadow">🍽️</span>
             <span className="text-xs font-bold text-orange-400">وجبة</span>
          </button>
          <button onClick={() => setActiveLog("weight")} className="snap-start flex-shrink-0 bg-purple-900/20 border border-purple-500/30 p-4 rounded-2xl flex gap-2 items-center flex-col min-w-[100px] active:scale-95 transition-transform hover:bg-purple-900/30">
             <span className="text-3xl filter drop-shadow">⚖️</span>
             <span className="text-xs font-bold text-purple-400">وزن</span>
          </button>
          <button onClick={() => setActiveLog("water")} className="snap-start flex-shrink-0 bg-cyan-900/20 border border-cyan-500/30 p-4 rounded-2xl flex gap-2 items-center flex-col min-w-[100px] active:scale-95 transition-transform hover:bg-cyan-900/30">
             <span className="text-3xl filter drop-shadow">💧</span>
             <span className="text-xs font-bold text-cyan-400">ماء</span>
          </button>
        </div>
      </section>

      {/* QuickLogModal Integration */}
      <QuickLogModal 
        type={activeLog} 
        isOpen={activeLog !== null} 
        onClose={() => setActiveLog(null)} 
        onSuccess={fetchSummary}
      />

    </div>
  );
}

