"use client";

import { useEffect, useState } from "react";
import { USER } from "@/lib/config";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const dataMock = [
  { date: "1 Mar", weight: 95 },
  { date: "8 Mar", weight: 93 },
  { date: "15 Mar", weight: 91.5 },
  { date: "22 Mar", weight: 90 },
  { date: "Today", weight: 89.2 },
];

export default function WeightPage() {
  return (
    <div className="p-4 space-y-6">
      <header>
        <h1 className="text-2xl font-bold flex items-center gap-2">
           ⚖️ تتبع الوزن
        </h1>
        <p className="text-gray-400 text-sm">هدف الوزن: {USER.weightGoal} كجم</p>
      </header>

      {/* Goal Summary */}
      <section className="bg-[#161b22] p-5 rounded-xl shadow-md border border-[#30363d] flex justify-between items-center">
         <div className="text-center">
            <span className="block text-gray-400 text-xs mb-1">بداية</span>
            <span className="font-mono text-xl">{USER.weightStart}</span>
         </div>
         <div className="text-center">
             <span className="block text-[#238636] text-xs font-bold mb-1">الآن</span>
             <span className="font-mono text-3xl font-bold text-[#238636]">89.2</span>
         </div>
         <div className="text-center">
            <span className="block text-gray-400 text-xs mb-1">الهدف</span>
            <span className="font-mono text-xl">{USER.weightGoal}</span>
         </div>
      </section>

      {/* Chart */}
      <section className="bg-[#161b22] p-4 rounded-xl shadow-md border border-[#30363d] h-64">
        <h2 className="font-bold mb-4 text-sm text-gray-300">منحنى النزول</h2>
        <ResponsiveContainer width="100%" height="85%">
          <LineChart data={dataMock}>
            <XAxis dataKey="date" stroke="#8884d8" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis domain={['auto', 'auto']} stroke="#8884d8" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ backgroundColor: "#161b22", borderColor: "#30363d", borderRadius: "8px" }} />
            <Line type="monotone" dataKey="weight" stroke="#238636" strokeWidth={3} dot={{ stroke: '#238636', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </section>

      <section>
        <button className="w-full bg-[#238636] hover:bg-green-600 text-white font-bold py-3 rounded-xl mb-4 text-lg shadow-lg">
           + تسجيل وزن اليوم
        </button>
      </section>
    </div>
  );
}
