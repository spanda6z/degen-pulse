-- DEGEN PULSE — Initial Schema
-- Milestone 2

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- PROFILES (extends auth.users)
-- ============================================================
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE,
  display_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  is_admin BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_profiles_username ON public.profiles(username);

-- ============================================================
-- NEWS SOURCES
-- ============================================================
CREATE TABLE public.news_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  website_url TEXT,
  rss_url TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  trust_score SMALLINT NOT NULL DEFAULT 50 CHECK (trust_score >= 0 AND trust_score <= 100),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_news_sources_active ON public.news_sources(is_active) WHERE is_active = true;

-- ============================================================
-- NEWS CATEGORIES
-- ============================================================
CREATE TABLE public.news_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- NEWS ARTICLES
-- ============================================================
CREATE TABLE public.news_articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  original_headline TEXT NOT NULL,
  headline TEXT NOT NULL,
  summary TEXT,
  why_it_matters TEXT,
  content_snippet TEXT,
  source_id UUID REFERENCES public.news_sources(id) ON DELETE SET NULL,
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  category_id UUID REFERENCES public.news_categories(id) ON DELETE SET NULL,
  category_slug TEXT,
  ecosystems TEXT[] NOT NULL DEFAULT '{}',
  token_symbols TEXT[] NOT NULL DEFAULT '{}',
  verification_status TEXT NOT NULL DEFAULT 'unverified'
    CHECK (verification_status IN ('confirmed', 'reported', 'unverified', 'opinion')),
  featured_image_url TEXT,
  published_at TIMESTAMPTZ NOT NULL,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  is_published BOOLEAN NOT NULL DEFAULT true,
  ai_confidence NUMERIC(4,3),
  external_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX idx_news_articles_external_id ON public.news_articles(external_id) WHERE external_id IS NOT NULL;
CREATE INDEX idx_news_articles_published ON public.news_articles(published_at DESC) WHERE is_published = true;
CREATE INDEX idx_news_articles_category ON public.news_articles(category_slug) WHERE is_published = true;
CREATE INDEX idx_news_articles_featured ON public.news_articles(is_featured) WHERE is_featured = true AND is_published = true;
CREATE INDEX idx_news_articles_token_symbols ON public.news_articles USING GIN(token_symbols);

-- ============================================================
-- TOKENS
-- ============================================================
CREATE TABLE public.tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  address TEXT NOT NULL,
  chain TEXT NOT NULL DEFAULT 'solana',
  symbol TEXT NOT NULL,
  name TEXT NOT NULL,
  logo_url TEXT,
  decimals SMALLINT,
  is_verified BOOLEAN NOT NULL DEFAULT false,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(chain, address)
);

CREATE INDEX idx_tokens_symbol ON public.tokens(symbol);
CREATE INDEX idx_tokens_chain ON public.tokens(chain);

-- ============================================================
-- TOKEN MARKET SNAPSHOTS
-- ============================================================
CREATE TABLE public.token_market_snapshots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  token_id UUID NOT NULL REFERENCES public.tokens(id) ON DELETE CASCADE,
  price_usd NUMERIC,
  market_cap NUMERIC,
  liquidity_usd NUMERIC,
  volume_24h NUMERIC,
  change_24h NUMERIC,
  txns_24h INTEGER,
  source TEXT NOT NULL,
  captured_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_token_snapshots_token ON public.token_market_snapshots(token_id, captured_at DESC);

-- ============================================================
-- TOKEN WATCHLISTS
-- ============================================================
CREATE TABLE public.token_watchlists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  token_id UUID NOT NULL REFERENCES public.tokens(id) ON DELETE CASCADE,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, token_id)
);

CREATE INDEX idx_watchlists_user ON public.token_watchlists(user_id);

-- ============================================================
-- BOOKMARKED ARTICLES
-- ============================================================
CREATE TABLE public.bookmarked_articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  article_id UUID NOT NULL REFERENCES public.news_articles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, article_id)
);

CREATE INDEX idx_bookmarks_user ON public.bookmarked_articles(user_id);

-- ============================================================
-- MARKET SNAPSHOTS (global)
-- ============================================================
CREATE TABLE public.market_snapshots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  btc_price NUMERIC,
  eth_price NUMERIC,
  sol_price NUMERIC,
  sol_change_24h NUMERIC,
  total_market_cap NUMERIC,
  btc_dominance NUMERIC,
  source TEXT NOT NULL,
  captured_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_market_snapshots_captured ON public.market_snapshots(captured_at DESC);

-- ============================================================
-- PUMP.FUN EVENTS
-- ============================================================
CREATE TABLE public.pumpfun_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mint TEXT NOT NULL,
  name TEXT,
  symbol TEXT,
  event_type TEXT NOT NULL,
  market_cap NUMERIC,
  liquidity NUMERIC,
  volume NUMERIC,
  bonding_progress NUMERIC,
  creator TEXT,
  metadata JSONB,
  occurred_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_pumpfun_mint ON public.pumpfun_events(mint);
CREATE INDEX idx_pumpfun_type_time ON public.pumpfun_events(event_type, occurred_at DESC);

-- ============================================================
-- RAYDIUM POOLS
-- ============================================================
CREATE TABLE public.raydium_pools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pool_address TEXT NOT NULL UNIQUE,
  base_mint TEXT NOT NULL,
  quote_mint TEXT NOT NULL,
  base_symbol TEXT,
  quote_symbol TEXT,
  liquidity_usd NUMERIC,
  volume_24h NUMERIC,
  price NUMERIC,
  metadata JSONB,
  created_at_onchain TIMESTAMPTZ,
  captured_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_raydium_liquidity ON public.raydium_pools(liquidity_usd DESC NULLS LAST);
CREATE INDEX idx_raydium_volume ON public.raydium_pools(volume_24h DESC NULLS LAST);

-- ============================================================
-- WHALE TRANSACTIONS
-- ============================================================
CREATE TABLE public.whale_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  signature TEXT NOT NULL UNIQUE,
  token_address TEXT,
  token_symbol TEXT,
  amount NUMERIC,
  amount_usd NUMERIC,
  from_address TEXT,
  to_address TEXT,
  tx_type TEXT,
  occurred_at TIMESTAMPTZ NOT NULL,
  explorer_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_whales_time ON public.whale_transactions(occurred_at DESC);
CREATE INDEX idx_whales_token ON public.whale_transactions(token_address);

-- ============================================================
-- USER ALERTS
-- ============================================================
CREATE TABLE public.user_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  alert_type TEXT NOT NULL,
  config JSONB NOT NULL DEFAULT '{}',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_alerts_user ON public.user_alerts(user_id) WHERE is_active = true;

-- ============================================================
-- NOTIFICATION LOGS
-- ============================================================
CREATE TABLE public.notification_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  alert_id UUID REFERENCES public.user_alerts(id) ON DELETE SET NULL,
  channel TEXT NOT NULL,
  payload JSONB,
  status TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_notif_user ON public.notification_logs(user_id, created_at DESC);

-- ============================================================
-- INGESTION JOBS
-- ============================================================
CREATE TABLE public.ingestion_jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_type TEXT NOT NULL,
  status TEXT NOT NULL,
  started_at TIMESTAMPTZ,
  finished_at TIMESTAMPTZ,
  records_processed INTEGER NOT NULL DEFAULT 0,
  error_message TEXT,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_jobs_type_status ON public.ingestion_jobs(job_type, status, created_at DESC);

-- ============================================================
-- UPDATED_AT TRIGGER
-- ============================================================
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER news_sources_updated_at
  BEFORE UPDATE ON public.news_sources
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER news_articles_updated_at
  BEFORE UPDATE ON public.news_articles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER tokens_updated_at
  BEFORE UPDATE ON public.tokens
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER user_alerts_updated_at
  BEFORE UPDATE ON public.user_alerts
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================
-- PROFILE AUTO-CREATE ON SIGNUP
-- ============================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, username, display_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'username',
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name'),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.token_market_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.token_watchlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookmarked_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.market_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pumpfun_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.raydium_pools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.whale_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notification_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ingestion_jobs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Profiles are viewable by everyone"
  ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "News sources are public"
  ON public.news_sources FOR SELECT USING (true);

CREATE POLICY "News categories are public"
  ON public.news_categories FOR SELECT USING (true);

CREATE POLICY "Published articles are public"
  ON public.news_articles FOR SELECT USING (is_published = true);

CREATE POLICY "Tokens are public"
  ON public.tokens FOR SELECT USING (true);

CREATE POLICY "Token snapshots are public"
  ON public.token_market_snapshots FOR SELECT USING (true);

CREATE POLICY "Market snapshots are public"
  ON public.market_snapshots FOR SELECT USING (true);

CREATE POLICY "Pumpfun events are public"
  ON public.pumpfun_events FOR SELECT USING (true);

CREATE POLICY "Raydium pools are public"
  ON public.raydium_pools FOR SELECT USING (true);

CREATE POLICY "Whale transactions are public"
  ON public.whale_transactions FOR SELECT USING (true);

CREATE POLICY "Users manage own watchlists"
  ON public.token_watchlists FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users manage own bookmarks"
  ON public.bookmarked_articles FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users manage own alerts"
  ON public.user_alerts FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users see own notifications"
  ON public.notification_logs FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can view jobs"
  ON public.ingestion_jobs FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Seed default categories
INSERT INTO public.news_categories (name, slug, description) VALUES
  ('Solana', 'solana', 'Solana ecosystem news and updates'),
  ('Pump.fun', 'pumpfun', 'Pump.fun launches, graduations, and activity'),
  ('Raydium', 'raydium', 'Raydium pools and DEX activity'),
  ('Bitcoin', 'bitcoin', 'Bitcoin market and protocol news'),
  ('Ethereum', 'ethereum', 'Ethereum and EVM ecosystem'),
  ('Meme Coins', 'meme-coins', 'Meme coin trends and narratives'),
  ('DeFi', 'defi', 'Decentralized finance'),
  ('Regulation', 'regulation', 'Regulatory and legal developments'),
  ('Security', 'security', 'Security incidents and best practices');
