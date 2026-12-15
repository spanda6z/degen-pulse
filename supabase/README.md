# Supabase Setup

1. Create a project at https://supabase.com
2. Open the SQL Editor
3. Paste and run the contents of `migrations/20241215120000_initial_schema.sql`
4. Copy project URL + anon key + service role key into `.env.local`

The migration creates all tables, indexes, RLS policies, triggers, and seeds default news categories.

> The full SQL file is in this repository under `supabase/migrations/`. If it is missing from the remote, check the local workspace or request it from the agent.
