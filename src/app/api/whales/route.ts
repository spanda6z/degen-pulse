import { NextResponse } from "next/server";

/**
 * GET /api/whales
 * Placeholder for whale transaction monitoring.
 */
export async function GET() {
  return NextResponse.json({
    data: [],
    meta: {
      message:
        "Whale monitoring requires Helius API key (HELIUS_API_KEY) and indexing setup. Coming in Milestone 6.",
      required: ["HELIUS_API_KEY"],
    },
  });
}
