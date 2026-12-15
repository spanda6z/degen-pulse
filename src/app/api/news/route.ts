import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const limit = Math.min(Number(searchParams.get("limit") || 20), 100);
    const offset = Number(searchParams.get("offset") || 0);

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      return NextResponse.json({
        data: [],
        meta: {
          total: 0,
          limit,
          offset,
          message: "Supabase not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
        },
      });
    }

    const supabase = await createClient();

    let query = supabase
      .from("news_articles")
      .select("*", { count: "exact" })
      .eq("is_published", true)
      .order("published_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (category && category !== "all") {
      query = query.eq("category_slug", category);
    }

    const { data, error, count } = await query;

    if (error) {
      console.error("[api/news]", error);
      return NextResponse.json(
        { error: "Failed to fetch news", details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      data: data ?? [],
      meta: { total: count ?? 0, limit, offset },
    });
  } catch (err) {
    console.error("[api/news] unexpected", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
