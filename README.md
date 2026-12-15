# DEGEN PULSE

**The pulse of crypto never sleeps.**

Real-time crypto news and market intelligence platform for Solana traders, meme coin traders, and Web3 enthusiasts.

## Status

**Milestone 1 — Complete (UI foundation)** ✅

- Professional dark trading-terminal design system
- Brand identity (DEGEN PULSE)
- Responsive navigation (desktop + mobile)
- Homepage dashboard with Market Overview, Breaking News, Trending Tokens, Narratives
- Stub pages for all main routes
- Component library foundation

**Milestone 2 — Schema + Auth + API** ✅

- Full Supabase PostgreSQL schema + RLS policies (see `supabase/migrations/`)
- TypeScript database types
- Supabase browser / server / service clients
- Auth session middleware
- Seed news categories
- API routes: `/api/news`, `/api/markets`, `/api/tokens`

**Milestone 3 — Market data scaffolding** ✅ (in progress)

- DexScreener public API client + normalizer
- Birdeye client (requires `BIRDEYE_API_KEY`)
- Live route: `GET /api/tokens/trending`
- Placeholders for Pump.fun, Raydium, Whales

**Remaining** require API keys and deeper integrations (Helius, OpenAI, PumpPortal, etc.).

## Tech Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4
- Lucide icons
- Recharts (charts — to be integrated)
- Radix primitives + CVA for components
- Supabase (Auth + Postgres)
- DexScreener / Birdeye / Helius (planned)

## Getting Started

```bash
npm install
cp .env.example .env.local
# fill Supabase keys, then:
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

HELIUS_API_KEY=
BIRDEYE_API_KEY=
OPENAI_API_KEY=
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
2. **Milestone 2** ✅ Supabase schema, auth, API architecture
3. **Milestone 3** ✅ Live market data scaffolding (DexScreener live)
4. **Milestone 4** — Pump.fun + Raydium dashboards
5. **Milestone 5** — Automated news ingestion + AI summaries
6. **Milestone 6** — Whale watch, watchlists, alerts
7. **Milestone 7** — Admin dashboard, SEO, testing, deployment

## Important Notes

- Demo data is clearly labeled where live feeds are not yet connected.
- No API keys are embedded in the frontend.
- Integrations fail gracefully when credentials are missing.

## License

Private / proprietary for now.
