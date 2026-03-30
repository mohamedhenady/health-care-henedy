"use client";

import { useEffect, useState } from "react";
import { USER } from "@/lib/config";
import QuickLogModal from "@/components/dashboard/QuickLogModal";

const MEAL_EMOJI: Record<string, string> = {
  breakfast: "🍳",
  lunch: "🍽️",
  dinner: "🌙",
  snack: "🍎",
  other: "🍴"
};

const MEAL_AR: Record<string, string> = {
  breakfast: "إفطار",
  lunch: "غداء",
  dinner: "عشاء",
  snack: "سناك",
  other: "أخرى"
};

export default function NutritionPage() {
  const [data, setData] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const fetchMeals = async () => {
    try {
      const today = new Date().toISOString().split("T")[0];
      const res = await fetch(`/api/meals?date=${today}`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  return (
    <div className="p-4 space-y-6">
      <header>
        <h1 className="text-2xl font-bold flex items-center gap-2">
           🍎 سجل التغذية
        </h1>
        <p className="text-gray-400 text-sm">تابع سعراتك وماكروز اليوم</p>
      </header>
      
      {/* Target Progress Summary */}
      <section className="bg-[#161b22] p-5 rounded-2xl shadow-xl border border-[#30363d]">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col items-center justify-center border-l border-[#30363d]">
             <span className="text-gray-400 text-[10px] uppercase font-bold mb-1">المستهلك</span>
             <span className="font-bold text-4xl text-[#238636] leading-none mb-1">{data?.summary?.calories || 0}</span>
             <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Kcal</span>
             <span className="text-[10px] text-gray-400 mt-2">من {USER.targetCalories} مسموح</span>
          </div>
          <div className="flex flex-col justify-center space-y-2 text-xs font-mono">
            <div className="space-y-1">
              <div className="flex justify-between"><span>بروتين:</span> <span className="text-blue-500 font-bold">{data?.summary?.protein || 0} / {USER.targetProtein}g</span></div>
              <div className="h-1 w-full bg-[#0d1117] rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: `${Math.min(((data?.summary?.protein || 0) / USER.targetProtein) * 100, 100)}%` }}></div>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between"><span>كاربو:</span> <span className="text-yellow-500 font-bold">{data?.summary?.carbs || 0} / {USER.targetCarbs}g</span></div>
              <div className="h-1 w-full bg-[#0d1117] rounded-full overflow-hidden">
                <div className="h-full bg-yellow-500 transition-all duration-500" style={{ width: `${Math.min(((data?.summary?.carbs || 0) / USER.targetCarbs) * 100, 100)}%` }}></div>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between"><span>دهون:</span> <span className="text-red-500 font-bold">{data?.summary?.fat || 0} / {USER.targetFat}g</span></div>
              <div className="h-1 w-full bg-[#0d1117] rounded-full overflow-hidden">
                <div className="h-full bg-red-500 transition-all duration-500" style={{ width: `${Math.min(((data?.summary?.fat || 0) / USER.targetFat) * 100, 100)}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Log Activity */}
      <section>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="w-full bg-[#238636] hover:bg-green-600 text-white font-bold py-4 rounded-2xl mb-4 text-lg shadow-xl shadow-green-900/10 active:scale-95 transition-all"
        >
           + تسجيل وجبة جديدة
        </button>
      </section>

      {/* Meal List */}
      <section className="space-y-4">
         <h2 className="font-bold text-gray-300 text-sm flex items-center gap-2">
            وجبات اليوم <span className="h-1 w-1 bg-[#238636] rounded-full"></span>
         </h2>
         {!data?.meals?.length ? (
           <div className="p-8 text-center text-gray-500 text-sm italic border-2 border-dashed border-[#161b22] rounded-2xl">
              لا توجد وجبات مسجلة اليوم بعد..
           </div>
         ) : (
           <div className="space-y-3">
             {data.meals.map((meal: any) => (
              <div key={meal.id} className="bg-[#161b22] border border-[#30363d] rounded-2xl p-4 flex justify-between items-center group transition-all hover:border-[#238636]/50">
                 <div className="flex gap-4 items-center">
                    <div className="h-12 w-12 bg-[#0d1117] rounded-xl flex items-center justify-center text-2xl shadow-inner border border-[#30363d]">
                       {MEAL_EMOJI[meal.type] || "🍴"}
                    </div>
                    <div>
                       <h3 className="font-bold">{meal.name}</h3>
                       <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{MEAL_AR[meal.type]} • {meal.time}</p>
                    </div>
                 </div>
                 <div className="text-right">
                    <span className="font-bold text-[#238636] text-lg">{meal.calories}</span>
                    <span className="text-[10px] text-gray-500 font-bold block -mt-1 uppercase">kcal</span>
                 </div>
              </div>
             ))}
           </div>
         )}
      </section>

      <QuickLogModal 
        type="meal" 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchMeals} 
      />

    </div>
  );
}

