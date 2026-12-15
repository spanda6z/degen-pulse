# Deploy DEGEN PULSE on Railway

## 1. Create the project

1. Go to [railway.app](https://railway.app) → **New Project**
2. Choose **Deploy from GitHub repo**
3. Select `spanda6z/degen-pulse` (or your fork)
4. Railway will detect Next.js and build with Railpack

## 2. Environment variables

In the service **Variables** tab, add:

| Variable | Required | Notes |
|----------|----------|--------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes (for auth/DB) | From Supabase project settings |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only | Never expose to browser |
| `BIRDEYE_API_KEY` | Optional | Solana token analytics |
| `HELIUS_API_KEY` | Optional | On-chain / whales later |
| `OPENAI_API_KEY` | Optional | News AI summaries later |
| `NEXT_PUBLIC_APP_URL` | Recommended | Your Railway public URL |

`NEXT_PUBLIC_*` vars are inlined at **build time**. Set them before the first successful build, or trigger a redeploy after adding them.

## 3. Build & start (already configured)

- **Build:** `npm run build` (produces standalone output)
- **Start:** `node .next/standalone/server.js`
- Config lives in `railway.json` and `next.config.ts` (`output: "standalone"`)

## 4. Custom domain (optional)

Service → **Settings** → **Networking** → generate domain or attach a custom domain.

## 5. Database

This app uses **Supabase** (Postgres + Auth), not Railway Postgres.  
Run the SQL migration from `supabase/migrations/` in the Supabase SQL editor once.

## 6. Redeploy after env changes

After adding or changing `NEXT_PUBLIC_*` variables, trigger a new deploy so the client bundle picks them up.

## Local parity

```bash
npm install
cp .env.example .env.local
# fill keys
npm run build
npm start   # uses standalone server
```
