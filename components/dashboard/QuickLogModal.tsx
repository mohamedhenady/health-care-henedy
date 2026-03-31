"use client";

import { useState } from "react";
import { getSugarStatus } from "@/lib/sugar-utils";

type LogType = "sugar" | "meal" | "weight" | "water" | null;

interface QuickLogModalProps {
  type: LogType;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function QuickLogModal({ type, isOpen, onClose, onSuccess }: QuickLogModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewValue, setPreviewValue] = useState("");
  const [previewType, setPreviewType] = useState("after_meal");

  if (!isOpen || !type) return null;

  const sugarStatus = type === "sugar" && previewValue ? getSugarStatus(Number(previewValue), previewType) : null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data: Record<string, any> = Object.fromEntries(formData.entries());
    const today = new Date().toISOString().split("T")[0];
    const nowTime = new Date().toLocaleTimeString("en-GB", { hour12: false }).slice(0, 5);

    try {
      let endpoint = "";
      let payload = {};

      if (type === "sugar") {
        endpoint = "/api/sugar";
        payload = {
                  value: Number(data.value),
                  type: data.type,
                  date: today,
                  time: nowTime
                };
      } else if (type === "meal") {
        endpoint = "/api/meals";
        payload = {
                  name: data.name,
                  type: data.type,
                  calories: Number(data.calories),
                  protein: Number(data.protein || 0),
                  carbs: Number(data.carbs || 0),
                  fat: Number(data.fat || 0),
                  date: today,
                  time: nowTime
                };
      } else if (type === "weight") {
        endpoint = "/api/weight";
        payload = {
                  weight: Number(data.weight),
                  waist: data.waist ? Number(data.waist) : null,
                  date: today,
                  time: nowTime
                };
      } else if (type === "water") {
        // Increment water in notes
        endpoint = "/api/notes";
        // Get existing first
        const currentRes = await fetch(`/api/notes?date=${today}`);
        const currentData = await currentRes.json();
        payload = {
          date: today,
          water_cups: (Number(currentData.water_cups) || 0) + 1
        };
      }

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error("فشل الحفظ");

      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose}>
      <div 
        className="bg-[#161b22] w-full max-w-sm rounded-2xl shadow-2xl border border-[#30363d] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-[#30363d] flex justify-between items-center">
          <h2 className="text-xl font-bold">تسجيل {
            type === "sugar" ? "🩸 سكر" : 
            type === "meal" ? "🍽️ وجبة" : 
            type === "weight" ? "⚖️ وزن" : "💧 ماء"
          }</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-white">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {type === "sugar" && (
            <>
              <div>
                <label className="block text-sm text-gray-400 mb-1">القيمة (mg/dL)</label>
                <input 
                  name="value" type="number" required autoFocus 
                  value={previewValue} 
                  onChange={(e) => setPreviewValue(e.target.value)}
                  className="w-full bg-[#0d1117] border border-[#30363d] p-3 rounded-lg text-white" 
                  placeholder="مثلاً: 140" 
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <select 
                  name="type" 
                  value={previewType} 
                  onChange={(e) => setPreviewType(e.target.value)}
                  className="col-span-2 bg-[#0d1117] border border-[#30363d] p-3 rounded-lg"
                >
                  <option value="after_meal">بعد الأكل</option>
                  <option value="fasting">صائم</option>
                  <option value="before_meal">قبل الأكل</option>
                  <option value="random">عشوائي</option>
                </select>
              </div>
              {sugarStatus && (
                <div className={`p-3 rounded-xl border border-current text-sm text-center font-bold animate-in zoom-in duration-300 ${sugarStatus.color}`}>
                  {sugarStatus.message}
                </div>
              )}
            </>
          )}

          {type === "meal" && (
            <>
              <input name="name" placeholder="اسم الوجبة" required autoFocus className="w-full bg-[#0d1117] border border-[#30363d] p-3 rounded-lg" />
              <div className="grid grid-cols-2 gap-2">
                <input name="calories" type="number" placeholder="سعرات" required className="bg-[#0d1117] border border-[#30363d] p-3 rounded-lg" />
                <select name="type" className="bg-[#0d1117] border border-[#30363d] p-3 rounded-lg">
                  <option value="breakfast">إفطار</option>
                  <option value="lunch">غداء</option>
                  <option value="dinner">عشاء</option>
                  <option value="snack">سناك</option>
                </select>
              </div>
              <div className="grid grid-cols-3 gap-2">
                  <input name="protein" type="number" placeholder="بروتين" className="bg-[#0d1117] border border-[#30363d] p-2 rounded-lg text-sm" />
                  <input name="carbs" type="number" placeholder="كاربو" className="bg-[#0d1117] border border-[#30363d] p-2 rounded-lg text-sm" />
                  <input name="fat" type="number" placeholder="دهون" className="bg-[#0d1117] border border-[#30363d] p-2 rounded-lg text-sm" />
              </div>
            </>
          )}

          {type === "weight" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1 font-bold">الوزن الحالي (كجم) ⚖️</label>
                <input name="weight" type="number" step="0.1" required autoFocus className="w-full bg-[#0d1117] border border-[#30363d] p-3 rounded-xl text-center text-2xl font-bold" placeholder="90.5" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1 font-bold">قياس الخصر (سم) 📏 (اختياري)</label>
                <input name="waist" type="number" step="0.1" className="w-full bg-[#0d1117] border border-[#30363d] p-3 rounded-xl text-center text-xl font-bold text-blue-400" placeholder="102" />
              </div>
            </div>
          )}

          {type === "water" && (
            <div className="text-center py-4">
              <span className="text-5xl block mb-2">💧</span>
              <p className="text-lg">إضافة 1 كوب ماء؟</p>
              <p className="text-xs text-gray-500 mt-1">الهدف اليومي: 8 أكواب</p>
            </div>
          )}

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#238636] hover:bg-green-600 font-bold py-3 rounded-xl shadow-lg transition-all active:scale-95 disabled:opacity-50"
          >
            {loading ? "جاري الحفظ..." : "حفظ الآن ✓"}
          </button>
        </form>
      </div>
    </div>
  );
}
