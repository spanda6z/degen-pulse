export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 lg:px-6 py-12">
      <h1 className="text-2xl font-bold text-primary-text mb-4">About DEGEN PULSE</h1>
      <p className="text-muted leading-relaxed mb-6">
        DEGEN PULSE is a real-time crypto intelligence platform built for Solana traders,
        meme coin participants, developers, and Web3 enthusiasts who need to understand
        what is happening in the market — fast.
      </p>
      <p className="text-muted leading-relaxed mb-6">
        We combine breaking news, Pump.fun monitoring, Raydium intelligence, whale activity,
        and AI-generated summaries into a single professional terminal experience.
      </p>
      <p className="text-sm text-accent font-medium">
        The pulse of crypto never sleeps.
      </p>
      <div className="mt-10 pt-6 border-t border-border text-xs text-muted">
        <p>This is an early build. Live data integrations require API credentials and will be added progressively across milestones.</p>
      </div>
    </div>
  );
}
