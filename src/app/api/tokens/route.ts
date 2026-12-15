import { NextRequest, NextResponse } from "next/server";
import { querySafe } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = Math.min(Number(searchParams.get("limit") || 50), 100);
    const chain = searchParams.get("chain") || "solana";

    if (!process.env.DATABASE_URL) {
      return NextResponse.json({
        data: [],
        meta: {
          limit,
          chain,
          message:
            "DATABASE_URL not set. Link Railway Postgres or set the connection string.",
        },
      });
    }

    const { rows } = await querySafe(
      `SELECT t.*,
              s.price_usd, s.market_cap, s.liquidity_usd, s.volume_24h,
              s.change_24h, s.txns_24h, s.source AS snapshot_source, s.captured_at
       FROM tokens t
       LEFT JOIN LATERAL (
         SELECT * FROM token_market_snapshots
         WHERE token_id = t.id
         ORDER BY captured_at DESC
         LIMIT 1
       ) s ON true
       WHERE t.chain = $1
       ORDER BY t.created_at DESC
       LIMIT $2`,
      [chain, limit]
    );

    return NextResponse.json({
      data: rows,
      meta: { limit, chain, source: "railway-postgres" },
    });
  } catch (err) {
    console.error("[api/tokens]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
