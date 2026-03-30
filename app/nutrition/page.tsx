"use client";

import { useEffect, useState } from "react";
import { USER } from "@/lib/config";

export default function NutritionPage() {
  const [data, setData] = useState<any>(null);
  
  useEffect(() => {
    // Mock for now, will connect to /api/meals
    setData({
      meals: [],
      summary: { calories: 350, protein: 15, carbs: 40, fat: 12 },
    });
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
      <section className="bg-[#161b22] p-5 rounded-xl shadow-md border border-[#30363d]">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col items-center justify-center">
             <span className="text-gray-400 text-sm">المستهلك</span>
             <span className="font-bold text-3xl text-[#238636]">{data?.summary?.calories || 0}</span>
             <span className="text-xs text-gray-400">من {USER.targetCalories} kcal</span>
          </div>
          <div className="flex flex-col justify-center space-y-2 text-xs font-mono">
            <div className="flex justify-between"><span>بروتين:</span> <span className="text-blue-400">{data?.summary?.protein || 0} / {USER.targetProtein}g</span></div>
            <div className="flex justify-between"><span>كربوهيدرات:</span> <span className="text-yellow-400">{data?.summary?.carbs || 0} / {USER.targetCarbs}g</span></div>
            <div className="flex justify-between"><span>دهون:</span> <span className="text-red-400">{data?.summary?.fat || 0} / {USER.targetFat}g</span></div>
          </div>
        </div>
      </section>

      {/* Log Activity */}
      <section>
        <button className="w-full bg-[#238636] hover:bg-green-600 text-white font-bold py-3 rounded-xl mb-4 text-lg shadow-lg">
           + تسجيل وجبة جديدة
        </button>
      </section>

      {/* Meal List Placeholder */}
      <section className="space-y-3">
         <h2 className="font-bold text-gray-300">وجبات اليوم</h2>
         <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-4 flex justify-between items-center">
            <div>
               <h3 className="font-bold">الإفطار 🍳</h3>
               <p className="text-xs text-gray-500">منذ ساعتين</p>
            </div>
            <div className="text-right">
               <span className="font-bold text-[#238636]">350 kcal</span>
            </div>
         </div>
      </section>

    </div>
  );
}
