"use client";

import { useEffect, useState } from "react";
import { USER } from "@/lib/config";
import QuickLogModal from "@/components/dashboard/QuickLogModal";
import { getSugarStatus } from "@/lib/sugar-utils";
import Link from "next/link";
import WaterTracker from "@/components/dashboard/WaterTracker";

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [lastSugar, setLastSugar] = useState<any>(null);
  const [waterCups, setWaterCups] = useState(0);
  const [activeLog, setActiveLog] = useState<"sugar" | "meal" | "weight" | "water" | null>(null);

  const fetchData = async () => {
    const today = new Date().toISOString().split("T")[0];
    try {
      const [mealRes, sugarRes, notesRes, profileRes] = await Promise.all([
        fetch(`/api/meals?date=${today}`),
        fetch(`/api/sugar?days=1`),
        fetch(`/api/notes?date=${today}`),
        fetch(`/api/settings`)
      ]);
      
      const mealJson = await mealRes.json();
      const sugarJson = await sugarRes.json();
      const notesJson = await notesRes.json();
      const profileJson = await profileRes.json();
      
      setData(mealJson.summary || { calories: 0, protein: 0, carbs: 0, fat: 0 });
      if (sugarJson.length > 0) setLastSugar(sugarJson[0]);
      setWaterCups(notesJson.water_cups || 0);
      setProfile(profileJson);
    } catch (err) {
      console.error(err);
    }
  };

  const updateWater = async (count: number) => {
    const today = new Date().toISOString().split("T")[0];
    await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date: today, water_cups: count })
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const sugarStatus = lastSugar ? getSugarStatus(lastSugar.value, lastSugar.type) : null;

  return (
    <div className="p-4 space-y-6">
      <header className="flex items-center justify-between bg-[#161b22] px-5 py-4 rounded-3xl border border-[#30363d] shadow-lg">
        <div className="flex items-center gap-4">
           <div className="h-12 w-12 bg-[#238636] rounded-2xl flex items-center justify-center font-black text-xl shadow-lg border border-[#30363d] text-white">
             {profile?.name ? profile.name[0] : USER.name[0]}
           </div>
           <div>
             <h1 className="text-lg font-bold">مرحباً {profile?.name || USER.name} 👋</h1>
             <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider">كيف حالك اليوم؟</p>
           </div>
        </div>
        <Link href="/settings" className="h-10 w-10 bg-[#0d1117] rounded-xl flex items-center justify-center text-xl hover:bg-[#238636]/20 transition-all active:scale-90 border border-[#30363d]">
           ⚙️
        </Link>
      </header>

      {/* Sugar Quick Status Badge */}
      {lastSugar && (
        <Link 
          href="/sugar" 
          className={`p-4 rounded-3xl border border-current flex items-center justify-between group active:scale-[0.98] transition-all shadow-lg ${sugarStatus?.color} animate-in slide-in-from-top duration-700`}
        >
           <div className="flex items-center gap-4">
              <div className="bg-white/10 p-2 rounded-xl group-hover:scale-110 transition-transform">
                 <span className="text-3xl filter drop-shadow">🩸</span>
              </div>
              <div>
                 <p className="text-[10px] font-extrabold uppercase opacity-60 tracking-widest mb-0.5">آخر تحليل سكر</p>
                 <p className="font-mono text-2xl font-black">{lastSugar.value} <span className="text-[10px] opacity-70">mg/dL</span></p>
              </div>
           </div>
           <div className="text-right">
              <span className="text-[10px] font-black px-3 py-1.5 bg-black/10 rounded-full border border-current mb-2 block whitespace-nowrap">
                 {sugarStatus?.message.split('—')[0]}
              </span>
              <p className="text-[10px] opacity-40 font-bold">التفاصيل ←</p>
           </div>
        </Link>
      )}
      
      {/* Target Progress Summary */}
      <section className="bg-[#161b22] px-5 py-6 rounded-3xl shadow-xl border border-[#30363d] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#238636] opacity-5 blur-[80px] -mr-10 -mt-10"></div>
        <h2 className="font-bold mb-5 flex items-center gap-2 text-sm text-gray-300">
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

      {/* Interactive Water Section */}
      <WaterTracker initialCups={waterCups} onUpdate={updateWater} />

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
        onSuccess={fetchData}
      />

    </div>
  );
}

