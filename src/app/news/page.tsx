export default function NewsPage() {
  return (
    <div className="mx-auto max-w-[1600px] px-4 lg:px-6 py-8">
      <h1 className="text-xl font-bold text-primary-text mb-2">Breaking News</h1>
      <p className="text-sm text-muted mb-6">
        AI-powered crypto news intelligence. Full feed coming in Milestone 5.
      </p>
      <div className="rounded-lg border border-dashed border-border bg-card/50 p-12 text-center">
        <p className="text-muted text-sm">News ingestion pipeline not yet connected.</p>
        <p className="text-xs text-muted mt-2">See homepage for demo stories.</p>
      </div>
    </div>
  );
}
