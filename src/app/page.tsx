import { MarketOverview } from "@/components/dashboard/MarketOverview";
import { TrendingTokens } from "@/components/dashboard/TrendingTokens";
import { TrendingNarratives } from "@/components/dashboard/TrendingNarratives";
import { BreakingNews } from "@/components/news/BreakingNews";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[1600px] px-4 lg:px-6 py-6 space-y-8">
      {/* Hero / Status bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-border">
        <div>
          <h1 className="text-xl font-bold text-primary-text tracking-tight">
            Market Intelligence
          </h1>
          <p className="text-xs text-muted mt-0.5">
            Real-time overview of crypto markets, Solana ecosystem, and emerging narratives
          </p>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Systems operational
          </span>
        </div>
      </div>

      {/* Market Overview */}
      <MarketOverview />

      {/* Main content grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left: News (2 cols) */}
        <div className="xl:col-span-2 space-y-6">
          <BreakingNews />
        </div>

        {/* Right: Narratives */}
        <div className="space-y-6">
          <TrendingNarratives />
        </div>
      </div>

      {/* Trending Tokens full width */}
      <TrendingTokens />
    </div>
  );
}
