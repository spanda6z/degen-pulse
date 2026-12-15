"use client";

import Link from "next/link";
import { TrendingUp, TrendingDown, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn, formatPrice, formatPercent, formatCompact } from "@/lib/utils";

// DEMO data — clearly labeled. Live data via DexScreener / Birdeye later.
const DEMO_TOKENS = [
  {
    address: "So11111111111111111111111111111111111111112",
    name: "Solana",
    symbol: "SOL",
    price: 218.67,
    marketCap: 105200000000,
    liquidity: 890000000,
    volume24h: 4200000000,
    change24h: 5.12,
    txns: 184200,
  },
  {
    address: "demo-token-1",
    name: "Demo Meme A",
    symbol: "DEMOA",
    price: 0.000342,
    marketCap: 3420000,
    liquidity: 210000,
    volume24h: 890000,
    change24h: 48.3,
    txns: 12400,
  },
  {
    address: "demo-token-2",
    name: "Demo Meme B",
    symbol: "DEMOB",
    price: 0.00187,
    marketCap: 1870000,
    liquidity: 145000,
    volume24h: 620000,
    change24h: -12.4,
    txns: 8900,
  },
  {
    address: "demo-token-3",
    name: "Demo Utility",
    symbol: "UTIL",
    price: 1.24,
    marketCap: 12400000,
    liquidity: 980000,
    volume24h: 2100000,
    change24h: 8.7,
    txns: 5600,
  },
  {
    address: "demo-token-4",
    name: "Demo AI Token",
    symbol: "AIX",
    price: 0.087,
    marketCap: 8700000,
    liquidity: 420000,
    volume24h: 1450000,
    change24h: 22.1,
    txns: 7200,
  },
];

export function TrendingTokens() {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-semibold uppercase tracking-wide">
            Trending Tokens
          </CardTitle>
          <span className="text-[10px] text-muted bg-secondary px-2 py-0.5 rounded">
            DEMO DATA
          </span>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full data-table">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2.5 px-4">Token</th>
                <th className="text-right py-2.5 px-3">Price</th>
                <th className="text-right py-2.5 px-3 hidden sm:table-cell">Mkt Cap</th>
                <th className="text-right py-2.5 px-3 hidden md:table-cell">Liquidity</th>
                <th className="text-right py-2.5 px-3 hidden lg:table-cell">Vol 24h</th>
                <th className="text-right py-2.5 px-3">24h %</th>
                <th className="text-right py-2.5 px-4 hidden xl:table-cell">Txns</th>
              </tr>
            </thead>
            <tbody>
              {DEMO_TOKENS.map((token) => {
                const isPositive = token.change24h >= 0;
                return (
                  <tr
                    key={token.address}
                    className="border-b border-border/50 hover:bg-secondary/50 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <Link
                        href={`/tokens/${token.address}`}
                        className="flex items-center gap-2.5 group"
                      >
                        <div className="h-7 w-7 rounded-full bg-secondary border border-border flex items-center justify-center text-[10px] font-bold text-accent">
                          {token.symbol.slice(0, 2)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-primary-text group-hover:text-accent transition-colors">
                            {token.symbol}
                          </p>
                          <p className="text-[11px] text-muted">{token.name}</p>
                        </div>
                      </Link>
                    </td>
                    <td className="py-3 px-3 text-right text-sm tabular-nums text-primary-text">
                      {formatPrice(token.price)}
                    </td>
                    <td className="py-3 px-3 text-right text-sm tabular-nums text-muted hidden sm:table-cell">
                      {formatCompact(token.marketCap)}
                    </td>
                    <td className="py-3 px-3 text-right text-sm tabular-nums text-muted hidden md:table-cell">
                      {formatCompact(token.liquidity)}
                    </td>
                    <td className="py-3 px-3 text-right text-sm tabular-nums text-muted hidden lg:table-cell">
                      {formatCompact(token.volume24h)}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <span
                        className={cn(
                          "inline-flex items-center gap-0.5 text-xs font-medium tabular-nums",
                          isPositive ? "text-positive" : "text-negative"
                        )}
                      >
                        {isPositive ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        {formatPercent(token.change24h)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-sm tabular-nums text-muted hidden xl:table-cell">
                      {token.txns.toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-border flex justify-between items-center">
          <p className="text-[10px] text-muted">
            Metrics are demo placeholders. Live feeds require API credentials.
          </p>
          <Link
            href="/trending"
            className="text-xs text-accent hover:underline font-medium flex items-center gap-1"
          >
            Full table <ExternalLink className="h-3 w-3" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
