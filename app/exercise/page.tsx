"use client";

import { USER } from "@/lib/config";
import Link from "next/link";

export default function ExercisePage() {
  return (
    <div className="p-4 space-y-6">
      <header>
        <h1 className="text-2xl font-bold flex items-center gap-2">
           🏃 النشاط البدني
        </h1>
        <p className="text-gray-400 text-sm">هدفك اليومي: {USER.targetSteps} خطوة / 30 دقيقة تمرين</p>
      </header>

      <section className="bg-[#161b22] p-5 rounded-xl shadow-md border border-[#30363d] grid grid-cols-2 gap-4">
         <div className="text-center">
            <span className="block text-gray-400 text-xs mb-2">خطوات اليوم</span>
            <div className="relative inline-flex items-center justify-center rounded-full border-4 border-[#238636] h-20 w-20">
                <span className="font-bold font-mono">3,450</span>
            </div>
         </div>
         <div className="text-center flex flex-col justify-center">
             <span className="block text-gray-400 text-xs mb-1">وقت التمرين</span>
             <span className="font-bold text-3xl font-mono text-blue-400">15<span className="text-sm text-gray-500">د</span></span>
         </div>
      </section>

      <section className="space-y-4 pt-4">
         <h2 className="font-bold text-gray-300">مؤقتات التمارين</h2>
         <Link href="/timer" className="block bg-[#161b22] hover:bg-[#1a2129] border border-blue-900/50 rounded-xl p-4 transition-colors">
            <div className="flex gap-4 items-center">
               <div className="h-12 w-12 rounded-full bg-blue-900/30 flex items-center justify-center text-2xl">
                  ⏱️
               </div>
               <div>
                  <h3 className="font-bold text-blue-400">تدريب متقطع (Interval)</h3>
                  <p className="text-xs text-gray-400">مخصّص للـ HIIT وتمارين مقاومة</p>
               </div>
            </div>
         </Link>

         <Link href="/timer" className="block bg-[#161b22] hover:bg-[#1a2129] border border-red-900/50 rounded-xl p-4 transition-colors">
            <div className="flex gap-4 items-center">
               <div className="h-12 w-12 rounded-full bg-red-900/30 flex items-center justify-center text-2xl">
                  🔥
               </div>
               <div>
                  <h3 className="font-bold text-red-400">تاباتا (Tabata)</h3>
                  <p className="text-xs text-gray-400">8 جولات × 20 ثانية عمل سريع</p>
               </div>
            </div>
         </Link>
      </section>

      <section className="pt-4">
        <button className="w-full bg-[#161b22] border border-[#30363d] hover:bg-[#1f262e] text-white font-bold py-3 rounded-xl mb-4 shadow-lg flex items-center justify-center gap-2">
           <span className="text-xl">👟</span> تسجيل تمرين يدوياً
        </button>
      </section>
    </div>
  );
}
