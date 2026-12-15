"use client";

import Link from "next/link";
import { ExternalLink, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn, formatRelativeTime } from "@/lib/utils";
import { useState } from "react";

const CATEGORIES = [
  "All",
  "Solana",
  "Pump.fun",
  "Raydium",
  "Bitcoin",
  "Ethereum",
  "Meme Coins",
  "DeFi",
  "Regulation",
  "Security",
];

// Clearly labeled DEMO content - AI pipeline will replace this
const DEMO_NEWS = [
  {
    id: "1",
    slug: "solana-network-upgrade-announced",
    headline: "Solana Foundation Announces Major Network Upgrade Targeting Q1 2027",
    summary:
      "The Solana Foundation outlined plans for a significant protocol upgrade focused on improving throughput and reducing latency for high-frequency trading applications.",
    whyItMatters:
      "Higher performance could attract more institutional and meme trading volume to the Solana ecosystem.",
    source: "Solana Foundation",
    publishedAt: new Date(Date.now() - 25 * 60000).toISOString(),
    category: "Solana",
    tokens: ["SOL"],
    verification: "Confirmed" as const,
    imageUrl: null,
  },
  {
    id: "2",
    slug: "pumpfun-graduation-surge",
    headline: "Pump.fun Sees Record Graduation Activity as Meme Season Heats Up",
    summary:
      "Over 180 tokens graduated from bonding curves to Raydium in the past 24 hours, marking one of the highest daily figures this quarter.",
    whyItMatters:
      "Elevated graduation rates often precede increased liquidity and secondary market volume across Solana meme coins.",
    source: "On-chain analysis",
    publishedAt: new Date(Date.now() - 55 * 60000).toISOString(),
    category: "Pump.fun",
    tokens: ["SOL"],
    verification: "Reported" as const,
    imageUrl: null,
  },
  {
    id: "3",
    slug: "raydium-liquidity-milestone",
    headline: "Raydium Crosses New Liquidity Milestone Amid Rising Solana DEX Activity",
    summary:
      "Total value locked on Raydium reached multi-month highs as traders rotate into newly launched pools and established pairs.",
    whyItMatters:
      "Strong Raydium liquidity supports tighter spreads and better execution for both meme and utility tokens.",
    source: "Raydium",
    publishedAt: new Date(Date.now() - 2.5 * 3600000).toISOString(),
    category: "Raydium",
    tokens: ["RAY", "SOL"],
    verification: "Confirmed" as const,
    imageUrl: null,
  },
  {
    id: "4",
    slug: "bitcoin-etf-inflows",
    headline: "Bitcoin Spot ETF Inflows Remain Steady Despite Short-Term Volatility",
    summary:
      "Institutional products continued to attract capital, providing a floor under BTC price action according to latest flow data.",
    whyItMatters:
      "Sustained ETF demand is a key structural driver for Bitcoin and broader risk appetite in crypto markets.",
    source: "Market reports",
    publishedAt: new Date(Date.now() - 4 * 3600000).toISOString(),
    category: "Bitcoin",
    tokens: ["BTC"],
    verification: "Reported" as const,
    imageUrl: null,
  },
];

function VerificationBadge({ status }: { status: string }) {
  const variant =
    status === "Confirmed"
      ? "positive"
      : status === "Reported"
      ? "secondary"
      : "outline";
  return <Badge variant={variant as any}>{status}</Badge>;
}

export function BreakingNews() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? DEMO_NEWS
      : DEMO_NEWS.filter((n) => n.category === activeCategory);

  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-primary-text tracking-wide uppercase">
          Breaking News
        </h2>
        <Link
          href="/news"
          className="text-xs text-accent hover:underline font-medium"
        >
          View all →
        </Link>
      </div>

      {/* Category filters */}
      <div className="flex gap-1.5 overflow-x-auto pb-3 mb-3 scrollbar-none">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "shrink-0 px-2.5 py-1 text-xs font-medium rounded-md border transition-colors",
              activeCategory === cat
                ? "bg-accent/15 border-accent/40 text-accent"
                : "bg-card border-border text-muted hover:text-primary-text hover:border-border-hover"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-3">
        {filtered.map((article) => (
          <Card
            key={article.id}
            className="bg-card border-border hover:border-border-hover transition-theme group"
          >
            <CardContent className="p-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <Badge variant="outline" className="text-[10px]">
                        {article.category}
                      </Badge>
                      <VerificationBadge status={article.verification} />
                      {article.tokens.map((t) => (
                        <Badge key={t} variant="purple" className="text-[10px]">
                          ${t}
                        </Badge>
                      ))}
                    </div>
                    <Link href={`/news/${article.slug}`}>
                      <h3 className="text-sm font-semibold text-primary-text group-hover:text-accent transition-colors leading-snug">
                        {article.headline}
                      </h3>
                    </Link>
                  </div>
                </div>

                <p className="text-xs text-muted leading-relaxed line-clamp-2">
                  {article.summary}
                </p>

                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-3 text-[11px] text-muted">
                    <span className="font-medium">{article.source}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatRelativeTime(article.publishedAt)}
                    </span>
                  </div>
                  <Link
                    href={`/news/${article.slug}`}
                    className="text-[11px] text-accent flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Read more <ExternalLink className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filtered.length === 0 && (
          <div className="rounded-lg border border-dashed border-border bg-card/50 p-8 text-center">
            <p className="text-sm text-muted">No stories in this category yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}
