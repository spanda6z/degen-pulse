"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const NARRATIVES = [
  {
    name: "Solana Meme Coins",
    strength: "High",
    description: "Elevated launch and graduation activity on Pump.fun and Raydium.",
    related: ["SOL", "Pump.fun"],
    color: "accent",
  },
  {
    name: "AI Tokens",
    strength: "Medium",
    description: "Continued interest in AI agent and infrastructure narratives.",
    related: ["AI"],
    color: "purple",
  },
  {
    name: "DePIN",
    strength: "Medium",
    description: "Physical infrastructure networks seeing steady builder activity.",
    related: ["DePIN"],
    color: "secondary",
  },
  {
    name: "DeFi",
    strength: "Steady",
    description: "Liquidity and volume concentrated on major Solana DEXes.",
    related: ["DeFi", "Raydium"],
    color: "secondary",
  },
  {
    name: "Political Memes",
    strength: "Volatile",
    description: "Narrative-driven tokens reacting to political news cycles.",
    related: ["Meme"],
    color: "outline",
  },
];

export function TrendingNarratives() {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-semibold uppercase tracking-wide">
            Trending Narratives
          </CardTitle>
          <span className="text-[10px] text-muted">Observable signals</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {NARRATIVES.map((n) => (
          <div
            key={n.name}
            className="flex items-start gap-3 rounded-md border border-border/60 bg-secondary/40 p-3 hover:border-border transition-colors"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-sm font-medium text-primary-text">{n.name}</p>
                <Badge
                  variant={
                    n.strength === "High"
                      ? "positive"
                      : n.strength === "Volatile"
                      ? "negative"
                      : "secondary"
                  }
                  className="text-[10px]"
                >
                  {n.strength}
                </Badge>
              </div>
              <p className="text-xs text-muted leading-relaxed">{n.description}</p>
              <div className="flex gap-1.5 mt-2 flex-wrap">
                {n.related.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] text-muted bg-card border border-border px-1.5 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
        <p className="text-[10px] text-muted pt-1">
          Narratives are derived from observable on-chain and market activity, not speculative claims.
        </p>
      </CardContent>
    </Card>
  );
}
