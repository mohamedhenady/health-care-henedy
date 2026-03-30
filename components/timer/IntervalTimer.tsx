"use client";

import { useState, useEffect, useRef } from "react";

interface TimerProps {
  type: "interval" | "tabata";
  workSec: number;
  restSec: number;
  totalRounds: number;
  onComplete: (rounds: number) => void;
}

export default function IntervalTimer({ type, workSec, restSec, totalRounds, onComplete }: TimerProps) {
  const [round, setRound] = useState(1);
  const [mode, setMode] = useState<"work" | "rest">("work");
  const [timeLeft, setTimeLeft] = useState(workSec);
  const [isPaused, setIsPaused] = useState(true);
  
  const audioContextRef = useRef<AudioContext | null>(null);

  const playBeep = (freq: number = 440, duration: number = 0.1) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioContextRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + duration);
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (!isPaused && timeLeft > 0) {
      timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
        if (timeLeft <= 3 && timeLeft > 0) playBeep(330, 0.05); // Warning beeps
      }, 1000);
    } else if (!isPaused && timeLeft === 0) {
      if (mode === "work") {
        playBeep(880, 0.3); // High beep for rest start
        setMode("rest");
        setTimeLeft(restSec);
      } else {
        if (round < totalRounds) {
          playBeep(440, 0.3); // Low beep for round start
          setRound(round + 1);
          setMode("work");
          setTimeLeft(workSec);
        } else {
          setIsPaused(true);
          onComplete(round);
        }
      }
    }
    return () => clearTimeout(timer);
  }, [isPaused, timeLeft, mode, round]);

  const progress = timeLeft / (mode === "work" ? workSec : restSec);

  return (
    <div className="flex flex-col items-center justify-center space-y-8 py-10">
      <div className="text-center">
         <h3 className="text-gray-400 uppercase tracking-widest text-sm mb-1">جولة {round} من {totalRounds}</h3>
         <h2 className={`text-3xl font-extrabold ${mode === "work" ? "text-green-500" : "text-blue-500"}`}>
            {mode === "work" ? "💪 تمرّن" : "😴 ارتح"}
         </h2>
      </div>

      <div className="relative h-64 w-64 flex items-center justify-center">
         <svg className="absolute inset-0 h-full w-full -rotate-90">
            <circle cx="128" cy="128" r="120" stroke="#161b22" strokeWidth="12" fill="transparent" />
            <circle 
                cx="128" cy="128" r="120" 
                stroke={mode === "work" ? "#238636" : "#0052cc"} 
                strokeWidth="12" 
                fill="transparent" 
                strokeDasharray={754}
                strokeDashoffset={754 * (1 - progress)}
                className="transition-all duration-1000 linear"
            />
         </svg>
         <div className="text-6xl font-mono font-bold">{timeLeft}</div>
      </div>

      <div className="flex gap-4">
         <button 
           onClick={() => setIsPaused(!isPaused)} 
           className={`px-8 py-4 rounded-full font-bold text-lg shadow-xl ${isPaused ? "bg-[#238636]" : "bg-red-600"}`}
         >
            {isPaused ? "ابدأ ▶️" : "إيقاف ⏸️"}
         </button>
         <button 
           onClick={() => {
             setIsPaused(true);
             setRound(1);
             setMode("work");
             setTimeLeft(workSec);
           }}
           className="px-8 py-4 rounded-full bg-[#30363d] font-bold text-lg"
         >
            إعادة 🔄
         </button>
      </div>
    </div>
  );
}
