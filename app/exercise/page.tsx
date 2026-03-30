"use client";

import { useEffect, useState } from "react";
import { USER } from "@/lib/config";
import Link from "next/link";

export default function ExercisePage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchExercise() {
      try {
        const today = new Date().toISOString().split("T")[0];
        const res = await fetch(`/api/exercise?date=${today}`);
        const json = await res.json();
        setData(json || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchExercise();
  }, []);

  const totalSteps = data.reduce((acc, curr) => acc + (curr.steps || 0), 0);
  const totalMins = data.reduce((acc, curr) => acc + (curr.duration_min || 0), 0);

  return (
    <div className="p-4 space-y-6">
      <header>
        <h1 className="text-2xl font-bold flex items-center gap-2">
           🏃 النشاط البدني
        </h1>
        <p className="text-gray-400 text-sm">هدفك اليومي: {USER.targetSteps} خطوة / 30 دقيقة تمرين</p>
      </header>

      <section className="bg-[#161b22] p-6 rounded-2xl shadow-xl border border-[#30363d] grid grid-cols-2 gap-4 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 opacity-5 blur-3xl"></div>
         <div className="text-center border-l border-[#30363d] z-10">
            <span className="block text-gray-400 text-[10px] uppercase font-bold mb-2">خطوات اليوم</span>
            <div className="relative inline-flex items-center justify-center rounded-full border-4 border-[#238636] h-20 w-20 bg-[#0d1117] shadow-inner">
                <span className="font-bold font-mono text-lg">{totalSteps.toLocaleString()}</span>
            </div>
         </div>
         <div className="text-center flex flex-col justify-center z-10">
             <span className="block text-gray-400 text-[10px] uppercase font-bold mb-1">وقت التمرين</span>
             <span className="font-bold text-4xl font-mono text-blue-400 drop-shadow-[0_0_10px_rgba(59,130,246,0.3)]">{totalMins}<span className="text-xs text-gray-500 ml-1">د</span></span>
         </div>
      </section>

      <section className="space-y-4 pt-4">
         <h2 className="font-bold text-gray-300 text-sm flex items-center gap-2">
            مؤقتات التمارين <span className="h-1 w-1 bg-blue-500 rounded-full"></span>
         </h2>
         <Link href="/timer" className="block bg-[#161b22] hover:bg-[#1a2129] border border-[#30363d] hover:border-blue-500/50 rounded-2xl p-4 transition-all group active:scale-95 shadow-lg">
            <div className="flex gap-4 items-center">
               <div className="h-12 w-12 rounded-xl bg-blue-900/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shadow-inner">
                  ⏱️
               </div>
               <div>
                  <h3 className="font-bold text-blue-400">تدريب متقطع (Interval)</h3>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">مخصّص للـ HIIT وتمارين مقاومة</p>
               </div>
            </div>
         </Link>

         <Link href="/timer" className="block bg-[#161b22] hover:bg-[#1a2129] border border-[#30363d] hover:border-red-500/50 rounded-2xl p-4 transition-all group active:scale-95 shadow-lg">
            <div className="flex gap-4 items-center">
               <div className="h-12 w-12 rounded-xl bg-red-900/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shadow-inner">
                  🔥
               </div>
               <div>
                  <h3 className="font-bold text-red-400">تاباتا (Tabata)</h3>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">8 جولات × 20 ثانية عمل سريع</p>
               </div>
            </div>
         </Link>
      </section>

      <section className="pt-4">
        <button className="w-full bg-[#161b22] border border-[#30363d] hover:bg-[#1f262e] text-white font-bold py-4 rounded-2xl mb-4 shadow-xl flex items-center justify-center gap-2 transition-all active:scale-95">
           <span className="text-xl">👟</span> تسجيل تمرين يدوياً
        </button>
      </section>
    </div>
  );
}

