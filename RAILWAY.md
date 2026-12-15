# Deploy DEGEN PULSE on Railway (with Railway Postgres)

Public terminal — **no login or signup**.

## 1. Create project + services

1. [railway.app](https://railway.app) → **New Project**
2. **Deploy from GitHub** → `spanda6z/degen-pulse`
3. **+ New** → **Database** → **PostgreSQL**
4. Web service → **Variables** → add reference:
   - `DATABASE_URL` = `${{Postgres.DATABASE_URL}}`

## 2. Run the schema migration

Postgres service → **Query** → paste and run:

`supabase/migrations/20241215130000_railway_postgres.sql`

## 3. Environment variables

| Variable | Required | Notes |
|----------|----------|--------|
| `DATABASE_URL` | **Yes** | From Postgres plugin |
| `NEXT_PUBLIC_APP_URL` | Recommended | Public Railway URL |
| `BIRDEYE_API_KEY` | Optional | |
| `HELIUS_API_KEY` | Optional | |
| `OPENAI_API_KEY` | Optional | |

## 4. Build & start

- Build: `npm run build`
- Start: `node .next/standalone/server.js`

## 5. Verify

- `/` — UI
- `/api/news` — DB-backed (empty until data is ingested)
- `/api/tokens/trending` — live DexScreener (no DB)

## Notes

- No authentication layer.
- Market trending does not need the database.
