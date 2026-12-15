"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Menu,
  X,
  Activity,
  User,
  Bell,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { href: "/", label: "Overview" },
  { href: "/news", label: "Breaking News" },
  { href: "/solana", label: "Solana" },
  { href: "/pumpfun", label: "Pump.fun" },
  { href: "/raydium", label: "Raydium" },
  { href: "/memecoins", label: "Meme Coins" },
  { href: "/trending", label: "Trending" },
  { href: "/whales", label: "Whale Watch" },
  { href: "/markets", label: "Markets" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-[#080B12]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-4 px-4 lg:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-accent/10 border border-accent/30">
            <Activity className="h-4.5 w-4.5 text-accent" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-bold tracking-tight text-primary-text">
              DEGEN<span className="text-accent">PULSE</span>
            </span>
            <span className="text-[10px] text-muted hidden sm:block">
              The pulse never sleeps
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors",
                  isActive
                    ? "bg-card text-accent"
                    : "text-muted hover:text-primary-text hover:bg-card/50"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Live indicator */}
          <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent live-glow" />
            </span>
            <span className="text-[10px] font-medium text-muted">LIVE</span>
          </div>

          {/* Search */}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <Search className="h-4 w-4" />
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted hidden sm:flex">
            <Bell className="h-4 w-4" />
          </Button>

          {/* Account */}
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted hidden sm:flex">
            <User className="h-4 w-4" />
          </Button>

          {/* Mobile menu */}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted xl:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Search bar */}
      {searchOpen && (
        <div className="border-t border-border bg-secondary px-4 py-3">
          <div className="mx-auto max-w-[1600px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                placeholder="Search tokens, news, wallets..."
                className="w-full rounded-md border border-border bg-card py-2 pl-10 pr-4 text-sm text-primary-text placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-accent"
                autoFocus
              />
            </div>
          </div>
        </div>
      )}

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="border-t border-border bg-secondary xl:hidden">
          <nav className="mx-auto flex max-w-[1600px] flex-col gap-0.5 p-3">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "px-3 py-2.5 text-sm font-medium rounded-md transition-colors",
                    isActive
                      ? "bg-card text-accent"
                      : "text-muted hover:text-primary-text hover:bg-card/50"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
