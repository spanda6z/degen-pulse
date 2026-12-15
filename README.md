# DEGEN PULSE

**The pulse of crypto never sleeps.**

Real-time crypto news and market intelligence platform for Solana traders, meme coin traders, and Web3 enthusiasts.

**No login or signup** — public read-only intelligence terminal.

## Status

**Milestone 1 — Complete (UI foundation)** ✅

- Professional dark trading-terminal design system
- Brand identity (DEGEN PULSE)
- Responsive navigation (desktop + mobile)
- Homepage dashboard with Market Overview, Breaking News, Trending Tokens, Narratives
- Stub pages for all main routes
- Component library foundation

**Milestone 2 — Database + API** ✅

- Railway Postgres schema
- API routes: `/api/news`, `/api/markets`, `/api/tokens`
- Graceful degradation when env vars are missing

**Milestone 3 — Market data scaffolding** ✅

- DexScreener public API client + normalizer
- Birdeye client (optional key)
- Live route: `GET /api/tokens/trending`
- Placeholders for Pump.fun, Raydium, Whales

## Tech Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4
- Lucide icons
- Railway Postgres (`pg`)
- DexScreener / Birdeye / Helius (as needed)

## Getting Started

```bash
npm install
cp .env.example .env.local
# set DATABASE_URL if using Postgres
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

```env
DATABASE_URL=          # Railway Postgres
BIRDEYE_API_KEY=       # optional
HELIUS_API_KEY=        # optional
OPENAI_API_KEY=        # optional (news AI)
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Design System

| Token              | Value     |
|--------------------|-----------|
| Background         | `#080B12` |
| Secondary BG       | `#101722` |
| Card BG            | `#151E2B` |
| Accent Green       | `#B8FF55` |
| Secondary Accent   | `#8B5CF6` |
| Primary Text       | `#F8FAFC` |
| Muted Text         | `#94A3B8` |
| Positive           | `#22C55E` |
| Negative           | `#EF4444` |

## Development Roadmap

1. **Milestone 1** ✅ Visual identity, navigation, homepage, layout
2. **Milestone 2** ✅ Database schema + API architecture (Railway Postgres)
3. **Milestone 3** ✅ Live market data scaffolding (DexScreener)
4. **Milestone 4** — Pump.fun + Raydium dashboards
5. **Milestone 5** — Automated news ingestion + AI summaries
6. **Milestone 6** — Whale watch monitoring
7. **Milestone 7** — SEO, testing, production hardening

**Out of scope:** user accounts, login/signup, personal watchlists, per-user alerts.

## Deploy on Railway

See [RAILWAY.md](./RAILWAY.md).

## Important Notes

- Demo data is clearly labeled where live feeds are not connected.
- No API keys in frontend code.
- Integrations fail gracefully when credentials are missing.

## License

Private / proprietary for now.
