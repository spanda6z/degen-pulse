export default function WhalesPage() {
  return (
    <div className="mx-auto max-w-[1600px] px-4 lg:px-6 py-8">
      <h1 className="text-xl font-bold text-primary-text mb-2">Whale Watch</h1>
      <p className="text-sm text-muted mb-6">
        Large transfers, liquidity movements, and notable on-chain activity.
      </p>
      <div className="rounded-lg border border-dashed border-border bg-card/50 p-12 text-center">
        <p className="text-muted text-sm">Whale monitoring dashboard planned for Milestone 6.</p>
        <p className="text-xs text-muted mt-2">Requires Helius or equivalent on-chain indexing.</p>
      </div>
    </div>
  );
}
