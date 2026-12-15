import { NextResponse } from "next/server";
import { querySafe } from "@/lib/db";

export async function GET() {
  try {
    if (!process.env.DATABASE_URL) {
      return NextResponse.json({
        data: null,
        meta: {
          message:
            "DATABASE_URL not set. Link Railway Postgres or set the connection string.",
        },
      });
    }

    const { rows } = await querySafe(
      `SELECT * FROM market_snapshots
       ORDER BY captured_at DESC
       LIMIT 1`
    );

    const data = rows[0] ?? null;

    return NextResponse.json({
      data,
      meta: {
        source: data?.source ?? null,
        captured_at: data?.captured_at ?? null,
      },
    });
  } catch (err) {
    console.error("[api/markets]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
