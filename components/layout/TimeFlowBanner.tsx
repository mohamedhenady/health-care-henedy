"use client";

import { useEffect, useState } from "react";
import { FlowStep } from "@/lib/flow-engine";

type FlowData = {
  current: FlowStep | null;
  next: FlowStep | null;
  minutesUntilNext: number | null;
  completedToday: string[];
};

export default function TimeFlowBanner() {
  const [data, setData] = useState<FlowData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFlow() {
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
    }
    fetchFlow();
    
    // Refresh every minute
    const interval = setInterval(fetchFlow, 60000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="bg-[#161b22] border-b border-[#30363d] p-4 animate-pulse">
        <div className="h-4 bg-[#30363d] rounded w-1/2 mb-2 mx-auto"></div>
        <div className="h-8 bg-[#30363d] rounded w-3/4 mx-auto"></div>
      </div>
    );
  }

  if (!data) return null;

  if (data.current) {
    const isUrgent = data.current.urgent;
    return (
      <div
        className={`p-4 border-b border-opacity-30 ${
          isUrgent ? "bg-red-900/30 border-red-500" : "bg-[#161b22] border-[#30363d]"
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <h3 className={`font-bold flex items-center gap-2 ${isUrgent ? "text-red-400" : "text-[#238636]"}`}>
            <span>{isUrgent ? "🔴 عاجل" : "⏰ الآن"}</span>
            <span className="text-white">{data.current.title} {data.current.icon}</span>
          </h3>
        </div>
        <p className="text-sm text-gray-300 mb-4">{data.current.description}</p>
        <button className={`w-full py-2 rounded font-bold ${isUrgent ? "bg-red-600 hover:bg-red-700" : "bg-[#238636] hover:bg-green-600"}`}>
          تنفيذ
        </button>
      </div>
    );
  }

  if (data.next) {
    return (
      <div className="bg-[#161b22] border-b border-[#30363d] p-3 flex items-center justify-between text-sm">
        <span className="text-[#238636] font-medium">✅ أنت على المسار</span>
        <span className="text-gray-400">
          التالي: {data.next.icon} {data.next.title} (بعد {data.minutesUntilNext}د)
        </span>
      </div>
    );
  }

  return (
    <div className="bg-[#161b22] border-b border-[#30363d] p-3 text-center text-sm text-[#238636]">
      ✅ اكتملت جميع مهام اليوم!
    </div>
  );
}
