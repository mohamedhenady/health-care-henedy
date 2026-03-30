import { supabaseAdmin } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get("date");
  const days = req.nextUrl.searchParams.get("days") ?? "7";

  const from = new Date();
  from.setDate(from.getDate() - parseInt(days));

  let query = supabaseAdmin
    .from("sugar_readings")
    .select("*")
    .order("date", { ascending: false })
    .order("time", { ascending: false });

  if (date) query = query.eq("date", date);
  else query = query.gte("date", from.toISOString().split("T")[0]);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { data, error } = await supabaseAdmin
    .from("sugar_readings")
    .insert(body)
    .select()
    .single();
  if (error) return NextResponse.json({ error }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
