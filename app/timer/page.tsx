"use client";

import { useState } from "react";
import IntervalTimer from "@/components/timer/IntervalTimer";

type TimerConfig = {
  type: "interval" | "tabata" | "amrap";
  work: number;
  rest: number;
  rounds: number;
};

export default function TimerPage() {
  const [config, setConfig] = useState<TimerConfig | null>(null);

  const saveSession = async (rounds: number) => {
    if (!config) return;
    try {
      const today = new Date().toISOString().split("T")[0];
      const nowTime = new Date().toLocaleTimeString("en-GB", { hour12: false }).slice(0, 5);
      
      const payload = {
        type: config.type,
        duration_sec: config.work * rounds + config.rest * (rounds - 1),
        rounds_completed: rounds,
        date: today,
        time: nowTime
      };

      await fetch("/api/timer-sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      alert("تم حفظ الجلسة بنجاح! 🎉");
      setConfig(null);
    } catch (err) {
      console.error("Failed to save session", err);
    }
  };

  if (config) {
    return (
      <div className="p-4 bg-[var(--color-brand-bg)] min-h-screen">
        <button onClick={() => setConfig(null)} className="text-gray-400 mb-6 flex gap-2 items-center">
           ← العودة للخيارات
        </button>
        
        <IntervalTimer 
          type={config.type as any} 
          workSec={config.work} 
          restSec={config.rest} 
          totalRounds={config.rounds} 
          onComplete={saveSession}
        />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8 pb-24">
      <header>
         <h1 className="text-2xl font-bold">مؤقت التمارين ⏱️</h1>
         <p className="text-gray-400 text-sm">اختر نوع التمرين المناسب لك اليوم</p>
      </header>

      <div className="grid gap-4">
        {/* Tabata Card */}
        <button 
          onClick={() => setConfig({ type: "tabata", work: 20, rest: 10, rounds: 8 })}
          className="bg-red-900/20 border border-red-500/30 p-6 rounded-2xl text-right flex justify-between items-center group transition-all active:scale-95"
        >
          <div>
            <h3 className="font-bold text-xl text-red-500 mb-1">تاباتا 🔥</h3>
            <p className="text-sm text-gray-400">20ث تمرين / 10ث راحة (8 جولات)</p>
          </div>
          <span className="text-4xl">💪</span>
        </button>

        {/* HIIT Interval Card */}
        <button 
          onClick={() => setConfig({ type: "interval", work: 45, rest: 15, rounds: 10 })}
          className="bg-blue-900/20 border border-blue-500/30 p-6 rounded-2xl text-right flex justify-between items-center group transition-all active:scale-95"
        >
          <div>
            <h3 className="font-bold text-xl text-blue-500 mb-1">تدريب مكثف 👟</h3>
            <p className="text-sm text-gray-400">45ث تمرين / 15ث راحة (10 جولات)</p>
          </div>
          <span className="text-4xl">⚡</span>
        </button>

         {/* Plank Mode */}
         <button 
          onClick={() => setConfig({ type: "amrap", work: 60, rest: 0, rounds: 3 })}
          className="bg-[#238636]/10 border border-[#238636]/30 p-6 rounded-2xl text-right flex justify-between items-center group transition-all active:scale-95"
        >
          <div>
            <h3 className="font-bold text-xl text-[#238636] mb-1">بلانك 🧘</h3>
            <p className="text-sm text-gray-400">60ث ثبات (3 جولات)</p>
          </div>
          <span className="text-4xl">🏆</span>
        </button>
      </div>

    </div>
  );
}
