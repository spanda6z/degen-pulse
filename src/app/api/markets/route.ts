import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      return NextResponse.json({
        data: null,
        meta: {
          message: "Supabase not configured. Market snapshots unavailable.",
        },
      });
    }

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("market_snapshots")
      .select("*")
      .order("captured_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      console.error("[api/markets]", error);
      return NextResponse.json(
        { error: "Failed to fetch market data", details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      data,
      meta: {
        source: data?.source ?? null,
        captured_at: data?.captured_at ?? null,
      },
    });
  } catch (err) {
    console.error("[api/markets] unexpected", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
