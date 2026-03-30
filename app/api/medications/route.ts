import { supabaseAdmin } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get("date");
  if (!date) return NextResponse.json({ error: "Date required" }, { status: 400 });

  const { data, error } = await supabaseAdmin
    .from("medications")
    .select("dose, taken, taken_at")
    .eq("date", date);

  if (error) return NextResponse.json({ error }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  // body is likely { dose, taken, date, taken_at }
  const { data, error } = await supabaseAdmin
    .from("medications")
    .upsert(body, { onConflict: "dose,date" })
    .select()
    .single();
    
  if (error) return NextResponse.json({ error }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
