import { NextResponse } from "next/server";

/**
 * GET /api/pumpfun/new
 * Placeholder for Pump.fun new launches.
 */
export async function GET() {
  return NextResponse.json({
    data: [],
    meta: {
      message:
        "Pump.fun integration not yet connected. Provide a supported data feed (e.g. PumpPortal) and set the corresponding env var.",
      required: ["PUMPPORTAL_API_KEY or equivalent"],
    },
  });
}
