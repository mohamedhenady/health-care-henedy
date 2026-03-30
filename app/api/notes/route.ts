import { supabaseAdmin } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get("date");
  if (!date) return NextResponse.json({ error: "Date required" }, { status: 400 });

  const { data, error } = await supabaseAdmin
    .from("daily_notes")
    .select("*")
    .eq("date", date)
    .maybeSingle();

  if (error) return NextResponse.json({ error }, { status: 500 });
  return NextResponse.json(data || {});
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  body.updated_at = new Date().toISOString();
  
  const { data, error } = await supabaseAdmin
    .from("daily_notes")
    .upsert(body, { onConflict: "date" })
    .select()
    .single();
    
  if (error) return NextResponse.json({ error }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
