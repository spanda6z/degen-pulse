"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn, formatPrice, formatPercent } from "@/lib/utils";

// Demo data clearly labeled - will be replaced by live API integrations
const MARKET_METRICS = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    price: 104832.45,
    change24h: 2.34,
    source: "Demo",
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    price: 3891.22,
    change24h: -0.87,
    source: "Demo",
  },
  {
    symbol: "SOL",
    name: "Solana",
    price: 218.67,
    change24h: 5.12,
    source: "Demo",
  },
  {
    symbol: "MKT CAP",
    name: "Total Market Cap",
    price: 3.72e12,
    change24h: 1.45,
    isCompact: true,
    source: "Demo",
  },
  {
    symbol: "BTC.D",
    name: "Bitcoin Dominance",
    price: 56.8,
    change24h: 0.12,
    isPercent: true,
    source: "Demo",
  },
];

function MetricCard({
  symbol,
  name,
  price,
  change24h,
  isCompact,
  isPercent,
  source,
}: {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  isCompact?: boolean;
  isPercent?: boolean;
  source: string;
}) {
  const isPositive = change24h >= 0;

  return (
    <Card className="bg-card border-border hover:border-border-hover transition-theme">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <p className="text-xs font-medium text-muted uppercase tracking-wide">
              {symbol}
            </p>
            <p className="text-[11px] text-muted/70 mt-0.5">{name}</p>
          </div>
          <span className="text-[10px] text-muted/50 bg-secondary px-1.5 py-0.5 rounded">
            {source}
          </span>
        </div>
        <div className="flex items-end justify-between gap-2">
          <p className="text-lg font-semibold text-primary-text tabular-nums">
            {isPercent
              ? `${price.toFixed(1)}%`
              : isCompact
              ? `$${(price / 1e12).toFixed(2)}T`
              : formatPrice(price)}
          </p>
          <div
            className={cn(
              "flex items-center gap-0.5 text-xs font-medium tabular-nums",
              isPositive ? "text-positive" : "text-negative"
            )}
          >
            {isPositive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {formatPercent(change24h)}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function MarketOverview() {
  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-primary-text tracking-wide uppercase">
          Market Overview
        </h2>
        <span className="text-[10px] text-muted">
          Updated just now · Demo data
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {MARKET_METRICS.map((metric) => (
          <MetricCard key={metric.symbol} {...metric} />
        ))}
      </div>
    </section>
  );
}
