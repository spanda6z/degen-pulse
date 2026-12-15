import { NextResponse } from "next/server";

/**
 * GET /api/raydium/pools
 * Placeholder for Raydium pool intelligence.
 */
export async function GET() {
  return NextResponse.json({
    data: [],
    meta: {
      message:
        "Raydium pool feed not yet connected. Will use official Raydium / DexScreener data in a later milestone.",
    },
  });
}
