# DEGEN PULSE

**The pulse of crypto never sleeps.**

Real-time crypto news and market intelligence platform for Solana traders, meme coin traders, and Web3 enthusiasts.

## Status

**Milestone 1 — Complete (UI foundation)**

- Professional dark trading-terminal design system
- Brand identity (DEGEN PULSE)
- Responsive navigation (desktop + mobile)
- Homepage dashboard with:
  - Market Overview cards
  - Breaking News feed (demo content + category filters)
  - Trending Tokens table (demo data)
  - Trending Narratives
- Stub pages for all main routes
- Component library foundation (Button, Card, Badge, utils)

**Next milestones** require API keys and backend work (Supabase, Helius, DexScreener, Birdeye, OpenAI, etc.).

## Tech Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4
- Lucide icons
- Recharts (charts — to be integrated)
- Radix primitives + CVA for components
- Planned: Supabase, Helius, DexScreener, Birdeye, OpenAI

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Create a `.env.local` file (never commit secrets):

```env
# Required for later milestones
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

HELIUS_API_KEY=
BIRDEYE_API_KEY=
OPENAI_API_KEY=

# Optional
DEXSCREENER_BASE_URL=https://api.dexscreener.com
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

## Project Structure

```
src/
  app/                 # App Router pages
  components/
    layout/            # Navbar, etc.
    dashboard/         # Market cards, tables
    news/              # News components
    ui/                # Base UI primitives
  lib/                 # Utils, formatters
```

## Development Roadmap

1. **Milestone 1** ✅ Visual identity, navigation, homepage, layout
2. **Milestone 2** — Supabase schema, auth, API architecture
3. **Milestone 3** — Live market data + token discovery
4. **Milestone 4** — Pump.fun + Raydium dashboards
5. **Milestone 5** — Automated news ingestion + AI summaries
6. **Milestone 6** — Whale watch, watchlists, alerts
7. **Milestone 7** — Admin dashboard, SEO, testing, deployment

## Important Notes

- All market/news data currently shown is **clearly labeled DEMO**.
- No API keys are embedded in the frontend.
- Live integrations will fail gracefully with empty states when credentials are missing.
- Never treat demo numbers as real market data.

## License

Private / proprietary for now.
