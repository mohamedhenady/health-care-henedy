"use client";

import { useState, useEffect } from "react";

interface WaterTrackerProps {
  initialCups: number;
  onUpdate: (newCount: number) => void;
}

export default function WaterTracker({ initialCups, onUpdate }: WaterTrackerProps) {
  const [cups, setCups] = useState(initialCups);
  const target = 8;
  const percentage = Math.min((cups / target) * 100, 100);

  useEffect(() => {
    setCups(initialCups);
  }, [initialCups]);

  const addCup = () => {
    const next = cups + 1;
    setCups(next);
    onUpdate(next);
  };

  return (
    <div className="bg-[#161b22] p-6 rounded-3xl border border-[#30363d] flex items-center justify-between shadow-xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500 opacity-5 blur-[80px] -mr-10 -mt-10"></div>
      
      <div className="z-10">
         <h3 className="font-bold text-gray-300 text-sm mb-1 group-hover:text-cyan-400 transition-colors">معدل شرب الماء 💧</h3>
         <p className="font-mono text-2xl font-black text-cyan-400">{cups} <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">من {target} أكواب</span></p>
         <p className="text-[10px] text-gray-500 font-bold mt-1 uppercase tracking-tight">الهدف اليومي لترطيب الجسم</p>
      </div>

      <div className="relative flex flex-col items-center gap-3 z-10">
         {/* Animated Glass */}
         <div className="relative h-20 w-14 border-x-4 border-b-4 border-white/20 rounded-b-xl overflow-hidden shadow-inner">
            <div 
              className="absolute bottom-0 left-0 right-0 bg-cyan-500/80 transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(6,182,212,0.5)]"
              style={{ height: `${percentage}%` }}
            >
               {/* Wave effect */}
               <div className="absolute top-0 left-0 right-0 h-2 bg-white/20 animate-pulse"></div>
            </div>
         </div>
         <button 
           onClick={addCup}
           className="bg-cyan-600 hover:bg-cyan-500 text-white w-10 h-10 rounded-full font-bold shadow-lg shadow-cyan-900/40 active:scale-90 transition-all flex items-center justify-center text-xl"
         >
            +
         </button>
      </div>
    </div>
  );
}
