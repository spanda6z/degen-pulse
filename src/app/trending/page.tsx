export default function TrendingPage() {
  return (
    <div className="mx-auto max-w-[1600px] px-4 lg:px-6 py-8">
      <h1 className="text-xl font-bold text-primary-text mb-2">Trending</h1>
      <p className="text-sm text-muted mb-6">
        Highest momentum tokens across Solana and major markets.
      </p>
      <div className="rounded-lg border border-dashed border-border bg-card/50 p-12 text-center">
        <p className="text-muted text-sm">Full trending table coming with live market data (Milestone 3).</p>
      </div>
    </div>
  );
}
