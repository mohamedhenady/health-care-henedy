import { supabaseAdmin } from "@/lib/supabase/server";
import { getCurrentFlowStep } from "@/lib/flow-engine";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const time = req.nextUrl.searchParams.get("time") ?? "00:00";
  const today = new Date().toISOString().split("T")[0];

  const [meals, sugar, weight, meds, notes, exercises] = await Promise.all([
    supabaseAdmin.from("meals").select("type").eq("date", today),
    supabaseAdmin.from("sugar_readings").select("type").eq("date", today),
    supabaseAdmin.from("weight_logs").select("id").eq("date", today),
    supabaseAdmin.from("medications").select("dose, taken").eq("date", today),
    supabaseAdmin.from("daily_notes").select("id").eq("date", today),
    supabaseAdmin.from("exercises").select("id").eq("date", today),
  ]);

  const completed: string[] = [];
  const mealTypes = meals.data?.map((m) => m.type) ?? [];
  if (mealTypes.includes("breakfast")) completed.push("breakfast");
  if (mealTypes.includes("snack")) completed.push("snack");
  if (mealTypes.includes("lunch")) completed.push("lunch");
  if (mealTypes.includes("dinner")) completed.push("dinner");

  const sugarTypes = sugar.data?.map((s) => s.type) ?? [];
  if (sugarTypes.includes("after_meal")) {
    // نحدد أيهم بناءً على الوقت — مبسّط هنا
    completed.push(
      "sugar_after_breakfast",
      "sugar_after_lunch",
      "sugar_after_dinner"
    );
  }

  if ((weight.data?.length ?? 0) > 0) completed.push("weight_log");
  if ((notes.data?.length ?? 0) > 0) completed.push("daily_notes");
  if ((exercises.data?.length ?? 0) > 0) completed.push("exercise");

  const morningMed = meds.data?.find((m) => m.dose === "morning");
  const eveningMed = meds.data?.find((m) => m.dose === "evening");
  if (morningMed?.taken) completed.push("medication_morning");
  if (eveningMed?.taken) completed.push("medication_evening");

  const result = getCurrentFlowStep(time, completed);
  return NextResponse.json({ ...result, completedToday: completed });
}
