import { supabaseAdmin } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get("date");
  if (!date) return NextResponse.json({ error: "Date required" }, { status: 400 });

  const { data, error } = await supabaseAdmin
    .from("meals")
    .select("*")
    .eq("date", date)
    .order("time", { ascending: true });

  if (error) return NextResponse.json({ error }, { status: 500 });

  // حساب المجموع
  let sum = { calories: 0, protein: 0, carbs: 0, fat: 0 };
  data.forEach((m) => {
    sum.calories += Number(m.calories);
    sum.protein += Number(m.protein);
    sum.carbs += Number(m.carbs);
    sum.fat += Number(m.fat);
  });

  return NextResponse.json({ meals: data, summary: sum });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { data, error } = await supabaseAdmin
    .from("meals")
    .insert(body)
    .select()
    .single();
  if (error) return NextResponse.json({ error }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
