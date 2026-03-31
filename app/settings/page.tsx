"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  useEffect(() => {
    async function fetchSettings() {
      try {
        const res = await fetch("/api/settings");
        const json = await res.json();
        setProfile(json);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile)
      });
      if (res.ok) alert("تم حفظ الإعدادات بنجاح! 🎉");
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const update = (field: string, val: any) => {
    setProfile({ ...profile, [field]: val });
  };

  if (loading) return <div className="p-10 text-center animate-pulse">جاري تحميل الإعدادات...</div>;
  if (!profile) return <div className="p-10 text-center">خطأ في تحميل المعلومات. تأكد من أن جدول user_profile موجود.</div>;

  return (
    <div className="p-6 space-y-8 pb-32">
      <header>
         <h1 className="text-2xl font-bold flex items-center gap-2">
            ⚙️ الإعدادات الشخصية
         </h1>
         <p className="text-gray-400 text-sm">عدّل أهدافك الصحية ومعلوماتك</p>
      </header>

      <form onSubmit={handleSave} className="space-y-6">
         {/* Basic Info */}
         <section className="bg-[#161b22] p-6 rounded-2xl border border-[#30363d] space-y-4">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">المعلومات الأساسية</h3>
            <div className="grid gap-4">
               <div>
                  <label className="block text-gray-400 text-xs mb-1 font-bold">الاسم</label>
                  <input value={profile.name} onChange={e => update("name", e.target.value)} className="w-full bg-[#0d1117] border border-[#30363d] p-3 rounded-xl outline-none focus:ring-1 focus:ring-[#238636]" />
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label className="block text-gray-400 text-xs mb-1 font-bold">العمر</label>
                     <input type="number" value={profile.age} onChange={e => update("age", Number(e.target.value))} className="w-full bg-[#0d1117] border border-[#30363d] p-3 rounded-xl outline-none" />
                  </div>
                  <div>
                     <label className="block text-gray-400 text-xs mb-1 font-bold">الطول (سم)</label>
                     <input type="number" value={profile.height} onChange={e => update("height", Number(e.target.value))} className="w-full bg-[#0d1117] border border-[#30363d] p-3 rounded-xl outline-none" />
                  </div>
               </div>
            </div>
         </section>

         {/* Goals Info */}
         <section className="bg-[#161b22] p-6 rounded-2xl border border-[#30363d] space-y-4">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest text-[#238636]">الأهداف الصحية</h3>
            <div className="grid gap-4">
               <div>
                  <label className="block text-gray-400 text-xs mb-1 font-bold">الوزن المستهدف (كجم)</label>
                  <input type="number" step="0.1" value={profile.weight_goal} onChange={e => update("weight_goal", Number(e.target.value))} className="w-full bg-[#0d1117] border border-[#30363d] p-3 rounded-xl focus:ring-1 focus:ring-[#238636] outline-none" />
               </div>
               <div>
                  <label className="block text-gray-400 text-xs mb-1 font-bold">هدف السعرات اليومي</label>
                  <input type="number" value={profile.target_calories} onChange={e => update("target_calories", Number(e.target.value))} className="w-full bg-[#0d1117] border border-[#30363d] p-3 rounded-xl outline-none" />
               </div>
               <div className="grid grid-cols-3 gap-2">
                  <div>
                     <label className="block text-gray-400 text-[10px] mb-1 font-bold uppercase">بروتين (ج)</label>
                     <input type="number" value={profile.target_protein} onChange={e => update("target_protein", Number(e.target.value))} className="w-full bg-[#0d1117] border border-[#30363d] p-2 rounded-lg text-sm" />
                  </div>
                  <div>
                     <label className="block text-gray-400 text-[10px] mb-1 font-bold uppercase">كاربو (ج)</label>
                     <input type="number" value={profile.target_carbs} onChange={e => update("target_carbs", Number(e.target.value))} className="w-full bg-[#0d1117] border border-[#30363d] p-2 rounded-lg text-sm" />
                  </div>
                  <div>
                     <label className="block text-gray-400 text-[10px] mb-1 font-bold uppercase">دهون (ج)</label>
                     <input type="number" value={profile.target_fat} onChange={e => update("target_fat", Number(e.target.value))} className="w-full bg-[#0d1117] border border-[#30363d] p-2 rounded-lg text-sm" />
                  </div>
               </div>
            </div>
         </section>

         <button type="submit" disabled={saving} className="w-full bg-[#238636] hover:bg-green-600 font-bold py-4 rounded-2xl shadow-xl shadow-green-900/20 active:scale-95 transition-all">
            {saving ? "جاري الحفظ..." : "حفظ التغييرات ✓"}
         </button>
      </form>

      <div className="text-center pt-4">
         <button onClick={() => router.push("/")} className="text-gray-500 text-sm font-bold">← العودة للرئيسية</button>
      </div>
    </div>
  );
}
