"use client";

import { useEffect, useState } from "react";
import { FlowStep } from "@/lib/flow-engine";
import { useRouter } from "next/navigation";
import QuickLogModal from "@/components/dashboard/QuickLogModal";

type FlowData = {
  current: FlowStep | null;
  next: FlowStep | null;
  minutesUntilNext: number | null;
  completedToday: string[];
};

export default function TimeFlowBanner() {
  const [data, setData] = useState<FlowData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeLog, setActiveLog] = useState<any>(null);
  const router = useRouter();

  const fetchFlow = async () => {
    try {
      const now = new Date();
      const hrs = String(now.getHours()).padStart(2, "0");
      const mins = String(now.getMinutes()).padStart(2, "0");
      const res = await fetch(`/api/flow?time=${hrs}:${mins}`);
      const json = await res.json();
      setData(json);
    } catch (error) {
      console.error("Failed to fetch flow", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFlow();
    const interval = setInterval(fetchFlow, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleExecute = async () => {
    if (!data?.current) return;
    
    const type = data.current.inputType;

    if (type.startsWith("medication")) {
      // Direct save for medication
      await fetch("/api/medications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          dose: type.split("_")[1], 
          taken: true, 
          date: new Date().toISOString().split("T")[0],
          taken_at: new Date().toISOString()
        })
      });
      fetchFlow();
    } else if (type.startsWith("sugar")) {
      setActiveLog("sugar");
    } else if (type.startsWith("meal")) {
      setActiveLog("meal");
    } else if (type === "exercise") {
      router.push("/timer");
    } else if (type === "weight_log") {
      setActiveLog("weight");
    } else if (type === "daily_notes") {
      router.push("/notes");
    } else if (type === "water_reminder") {
        setActiveLog("water");
    }
  };

  if (loading) return <div className="h-14 bg-[#161b22] border-b border-[#30363d] animate-pulse"></div>;
  if (!data) return null;

  return (
    <>
      {data.current ? (
        <div className={`p-4 border-b border-opacity-30 flex items-center justify-between gap-4 ${data.current.urgent ? "bg-red-900/30 border-red-500" : "bg-[#161b22] border-[#30363d]"}`}>
          <div className="flex-1 min-w-0">
             <h3 className={`font-bold flex items-center gap-2 text-sm mb-0.5 ${data.current.urgent ? "text-red-400" : "text-[#238636]"}`}>
                <span>{data.current.urgent ? "🔴 عاجل" : "⏰ الآن"}</span>
                <span className="text-white truncate">{data.current.title} {data.current.icon}</span>
             </h3>
             <p className="text-[10px] text-gray-400 truncate tracking-tight">{data.current.description}</p>
          </div>
          <button 
            onClick={handleExecute}
            className={`px-6 py-2 rounded-xl text-sm font-bold shadow-lg active:scale-95 transition-all flex-shrink-0 ${data.current.urgent ? "bg-red-600" : "bg-[#238636]"}`}
          >
            تنفيذ
          </button>
        </div>
      ) : data.next ? (
        <div className="bg-[#161b22] border-b border-[#30363d] p-3 flex items-center justify-between text-[11px] font-bold">
          <span className="text-[#238636]">✅ أنت على المسار</span>
          <span className="text-gray-400 uppercase tracking-widest">
            التالي: {data.next.icon} {data.next.title} ({data.minutesUntilNext}د)
          </span>
        </div>
      ) : (
        <div className="bg-[#161b22] border-b border-[#30363d] p-3 text-center text-[10px] font-bold text-[#238636] uppercase tracking-[0.2em]">
          🏆 اكتملت جميع مهام اليوم
        </div>
      )}

      <QuickLogModal 
        type={activeLog} 
        isOpen={activeLog !== null} 
        onClose={() => setActiveLog(null)} 
        onSuccess={fetchFlow} 
      />
    </>
  );
}

