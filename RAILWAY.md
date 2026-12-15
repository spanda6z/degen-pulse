# Deploy DEGEN PULSE on Railway (with Railway Postgres)

## 1. Create project + services

1. [railway.app](https://railway.app) → **New Project**
2. **Deploy from GitHub** → `spanda6z/degen-pulse`
3. **+ New** → **Database** → **PostgreSQL**
4. Open the **web service** → **Variables** → **Add variable reference**:
   - Name: `DATABASE_URL`
   - Value: `${{Postgres.DATABASE_URL}}`

## 2. Run the schema migration

**Option A — Railway query tab**

1. Open the **Postgres** service → **Data** / **Query**
2. Paste and run:

`supabase/migrations/20241215130000_railway_postgres.sql`

**Option B — local psql**

```bash
psql "$DATABASE_URL" -f supabase/migrations/20241215130000_railway_postgres.sql
```

## 3. Environment variables

| Variable | Required | Notes |
|----------|----------|--------|
| `DATABASE_URL` | **Yes** | From Postgres plugin reference |
| `NEXT_PUBLIC_APP_URL` | Recommended | Public Railway URL |
| `BIRDEYE_API_KEY` | Optional | Token analytics |
| `HELIUS_API_KEY` | Optional | Whales later |
| `OPENAI_API_KEY` | Optional | News AI later |

## 4. Build & start

- Build: `npm run build` (standalone)
- Start: `node .next/standalone/server.js`

## 5. Verify

- `/` — UI
- `/api/news` — empty array until you insert data (DB connected)
- `/api/tokens/trending` — live DexScreener (no DB needed)

## Notes

- Schema is **standalone Postgres** (no Supabase auth.users).
- Auth can be added later (NextAuth, Clerk, etc.).
- Market trending does not need the database.
