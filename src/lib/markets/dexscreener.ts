/**
 * DexScreener public API helpers.
 * Docs: https://docs.dexscreener.com/api/reference
 * No API key required for basic endpoints.
 */

const BASE = "https://api.dexscreener.com";

export interface DexScreenerPair {
  chainId: string;
  dexId: string;
  url: string;
  pairAddress: string;
  baseToken: { address: string; name: string; symbol: string };
  quoteToken: { address: string; name: string; symbol: string };
  priceNative: string;
  priceUsd: string;
  txns: {
    m5: { buys: number; sells: number };
    h1: { buys: number; sells: number };
    h6: { buys: number; sells: number };
    h24: { buys: number; sells: number };
  };
  volume: { h24: number; h6: number; h1: number; m5: number };
  priceChange: { m5: number; h1: number; h6: number; h24: number };
  liquidity?: { usd?: number; base?: number; quote?: number };
  fdv?: number;
  marketCap?: number;
  pairCreatedAt?: number;
}

export interface DexScreenerResponse {
  schemaVersion: string;
  pairs: DexScreenerPair[] | null;
}

async function fetchJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${BASE}${path}`, {
      next: { revalidate: 30 },
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      console.error(`[dexscreener] ${path} → ${res.status}`);
      return null;
    }
    return (await res.json()) as T;
  } catch (err) {
    console.error("[dexscreener] fetch error", err);
    return null;
  }
}

/** Search pairs by token address or symbol query */
export async function searchPairs(query: string): Promise<DexScreenerPair[]> {
  const data = await fetchJson<DexScreenerResponse>(
    `/latest/dex/search?q=${encodeURIComponent(query)}`
  );
  return data?.pairs ?? [];
}

/** Get pairs for a specific token address on a chain */
export async function getTokenPairs(
  chainId: string,
  tokenAddress: string
): Promise<DexScreenerPair[]> {
  const data = await fetchJson<{ pairs: DexScreenerPair[] | null }>(
    `/token-pairs/v1/${chainId}/${tokenAddress}`
  );
  return data?.pairs ?? [];
}

/** Get Solana token pairs by mint address */
export async function getSolanaTokenPairs(
  mint: string
): Promise<DexScreenerPair[]> {
  return getTokenPairs("solana", mint);
}

/** Trending / boosted tokens (public endpoint) */
export async function getBoostedTokens(): Promise<unknown[]> {
  const data = await fetchJson<{ pairs?: unknown[] } | unknown[]>(
    "/token-boosts/top/v1"
  );
  if (Array.isArray(data)) return data;
  return (data as { pairs?: unknown[] })?.pairs ?? [];
}
