import { NextRequest, NextResponse } from "next/server";
import { querySafe } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const limit = Math.min(Number(searchParams.get("limit") || 20), 100);
    const offset = Number(searchParams.get("offset") || 0);

    if (!process.env.DATABASE_URL) {
      return NextResponse.json({
        data: [],
        meta: {
          total: 0,
          limit,
          offset,
          message:
            "DATABASE_URL not set. Link Railway Postgres or set the connection string.",
        },
      });
    }

    const params: unknown[] = [];
    let where = "WHERE is_published = true";
    if (category && category !== "all") {
      params.push(category);
      where += ` AND category_slug = $${params.length}`;
    }

    params.push(limit);
    const limitIdx = params.length;
    params.push(offset);
    const offsetIdx = params.length;

    const { rows } = await querySafe(
      `SELECT * FROM news_articles
       ${where}
       ORDER BY published_at DESC
       LIMIT $${limitIdx} OFFSET $${offsetIdx}`,
      params
    );

    const countParams = category && category !== "all" ? [category] : [];
    const countWhere =
      category && category !== "all"
        ? "WHERE is_published = true AND category_slug = $1"
        : "WHERE is_published = true";
    const countRes = await querySafe<{ count: string }>(
      `SELECT COUNT(*)::text AS count FROM news_articles ${countWhere}`,
      countParams
    );

    return NextResponse.json({
      data: rows,
      meta: {
        total: Number(countRes.rows[0]?.count ?? 0),
        limit,
        offset,
        source: "railway-postgres",
      },
    });
  } catch (err) {
    console.error("[api/news]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
