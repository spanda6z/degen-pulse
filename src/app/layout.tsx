import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "DEGEN PULSE — The Pulse of Crypto Never Sleeps",
    template: "%s | DEGEN PULSE",
  },
  description:
    "Real-time crypto intelligence platform for Solana traders, meme coin traders, and Web3 enthusiasts. Breaking news, Pump.fun monitoring, Raydium intelligence, whale watch, and market analytics.",
  keywords: [
    "crypto news",
    "Solana",
    "meme coins",
    "Pump.fun",
    "Raydium",
    "whale watch",
    "crypto intelligence",
    "trading terminal",
  ],
  openGraph: {
    title: "DEGEN PULSE",
    description: "The pulse of crypto never sleeps.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border bg-secondary/50 py-6">
          <div className="mx-auto max-w-[1600px] px-4 lg:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-primary-text">
                DEGEN<span className="text-accent">PULSE</span>
              </span>
              <span className="text-xs text-muted">
                · The pulse of crypto never sleeps.
              </span>
            </div>
            <p className="text-[11px] text-muted">
              Demo data shown where live integrations are pending. Not financial advice.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
