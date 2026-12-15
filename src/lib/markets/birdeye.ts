/**
 * Birdeye API helpers for Solana token analytics.
 * Requires BIRDEYE_API_KEY environment variable.
 * Docs: https://docs.birdeye.so/
 */

const BASE = "https://public-api.birdeye.so";

function headers(): HeadersInit {
  const key = process.env.BIRDEYE_API_KEY;
  return {
    Accept: "application/json",
    ...(key ? { "X-API-KEY": key } : {}),
  };
}

export interface BirdeyeTokenOverview {
  address: string;
  decimals: number;
  symbol: string;
  name: string;
  logoURI?: string;
  liquidity?: number;
  price?: number;
  priceChange24hPercent?: number;
  volume24h?: number;
  marketCap?: number;
  holder?: number;
}

async function fetchBirdeye<T>(path: string): Promise<T | null> {
  if (!process.env.BIRDEYE_API_KEY) {
    console.warn("[birdeye] BIRDEYE_API_KEY not set — skipping request");
    return null;
  }

  try {
    const res = await fetch(`${BASE}${path}`, {
      headers: headers(),
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      console.error(`[birdeye] ${path} → ${res.status}`);
      return null;
    }
    const json = await res.json();
    return (json?.data ?? json) as T;
  } catch (err) {
    console.error("[birdeye] fetch error", err);
    return null;
  }
}

/** Token overview by mint address */
export async function getTokenOverview(
  address: string
): Promise<BirdeyeTokenOverview | null> {
  return fetchBirdeye<BirdeyeTokenOverview>(
    `/defi/token_overview?address=${address}`
  );
}

/** Trending tokens on Solana */
export async function getTrendingTokens(
  limit = 20
): Promise<BirdeyeTokenOverview[]> {
  const data = await fetchBirdeye<{ tokens?: BirdeyeTokenOverview[] } | BirdeyeTokenOverview[]>(
    `/defi/token_trending?sort_by=rank&sort_type=asc&offset=0&limit=${limit}`
  );
  if (Array.isArray(data)) return data;
  return data?.tokens ?? [];
}
