import { NextRequest, NextResponse } from "next/server";
import { searchPairs, normalizeDexPair } from "@/lib/markets";

/**
 * GET /api/tokens/trending
 * Returns trending Solana pairs via DexScreener public API.
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q") || "SOL";
    const limit = Math.min(Number(searchParams.get("limit") || 20), 50);

    const pairs = await searchPairs(q);

    const solana = pairs
      .filter((p) => p.chainId === "solana")
      .sort((a, b) => (b.volume?.h24 ?? 0) - (a.volume?.h24 ?? 0))
      .slice(0, limit)
      .map(normalizeDexPair);

    return NextResponse.json({
      data: solana,
      meta: {
        source: "dexscreener",
        query: q,
        count: solana.length,
        note:
          solana.length === 0
            ? "No pairs returned. DexScreener may be rate-limited or unreachable."
            : undefined,
      },
    });
  } catch (err) {
    console.error("[api/tokens/trending]", err);
    return NextResponse.json(
      { error: "Failed to fetch trending tokens" },
      { status: 500 }
    );
  }
}
