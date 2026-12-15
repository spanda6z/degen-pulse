/**
 * Market data service layer.
 * Prefer server-side usage only — never expose private keys.
 */

export * from "./dexscreener";
export * from "./birdeye";

export interface NormalizedToken {
  address: string;
  chain: string;
  symbol: string;
  name: string;
  logoUrl?: string | null;
  priceUsd: number | null;
  marketCap: number | null;
  liquidityUsd: number | null;
  volume24h: number | null;
  change24h: number | null;
  txns24h?: number | null;
  source: string;
  pairUrl?: string | null;
}

/** Normalize a DexScreener pair into our common shape */
export function normalizeDexPair(pair: {
  chainId: string;
  url: string;
  pairAddress: string;
  baseToken: { address: string; name: string; symbol: string };
  priceUsd?: string;
  priceChange?: { h24?: number };
  volume?: { h24?: number };
  liquidity?: { usd?: number };
  marketCap?: number;
  fdv?: number;
  txns?: { h24?: { buys: number; sells: number } };
}): NormalizedToken {
  const buys = pair.txns?.h24?.buys ?? 0;
  const sells = pair.txns?.h24?.sells ?? 0;
  return {
    address: pair.baseToken.address,
    chain: pair.chainId,
    symbol: pair.baseToken.symbol,
    name: pair.baseToken.name,
    priceUsd: pair.priceUsd ? Number(pair.priceUsd) : null,
    marketCap: pair.marketCap ?? pair.fdv ?? null,
    liquidityUsd: pair.liquidity?.usd ?? null,
    volume24h: pair.volume?.h24 ?? null,
    change24h: pair.priceChange?.h24 ?? null,
    txns24h: buys + sells,
    source: "dexscreener",
    pairUrl: pair.url,
  };
}
