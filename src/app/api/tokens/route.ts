import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = Math.min(Number(searchParams.get("limit") || 50), 100);
    const chain = searchParams.get("chain") || "solana";

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      return NextResponse.json({
        data: [],
        meta: {
          message: "Supabase not configured.",
        },
      });
    }

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("tokens")
      .select(
        `
        *,
        token_market_snapshots (
          price_usd,
          market_cap,
          liquidity_usd,
          volume_24h,
          change_24h,
          txns_24h,
          source,
          captured_at
        )
      `
      )
      .eq("chain", chain)
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) {
      console.error("[api/tokens]", error);
      return NextResponse.json(
        { error: "Failed to fetch tokens", details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ data: data ?? [], meta: { limit, chain } });
  } catch (err) {
    console.error("[api/tokens] unexpected", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
