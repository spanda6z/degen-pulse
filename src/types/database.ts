export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type VerificationStatus = "confirmed" | "reported" | "unverified" | "opinion";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string | null;
          display_name: string | null;
          avatar_url: string | null;
          bio: string | null;
          is_admin: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          username?: string | null;
          display_name?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
          is_admin?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          username?: string | null;
          display_name?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
          is_admin?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      news_sources: {
        Row: {
          id: string;
          name: string;
          slug: string;
          website_url: string | null;
          rss_url: string | null;
          is_active: boolean;
          trust_score: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          website_url?: string | null;
          rss_url?: string | null;
          is_active?: boolean;
          trust_score?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["news_sources"]["Insert"]>;
      };
      news_categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["news_categories"]["Insert"]>;
      };
      news_articles: {
        Row: {
          id: string;
          slug: string;
          original_headline: string;
          headline: string;
          summary: string | null;
          why_it_matters: string | null;
          content_snippet: string | null;
          source_id: string | null;
          source_name: string;
          source_url: string;
          category_id: string | null;
          category_slug: string | null;
          ecosystems: string[];
          token_symbols: string[];
          verification_status: VerificationStatus;
          featured_image_url: string | null;
          published_at: string;
          is_featured: boolean;
          is_published: boolean;
          ai_confidence: number | null;
          external_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          original_headline: string;
          headline: string;
          summary?: string | null;
          why_it_matters?: string | null;
          content_snippet?: string | null;
          source_id?: string | null;
          source_name: string;
          source_url: string;
          category_id?: string | null;
          category_slug?: string | null;
          ecosystems?: string[];
          token_symbols?: string[];
          verification_status?: VerificationStatus;
          featured_image_url?: string | null;
          published_at: string;
          is_featured?: boolean;
          is_published?: boolean;
          ai_confidence?: number | null;
          external_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["news_articles"]["Insert"]>;
      };
      tokens: {
        Row: {
          id: string;
          address: string;
          chain: string;
          symbol: string;
          name: string;
          logo_url: string | null;
          decimals: number | null;
          is_verified: boolean;
          metadata: Json | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          address: string;
          chain?: string;
          symbol: string;
          name: string;
          logo_url?: string | null;
          decimals?: number | null;
          is_verified?: boolean;
          metadata?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["tokens"]["Insert"]>;
      };
      token_market_snapshots: {
        Row: {
          id: string;
          token_id: string;
          price_usd: number | null;
          market_cap: number | null;
          liquidity_usd: number | null;
          volume_24h: number | null;
          change_24h: number | null;
          txns_24h: number | null;
          source: string;
          captured_at: string;
        };
        Insert: {
          id?: string;
          token_id: string;
          price_usd?: number | null;
          market_cap?: number | null;
          liquidity_usd?: number | null;
          volume_24h?: number | null;
          change_24h?: number | null;
          txns_24h?: number | null;
          source: string;
          captured_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["token_market_snapshots"]["Insert"]>;
      };
      token_watchlists: {
        Row: {
          id: string;
          user_id: string;
          token_id: string;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          token_id: string;
          notes?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["token_watchlists"]["Insert"]>;
      };
      bookmarked_articles: {
        Row: {
          id: string;
          user_id: string;
          article_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          article_id: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["bookmarked_articles"]["Insert"]>;
      };
      market_snapshots: {
        Row: {
          id: string;
          btc_price: number | null;
          eth_price: number | null;
          sol_price: number | null;
          sol_change_24h: number | null;
          total_market_cap: number | null;
          btc_dominance: number | null;
          source: string;
          captured_at: string;
        };
        Insert: {
          id?: string;
          btc_price?: number | null;
          eth_price?: number | null;
          sol_price?: number | null;
          sol_change_24h?: number | null;
          total_market_cap?: number | null;
          btc_dominance?: number | null;
          source: string;
          captured_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["market_snapshots"]["Insert"]>;
      };
      pumpfun_events: {
        Row: {
          id: string;
          mint: string;
          name: string | null;
          symbol: string | null;
          event_type: string;
          market_cap: number | null;
          liquidity: number | null;
          volume: number | null;
          bonding_progress: number | null;
          creator: string | null;
          metadata: Json | null;
          occurred_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          mint: string;
          name?: string | null;
          symbol?: string | null;
          event_type: string;
          market_cap?: number | null;
          liquidity?: number | null;
          volume?: number | null;
          bonding_progress?: number | null;
          creator?: string | null;
          metadata?: Json | null;
          occurred_at: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["pumpfun_events"]["Insert"]>;
      };
      raydium_pools: {
        Row: {
          id: string;
          pool_address: string;
          base_mint: string;
          quote_mint: string;
          base_symbol: string | null;
          quote_symbol: string | null;
          liquidity_usd: number | null;
          volume_24h: number | null;
          price: number | null;
          metadata: Json | null;
          created_at_onchain: string | null;
          captured_at: string;
        };
        Insert: {
          id?: string;
          pool_address: string;
          base_mint: string;
          quote_mint: string;
          base_symbol?: string | null;
          quote_symbol?: string | null;
          liquidity_usd?: number | null;
          volume_24h?: number | null;
          price?: number | null;
          metadata?: Json | null;
          created_at_onchain?: string | null;
          captured_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["raydium_pools"]["Insert"]>;
      };
      whale_transactions: {
        Row: {
          id: string;
          signature: string;
          token_address: string | null;
          token_symbol: string | null;
          amount: number | null;
          amount_usd: number | null;
          from_address: string | null;
          to_address: string | null;
          tx_type: string | null;
          occurred_at: string;
          explorer_url: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          signature: string;
          token_address?: string | null;
          token_symbol?: string | null;
          amount?: number | null;
          amount_usd?: number | null;
          from_address?: string | null;
          to_address?: string | null;
          tx_type?: string | null;
          occurred_at: string;
          explorer_url?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["whale_transactions"]["Insert"]>;
      };
      user_alerts: {
        Row: {
          id: string;
          user_id: string;
          alert_type: string;
          config: Json;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          alert_type: string;
          config?: Json;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["user_alerts"]["Insert"]>;
      };
      notification_logs: {
        Row: {
          id: string;
          user_id: string | null;
          alert_id: string | null;
          channel: string;
          payload: Json | null;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          alert_id?: string | null;
          channel: string;
          payload?: Json | null;
          status: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["notification_logs"]["Insert"]>;
      };
      ingestion_jobs: {
        Row: {
          id: string;
          job_type: string;
          status: string;
          started_at: string | null;
          finished_at: string | null;
          records_processed: number;
          error_message: string | null;
          metadata: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          job_type: string;
          status: string;
          started_at?: string | null;
          finished_at?: string | null;
          records_processed?: number;
          error_message?: string | null;
          metadata?: Json | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["ingestion_jobs"]["Insert"]>;
      };
    };
  };
}
